/**
 * Apunteca FaMAF · ABM — backend (Google Apps Script)
 * Instalación: ver README.md. Ya viene con la carpeta y la web cargadas: solo hay que correr instalar() una vez.
 * Cada vez que cambies este código: Implementar → Gestionar implementaciones → Nueva versión.
 */
const ROOT_FOLDER = '18Sbj0dqzWL5f5l-cH5XVPuXukxrUFBvz'; // carpeta Apunteca en Drive
const AVISO_A    = '';   // mail para avisos de nuevas subidas; vacío = la cuenta que instala el script
const WEB_JSON   = 'https://abmfamaf.github.io/data/apunteca.json'; // para crearCarpetas()
const GRUPO      = 'Agrupación Bialet Massé (ABM)';

const MAX_ARCHIVOS = 5, MAX_BYTES = 10 * 1024 * 1024;
const MIMES = ['application/pdf','image/png','image/jpeg','text/plain','application/zip','application/x-zip-compressed',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation'];
const TIPOS = ['Resúmenes','Parciales y finales','Prácticos y guías','Libros y teóricos'];
const COLS = ['Fecha','Estado','Código','Materia','Carrera','Año','Tipo','Mail','Archivos','IDs'];
// Columna B (Estado): el moderador elige Aprobar o Rechazar.

// La planilla privada se crea sola la primera vez (queda a nombre de la cuenta que instala el script).
function ss_() {
  const p = PropertiesService.getScriptProperties();
  let id = p.getProperty('SHEET_ID');
  if (!id) { const n = SpreadsheetApp.create('Apunteca FaMAF - Subidas (privada)'); id = n.getId(); p.setProperty('SHEET_ID', id); }
  return SpreadsheetApp.openById(id);
}
function aviso_() { return AVISO_A.indexOf('@') > 0 ? AVISO_A : Session.getEffectiveUser().getEmail(); }
function clean_(v, max) {           // evita inyección de fórmulas y limita largo
  v = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 200);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}
function sheet_() {
  const ss = ss_();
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
    if (d.accion === 'sumate') return sumate_(d);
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
    MailApp.sendEmail(aviso_(), 'Apunteca: nuevo apunte por revisar', codigo + ' · ' + clean_(d.materia, 120) + ' (' + tipo + ')');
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
  if (e && e.parameter && e.parameter.action === 'agenda') return json_(agenda_());
  if (e && e.parameter && e.parameter.action === 'carpetas') {
    const m = {};
    sheetCarp_().getDataRange().getValues().slice(1).forEach(function (r) { if (r[0]) m[r[0]] = r[1]; });
    return json_(m);
  }
  return json_({ ok: true });
}
function sheetCarp_() {
  const ss = ss_();
  let sh = ss.getSheetByName('Carpetas');
  if (!sh) { sh = ss.insertSheet('Carpetas'); sh.appendRow(['Clave', 'ID carpeta']); }
  return sh;
}

// Correr a mano DESPUÉS de publicar la web: crea una carpeta por materia con sus 4 subcarpetas.
// Si se corta por tiempo, volvé a correrla: sigue donde quedó.
function crearCarpetas() {
  const t0 = Date.now();
  const d = JSON.parse(UrlFetchApp.fetch(WEB_JSON).getContentText());
  const root = DriveApp.getFolderById(ROOT_FOLDER), sh = sheetCarp_();
  const hechas = {};
  sh.getDataRange().getValues().slice(1).forEach(function (r) { hechas[r[0]] = 1; });
  const filas = [];
  for (var i = 0; i < d.materias.length; i++) {
    const m = d.materias[i];
    if (hechas[m.c]) continue;
    if (Date.now() - t0 > 270000) { Logger.log('Cortado por tiempo: volvé a correr crearCarpetas()'); break; }
    const mf = folder_(root, m.c + ' · ' + m.n);
    filas.push([m.c, mf.getId()]);
    TIPOS.forEach(function (t) { filas.push([m.c + ':' + t, folder_(mf, t).getId()]); });
    if (filas.length >= 50) { sh.getRange(sh.getLastRow() + 1, 1, filas.length, 2).setValues(filas); filas.length = 0; }
  }
  if (filas.length) sh.getRange(sh.getLastRow() + 1, 1, filas.length, 2).setValues(filas);
  Logger.log('Listo. Carpetas registradas en la hoja "Carpetas".');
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
  ScriptApp.newTrigger('alEditar').forSpreadsheet(ss_()).onEdit().create();
  folder_(DriveApp.getFolderById(ROOT_FOLDER), 'Por revisar');
  Logger.log('Planilla privada: ' + ss_().getUrl());
}

