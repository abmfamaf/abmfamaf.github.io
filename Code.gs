/**
 * Apunteca FaMAF · ABM — backend (Google Apps Script)
 * Instalación: ver README.md. Completar las 3 constantes de abajo y correr instalar() una vez.
 * Cada vez que cambies este código: Implementar → Gestionar implementaciones → Nueva versión.
 */
const SHEET_ID   = 'COMPLETAR_ID_PLANILLA';        // planilla NO compartida (tiene mails)
const ROOT_FOLDER = 'COMPLETAR_ID_CARPETA_APUNTECA'; // carpeta raíz de la Apunteca en Drive
const AVISO_A    = 'COMPLETAR_MAIL_MODERADORES';   // opcional: aviso de nuevas subidas
const GRUPO      = 'Agrupación Bialet Massé (ABM)';

const MAX_ARCHIVOS = 5, MAX_BYTES = 10 * 1024 * 1024;
const MIMES = ['application/pdf','image/png','image/jpeg','text/plain','application/zip','application/x-zip-compressed',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation'];
const TIPOS = ['Resúmenes','Parciales y finales','Prácticos y guías','Libros y teóricos'];
const COLS = ['Fecha','Estado','Código','Materia','Carrera','Año','Tipo','Mail','Archivos','IDs'];
// Columna B (Estado): el moderador elige Aprobar o Rechazar.

function clean_(v, max) {           // evita inyección de fórmulas y limita largo
  v = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 200);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function sheet_() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName('Subidas');
  if (!sh) { sh = ss.insertSheet('Subidas'); sh.appendRow(COLS); sh.setFrozenRows(1); }
  return sh;
}
function folder_(parent, name) {
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const d = JSON.parse(e.postData.contents);
    const codigo = clean_(d.codigo, 12);
    if (!/^FAM-\d{3}$/.test(codigo)) return json_({ ok: false, error: 'código inválido' });
    const mail = clean_(d.mail, 120);
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return json_({ ok: false, error: 'mail inválido' });
    const tipo = TIPOS.indexOf(d.tipo) >= 0 ? d.tipo : TIPOS[0];
    const archivos = (d.archivos || []).slice(0, MAX_ARCHIVOS);
    if (!archivos.length) return json_({ ok: false, error: 'sin archivos' });
    const porRevisar = folder_(DriveApp.getFolderById(ROOT_FOLDER), 'Por revisar');
    const dest = folder_(porRevisar, codigo + '_' + Date.now());
    const links = [], ids = [];
    archivos.forEach(function (a) {
      const mime = String(a.mime || '');
      if (MIMES.indexOf(mime) < 0) throw new Error('tipo de archivo no permitido');
      const bytes = Utilities.base64Decode(a.data);
      if (bytes.length > MAX_BYTES) throw new Error('archivo muy grande');
      const nombre = clean_(a.nombre, 120).replace(/[\\\/]/g, '_');
      const f = dest.createFile(Utilities.newBlob(bytes, mime, nombre));
      links.push(f.getUrl()); ids.push(f.getId());
    });
    sheet_().appendRow([new Date(), 'Pendiente', codigo, clean_(d.materia, 120), clean_(d.carrera, 120),
      clean_(d.anio, 6), tipo, mail, links.join('\n'), ids.join(',')]);
    if (AVISO_A.indexOf('@') > 0) MailApp.sendEmail(AVISO_A, 'Apunteca: nuevo apunte por revisar', codigo + ' · ' + clean_(d.materia, 120) + ' (' + tipo + ')');
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err.message || err) });
  } finally { try { lock.releaseLock(); } catch (x) {} }
}

// Últimos apuntes aprobados (para el aviso de "nuevos apuntes"): ?action=recientes
function doGet(e) {
  if (e && e.parameter && e.parameter.action === 'recientes') {
    const v = sheet_().getDataRange().getValues().slice(1).filter(function (r) { return r[1] === 'Aprobado'; }).slice(-10)
      .map(function (r) { return { codigo: r[2], materia: r[3], tipo: r[6] }; });
    return json_({ ok: true, recientes: v });
  }
  return json_({ ok: true });
}

// Trigger instalable "Al editar": se dispara cuando el moderador cambia la columna Estado.
function alEditar(e) {
  const sh = e.range.getSheet();
  if (sh.getName() !== 'Subidas' || e.range.getColumn() !== 2 || e.range.getRow() < 2) return;
  const estado = e.range.getValue();
  if (estado !== 'Aprobar' && estado !== 'Rechazar') return;
  const r = sh.getRange(e.range.getRow(), 1, 1, COLS.length).getValues()[0];
  const codigo = r[2], materia = r[3], tipo = r[6], mail = r[7], ids = String(r[9]).split(',').filter(String);
  const root = DriveApp.getFolderById(ROOT_FOLDER);
  if (estado === 'Aprobar') {
    const mf = folder_(root, codigo + ' · ' + materia);
    const tf = folder_(mf, tipo);
    ids.forEach(function (id) { DriveApp.getFileById(id).moveTo(tf); });
    e.range.setValue('Aprobado');
  } else {
    const rf = folder_(root, 'Rechazados');
    ids.forEach(function (id) { DriveApp.getFileById(id).moveTo(rf); });
    e.range.setValue('Rechazado');
  }
  try {
    MailApp.sendEmail(mail, 'Tu apunte de ' + materia,
      estado === 'Aprobar'
        ? 'Hola, tu apunte de ' + materia + ' ya está publicado en la Apunteca. ¡Gracias por sumar!\n\n' + GRUPO
        : 'Hola, esta vez no pudimos publicar tu apunte de ' + materia + ' (puede ser por calidad, duplicado o formato). Podés volver a intentarlo.\n\n' + GRUPO);
  } catch (x) {}
}

// Correr UNA vez a mano: crea la hoja, la validación de Estado y el trigger.
function instalar() {
  const sh = sheet_();
  sh.getRange('B2:B1000').setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(['Pendiente', 'Aprobar', 'Rechazar', 'Aprobado', 'Rechazado'], true).build());
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('alEditar').forSpreadsheet(SpreadsheetApp.openById(SHEET_ID)).onEdit().create();
  folder_(DriveApp.getFolderById(ROOT_FOLDER), 'Por revisar');
}