/* ================= AGENDA Y NOVEDADES =================
 * crearAgenda() crea UNA planilla (privada, para el grupo) con dos pestañas: Eventos y Novedades.
 * La web las lee a través de este script (?action=agenda). Se edita la planilla y aparece sola en la web (hasta 5 min).
 */
function agendaSs_() {
  const id = PropertiesService.getScriptProperties().getProperty('AGENDA_ID');
  return id ? SpreadsheetApp.openById(id) : null;
}
function crearAgenda() {
  const p = PropertiesService.getScriptProperties();
  if (p.getProperty('AGENDA_ID')) { Logger.log('Ya existe: ' + agendaSs_().getUrl()); return; }
  const ss = SpreadsheetApp.create('Agenda y novedades FaMAF (editar acá)');
  p.setProperty('AGENDA_ID', ss.getId());
  const si = SpreadsheetApp.newDataValidation().requireValueInList(['Sí', 'No'], true).build();
  const ev = ss.getSheets()[0]; ev.setName('Eventos');
  ev.appendRow(['Título', 'Fecha', 'Hora', 'Lugar', 'Link', '¿Mostrar?', 'Mostrar desde', 'Fecha fin', 'Prioridad']);
  ev.getRange('I2:I500').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Alta', 'Normal', 'Baja'], true).build());
  ev.getRange('C2:C500').setNumberFormat('@');
  ev.getRange('B2:B500').setNumberFormat('dd/MM/yyyy').setDataValidation(SpreadsheetApp.newDataValidation().requireDate().build());
  ev.getRange('G2:G500').setNumberFormat('dd/MM/yyyy');
  ev.getRange('F2:F500').setDataValidation(si);
  ev.appendRow(['Charla de bienvenida a ingresantes (EJEMPLO, borrar)', new Date(), '18:00', 'FaMAF', '', 'No', '']);
  ev.getRange('A1').setNote('Nombre del evento.');
  ev.getRange('B1').setNote('Fecha del evento. Los eventos pasados se ocultan solos.');
  ev.getRange('C1').setNote('Hora, escrita así: 18:00 (opcional).');
  ev.getRange('E1').setNote('Link de inscripción o más info (opcional, tiene que empezar con https://).');
  ev.getRange('F1').setNote('Sí para que aparezca en la web.');
  ev.getRange('G1').setNote('Opcional: no se muestra antes de esta fecha.');
  const nv = ss.insertSheet('Novedades');
  nv.appendRow(['Título', 'Texto', 'Link', 'Texto del botón', 'Emoji', '¿Destacado?', '¿Mostrar?', 'Mostrar desde', 'Mostrar hasta']);
  nv.getRange('F2:G500').setDataValidation(si);
  nv.getRange('H2:I500').setNumberFormat('dd/MM/yyyy');
  nv.appendRow(['Bienvenidos a la Apunteca (EJEMPLO, borrar)', 'Acá vas a encontrar apuntes, parciales y planes de FaMAF.', '', '', '📚', 'No', 'No', '', '']);
  nv.getRange('F1').setNote('Sí = aparece arriba, en la pantalla de Apuntes.');
  [ev, nv].forEach(function (s) { s.setFrozenRows(1); s.getRange(1, 1, 1, s.getLastColumn()).setFontWeight('bold'); });
  Logger.log('Planilla de agenda: ' + ss.getUrl());
}
function agenda_() {
  const cache = CacheService.getScriptCache(), c = cache.get('agenda');
  if (c) return JSON.parse(c);
  const ss = agendaSs_(), out = { eventos: [], novedades: [] };
  if (!ss) return out;
  const tz = ss.getSpreadsheetTimeZone(), hoy = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
  const d = function (v) { return v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : ''; };
  const si = function (v) { return String(v).trim().toLowerCase().replace('í', 'i') === 'si'; };
  const url = function (v) { v = String(v || '').trim(); return /^https:\/\//i.test(v) ? v : ''; };
  const t = function (v, n) { return String(v == null ? '' : v).trim().slice(0, n); };
  const evs = ss.getSheetByName('Eventos');
  const prio = function (v) { v = String(v || '').trim().toLowerCase(); return v === 'alta' ? 1 : v === 'baja' ? 3 : 2; };
  if (evs) evs.getDataRange().getValues().slice(1).forEach(function (r) {
    const f = d(r[1]), desde = d(r[6]), ff = d(r[7]), p = prio(r[8]);
    if (!r[0] || !f || !si(r[5]) || (ff || f) < hoy || (desde && desde > hoy)) return;
    const ev = { t: t(r[0], 140), f: f, h: t(r[2] instanceof Date ? Utilities.formatDate(r[2], tz, 'HH:mm') : r[2], 8), l: t(r[3], 120), u: url(r[4]) };
    if (ff && ff > f) ev.ff = ff;
    if (p !== 2) ev.p = p;
    out.eventos.push(ev);
  });
  out.eventos.sort(function (a, b) { return (a.f + a.h) < (b.f + b.h) ? -1 : 1; });
  const nvs = ss.getSheetByName('Novedades');
  if (nvs) nvs.getDataRange().getValues().slice(1).forEach(function (r) {
    const desde = d(r[7]), hasta = d(r[8]);
    if (!r[0] || !si(r[6]) || (desde && desde > hoy) || (hasta && hasta < hoy)) return;
    out.novedades.push({ t: t(r[0], 140), x: t(r[1], 400), u: url(r[2]), b: t(r[3], 30), e: t(r[4], 4), d: si(r[5]) });
  });
  cache.put('agenda', JSON.stringify(out), 300);
  return out;
}

/* ================= IMPORTAR MATERIAL DE FAMAF-resources =================
 * Copia a Drive el material de https://github.com/FAMAF-resources (licencia MIT), ya ordenado por materia y tipo.
 * Correr UNA vez a mano: importarRecursos(). Se reprograma sola cada minuto hasta terminar y al final registra las carpetas.
 */
const IMPORT_JSON = 'https://abmfamaf.github.io/data/import-famaf-resources.json';
const CREDITO = 'Material copiado de https://github.com/FAMAF-resources (licencia MIT).\n' +
  'Copyright (c) FAMAF-resources y sus colaboradores. Se distribuye bajo la licencia MIT:\n' +
  'https://github.com/FAMAF-resources/Welcome/blob/main/LICENSE\n\nOrdenado para la Apunteca por la ' + GRUPO + '.';
function importarRecursos() {
  const t0 = Date.now(), P = PropertiesService.getScriptProperties();
  let i = Number(P.getProperty('IMP_I') || 0);
  const a = JSON.parse(UrlFetchApp.fetch(IMPORT_JSON).getContentText()).archivos;
  const web = JSON.parse(UrlFetchApp.fetch(WEB_JSON).getContentText()), nom = {};
  web.materias.forEach(function (m) { nom[m.c] = m.n; });
  const root = DriveApp.getFolderById(ROOT_FOLDER), cache = {};
  const dir = function (x) {
    const k = x.c + '|' + x.t + '|' + x.p;
    if (cache[k]) return cache[k];
    let f = folder_(folder_(folder_(root, x.c + ' · ' + nom[x.c]), x.t), 'Comunidad FAMAF-resources');
    if (!f.getFilesByName('LEEME - Créditos.txt').hasNext()) f.createFile('LEEME - Créditos.txt', CREDITO);
    String(x.p).split('/').filter(String).forEach(function (s) { f = folder_(f, s); });
    return (cache[k] = f);
  };
  for (; i < a.length; i++) {
    if (Date.now() - t0 > 270000) break;
    const x = a[i], f = dir(x);
    if (!f.getFilesByName(x.n).hasNext()) {
      try {
        const r = UrlFetchApp.fetch(x.u, { muteHttpExceptions: true });
        if (r.getResponseCode() === 200) f.createFile(r.getBlob().setName(x.n));
        else Logger.log('HTTP ' + r.getResponseCode() + ': ' + x.u);
      } catch (e) { Logger.log('Error: ' + x.u + ' ' + e); }
    }
    P.setProperty('IMP_I', String(i + 1));
  }
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'importarRecursos') ScriptApp.deleteTrigger(t); });
  if (i < a.length) {
    ScriptApp.newTrigger('importarRecursos').timeBased().after(60 * 1000).create();
    Logger.log('Van ' + i + ' de ' + a.length + '. Sigue sola en 1 minuto.');
  } else {
    P.deleteProperty('IMP_I');
    crearCarpetas();
    Logger.log('Listo: ' + a.length + ' archivos importados.');
  }
}

/* ================= SUMATE A LA AGRUPACIÓN =================
 * Guarda cada respuesta del formulario "Sumate" en la pestaña 'Sumate' de la planilla privada y avisa por mail
 * (a AVISO_A, o a la cuenta que instaló el script si está vacío). El mail se puede responder directo a la persona.
 */
function sumate_(d) {
  const nombre = clean_(d.nombre, 100), mail = clean_(d.mail, 120), wa = clean_(d.whatsapp, 30);
  if (nombre.length < 2) return json_({ ok: false, error: 'falta el nombre' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return json_({ ok: false, error: 'mail inválido' });
  if (wa.replace(/\D/g, '').length < 8) return json_({ ok: false, error: 'whatsapp inválido' });
  const part = (Array.isArray(d.participar) ? d.participar : []).slice(0, 12).map(function (x) { return clean_(x, 60); }).filter(String).join(', ');
  const anio = clean_(d.anio, 40), car = clean_(d.carrera, 120), tiempo = clean_(d.tiempo, 40), msg = clean_(d.mensaje, 600);
  const ss = ss_();
  let sh = ss.getSheetByName('Sumate');
  if (!sh) {
    sh = ss.insertSheet('Sumate');
    sh.appendRow(['Fecha', 'Nombre y apellido', 'WhatsApp', 'Mail', 'Año', 'Carrera', 'Quiere participar en', 'Tiempo', 'Mensaje', 'Contactado']);
    sh.setFrozenRows(1); sh.getRange(1, 1, 1, 10).setFontWeight('bold');
  }
  sh.appendRow([new Date(), nombre, wa, mail, anio, car, part, tiempo, msg, 'No']);
  const cuerpo = 'Alguien quiere sumarse a la agrupación:\n\n' +
    'Nombre: ' + nombre + '\nWhatsApp: ' + wa + '\nMail: ' + mail + '\nAño: ' + anio + '\nCarrera: ' + car + '\n' +
    'Quiere participar en: ' + part + '\nTiempo: ' + tiempo + '\nMensaje: ' + (msg || '-') + '\n\nPlanilla: ' + ss.getUrl();
  MailApp.sendEmail(aviso_(), 'ABM FaMAF: ' + nombre + ' quiere sumarse', cuerpo, { replyTo: mail });
  return json_({ ok: true });
}
