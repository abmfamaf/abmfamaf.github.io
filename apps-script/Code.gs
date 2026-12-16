/**
 * Apunteca FAMAF · ABM — backend (Google Apps Script)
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
  if (!id) { const n = SpreadsheetApp.create('Apunteca FAMAF - Subidas (privada)'); id = n.getId(); p.setProperty('SHEET_ID', id); }
  return SpreadsheetApp.openById(id);
}
function aviso_() { return AVISO_A.indexOf('@') > 0 ? AVISO_A : Session.getEffectiveUser().getEmail(); }
// Mails a quienes usan la web: texto y HTML juntos, remitente "ABM FAMAF" y respuesta a la cuenta de ABM (ayuda a que no caigan en Spam).
function mailCliente_(to, asunto, texto) {
  const esc = function (v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
  const html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;color:#1b1b1b;max-width:560px">' +
    esc(texto).split('\n\n').map(function (p) { return '<p style="margin:0 0 14px">' + p.replace(/\n/g, '<br>') + '</p>'; }).join('') +
    '<p style="margin:18px 0 0;font-size:12px;color:#666">Recibís este mail porque hiciste un pedido en abmfamaf.github.io. Si te llegó a Spam, marcalo como «No es spam» o agregá ' + esc(aviso_()) + ' a tus contactos.</p></div>';
  try {
    if (MailApp.getRemainingDailyQuota() < 1) return false;     // sin cupo de mails hoy: el pedido sigue igual
    MailApp.sendEmail({ to: to, subject: asunto, body: texto, htmlBody: html, name: 'ABM FAMAF', replyTo: aviso_() });
    return true;
  } catch (x) { return false; }
}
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
    if (d.accion === 'pedido') return pedido_(d);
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
  if (e && e.parameter && e.parameter.action === 'drive') return json_(driveInfo_(e.parameter.id));
  if (e && e.parameter && e.parameter.action === 'pedido') return json_(consultaPedido_(e.parameter.n, e.parameter.m));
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
  if (sh.getName() === 'Pedidos') return pedidoEstado_(e);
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
  const ss = SpreadsheetApp.create('Agenda y novedades FAMAF (editar acá)');
  p.setProperty('AGENDA_ID', ss.getId());
  const si = SpreadsheetApp.newDataValidation().requireValueInList(['Sí', 'No'], true).build();
  const ev = ss.getSheets()[0]; ev.setName('Eventos');
  ev.appendRow(['Título', 'Fecha', 'Hora', 'Lugar', 'Link', '¿Mostrar?', 'Mostrar desde', 'Fecha fin', 'Prioridad']);
  ev.getRange('I2:I500').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Alta', 'Normal', 'Baja'], true).build());
  ev.getRange('C2:C500').setNumberFormat('@');
  ev.getRange('B2:B500').setNumberFormat('dd/MM/yyyy').setDataValidation(SpreadsheetApp.newDataValidation().requireDate().build());
  ev.getRange('G2:G500').setNumberFormat('dd/MM/yyyy');
  ev.getRange('F2:F500').setDataValidation(si);
  ev.appendRow(['Charla de bienvenida a ingresantes (EJEMPLO, borrar)', new Date(), '18:00', 'FAMAF', '', 'No', '']);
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
  nv.appendRow(['Bienvenidos a la Apunteca (EJEMPLO, borrar)', 'Acá vas a encontrar apuntes, parciales y planes de FAMAF.', '', '', '📚', 'No', 'No', '', '']);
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
  MailApp.sendEmail(aviso_(), 'ABM FAMAF: ' + nombre + ' quiere sumarse', cuerpo, { replyTo: mail });
  return json_({ ok: true });
}

/* ================= FOTOCOPIAS: PEDIDOS =================
 * La web manda el pedido (archivo PDF o link de Drive, opciones y datos). Acá se recalcula el precio con los valores de
 * /data/fotocopias.json (el mismo archivo que usa la web), se guarda el archivo en Drive ("Pedidos fotocopias", ordenado en subcarpetas por mes y por día),
 * se anota en la pestaña 'Pedidos' de la planilla privada y se mandan dos mails: el aviso a ABM y la confirmación a quien pide.
 * Columna C (Estado): entra como 'Pedido iniciado' (transferencia con comprobante) o 'Presupuesto solicitado' (efectivo).
 * Después: En producción → Listo para retirar (avisa por mail a quien encargó) → Entregado. También: Cancelado.
 */
const FOTO_JSON = 'https://abmfamaf.github.io/data/fotocopias.json';
const MAX_PDF = 30 * 1024 * 1024, MAX_COMP = 5 * 1024 * 1024;
const ESTADOS_PEDIDO = ['Presupuesto solicitado', 'Pedido iniciado', 'En producción', 'Listo para retirar', 'Entregado', 'Cancelado'];
const COLS_PEDIDO = ['Fecha', 'N.º', 'Estado', 'Nombre', 'Mail', 'WhatsApp', 'Producto', 'Páginas', 'Páginas detectadas', 'Impresión',
  'Por carilla', 'Terminación', 'Hojas', 'Ejemplares', 'Precio unitario', 'Total', 'Pago', 'Comprobante', 'Archivo', 'Carpeta', 'Aviso de retiro', 'Portada aparte', 'Archivo para imprimir', 'Avisar por WhatsApp', 'Cancelado el'];

function foto_() {
  const c = CacheService.getScriptCache(), k = 'foto_json';
  let t = c.get(k);
  if (!t) { t = UrlFetchApp.fetch(FOTO_JSON + '?t=' + Date.now(), { muteHttpExceptions: true }).getContentText(); c.put(k, t, 600); }
  return JSON.parse(t);
}
function cotizar_(F, p, faz, k, anillar, portada) {  // misma cuenta que la web (ecuación de Schulz)
  const I = F.insumos, port = !!portada && p > 1, resto = port ? Math.ceil((p - 1) / k) : Math.ceil(p / k), c = resto + (port ? 1 : 0);
  const h = port ? 1 + (faz === 2 ? Math.ceil(resto / 2) : resto) : (faz === 2 ? Math.ceil(c / 2) : c);
  let costo = c * I.copia_bn + h * I.hoja_a4, tomos = 1;
  if (anillar) {
    tomos = Math.ceil(h / F.max_hojas_tomo); const b = Math.floor(h / tomos), r = h % tomos;
    for (let i = 0; i < tomos; i++) { const ht = b + (i < r ? 1 : 0); const e = F.espirales.filter(function (x) { return ht <= x[0]; })[0]; costo += e[2] + 2 * I.tapa; }
  }
  const t = F.tramos.filter(function (x) { return x[0] === null || h <= x[0]; })[0]; costo += t[1];
  return { carillas: c, hojas: h, tomos: tomos, precio: Math.round(costo * t[2] / F.redondeo) * F.redondeo };
}
function contarPaginasPdf_(blob) {                  // aproximado: cuenta objetos /Type /Page (sirve de control)
  try { const m = blob.getDataAsString('ISO-8859-1').match(/\/Type\s*\/Page[^s]/g); return m ? m.length : ''; } catch (e) { return ''; }
}
function pedidosSheet_() {
  const ss = ss_();
  let sh = ss.getSheetByName('Pedidos');
  if (!sh) { sh = ss.insertSheet('Pedidos'); sh.setFrozenRows(1); }
  if (sh.getRange(1, COLS_PEDIDO.length).getValue() !== COLS_PEDIDO[COLS_PEDIDO.length - 1]) {   // crea o actualiza encabezados y lista de estados
    sh.getRange(1, 1, 1, COLS_PEDIDO.length).setValues([COLS_PEDIDO]).setFontWeight('bold');
    sh.getRange('C2:C').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(ESTADOS_PEDIDO, true).build());
    sh.getRange('O2:P').setNumberFormat('$#,##0');
  }
  return sh;
}
function pedido_(d) {
  const F = foto_();
  const nombre = clean_(d.nombre, 100), mail = clean_(d.mail, 120), wa = clean_(d.whatsapp, 30);
  if (nombre.length < 2) return json_({ ok: false, error: 'Falta tu nombre y apellido.' });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return json_({ ok: false, error: 'Revisá el mail.' });
  if (wa.replace(/\D/g, '').length < 8) return json_({ ok: false, error: 'Revisá el WhatsApp.' });
  const n = Math.max(1, Math.min(50, parseInt(d.ejemplares, 10) || 1));
  const pago = d.pago === 'Efectivo' ? 'Efectivo' : 'Transferencia';
  if (pago === 'Transferencia' && !(d.comprobante && d.comprobante.data)) return json_({ ok: false, error: 'Adjuntá el comprobante de la transferencia.' });
  const pre = (F.predefinidos || []).filter(function (x) { return x.id === d.producto; })[0];
  let producto, unit, pags = '', faz = '', pk = '', term = '', hojas = '', port = false;
  if (pre) { producto = pre.nombre; unit = pre.precio; }
  else {
    if (F.propio_desde && Date.now() < Date.parse(F.propio_desde + 'T00:00:00-03:00')) return json_({ ok: false, error: 'La impresión de archivos propios arranca el ' + F.propio_desde.split('-').reverse().join('/') + '. Hasta entonces solo tomamos pedidos de los apuntes del ingreso.' });
    const p = parseInt(d.paginas, 10);
    if (!(p >= 1 && p <= 5000)) return json_({ ok: false, error: 'Revisá la cantidad de páginas.' });
    const fz = d.faz === 1 ? 1 : 2, k = [1, 2, 4].indexOf(d.por_carilla) >= 0 ? d.por_carilla : 1, an = d.anillado !== false;
    port = !!d.portada && (k > 1 || fz === 2);
    const q = cotizar_(F, p, fz, k, an, port);
    producto = 'Archivo propio'; unit = q.precio; pags = p; faz = fz === 2 ? 'Doble faz' : 'Simple faz'; pk = k; hojas = q.hojas;
    term = an ? (q.tomos > 1 ? q.tomos + ' tomos anillados' : 'Anillado') : 'Hojas sueltas';
    if (!d.archivo && !/^https:\/\/(drive|docs)\.google\.com\//.test(String(d.link || ''))) return json_({ ok: false, error: 'Subí el PDF o pegá un link de Drive.' });
  }
  const total = unit * n;
  const peso = Math.round((((d.archivo && d.archivo.data) || '').length + ((d.impuesto && d.impuesto.data) || '').length) * 3 / 4);
  if (peso && !cupoArchivos_(peso)) return json_({ ok: false, error: 'Hoy ya se subieron muchos archivos. Pegá el link de Drive de tu PDF (compartido como "Cualquier persona con el enlace") en vez de subir el archivo.' });
  const sh = pedidosSheet_();
  const numero = 'F-' + Utilities.formatDate(new Date(), 'America/Argentina/Cordoba', 'yyMMdd') + '-' + (sh.getLastRow());
  const tz = 'America/Argentina/Cordoba', ahora = new Date();          // Pedidos fotocopias / 2026-12 / 2026-12-15 / F-… · Nombre
  const base = folder_(DriveApp.getFolderById(ROOT_FOLDER), 'Pedidos fotocopias');
  const dia = folder_(folder_(base, Utilities.formatDate(ahora, tz, 'yyyy-MM')), Utilities.formatDate(ahora, tz, 'yyyy-MM-dd'));
  const dest = dia.createFolder(numero + ' · ' + nombre);
  let archivo = '', detectadas = '', comp = '', impreso = '';
  if (d.archivo && d.archivo.data) {
    const bytes = Utilities.base64Decode(d.archivo.data);
    if (bytes.length > MAX_PDF) throw new Error('archivo muy grande');
    const b = Utilities.newBlob(bytes, 'application/pdf', clean_(d.archivo.nombre, 120).replace(/[\\\/]/g, '_') || 'apunte.pdf');
    detectadas = contarPaginasPdf_(b); archivo = dest.createFile(b).getUrl();
  } else if (d.link) {                              // link de Drive: si es público, se guarda una copia en la carpeta del pedido
    archivo = clean_(d.link, 300);
    try {
      const f = archivoPublico_(idDrive_(d.link));
      if (f.getSize() > MAX_PDF || !cupoArchivos_(f.getSize())) throw new Error('sin copia');   // queda solo el link
      const b = f.getMimeType() === 'application/pdf' ? f.getBlob() : f.getAs('application/pdf');
      detectadas = contarPaginasPdf_(b); archivo = dest.createFile(b.setName(f.getName().replace(/\.pdf$/i, '') + '.pdf')).getUrl();
    } catch (x) {}
  }
  if (d.impuesto && d.impuesto.data) {               // el mismo PDF ya armado con la configuración elegida (lo arma la web)
    const bytes = Utilities.base64Decode(d.impuesto.data);
    if (bytes.length > MAX_PDF) throw new Error('archivo muy grande');
    impreso = dest.createFile(Utilities.newBlob(bytes, 'application/pdf', clean_(d.impuesto.nombre, 160).replace(/[\\\/]/g, '_') || 'para imprimir.pdf')).getUrl();
  }
  if (d.comprobante && d.comprobante.data) {
    const mime = ['application/pdf', 'image/png', 'image/jpeg'].indexOf(d.comprobante.mime) >= 0 ? d.comprobante.mime : 'application/pdf';
    const bytes = Utilities.base64Decode(d.comprobante.data);
    if (bytes.length > MAX_COMP) throw new Error('comprobante muy grande');
    comp = dest.createFile(Utilities.newBlob(bytes, mime, 'Comprobante ' + numero)).getUrl();
  }
  sh.appendRow([new Date(), numero, pago === 'Transferencia' ? 'Pedido iniciado' : 'Presupuesto solicitado', nombre, mail, wa, producto, pags, detectadas, faz, pk, term, hojas, n, unit, total, pago, comp, archivo, dest.getUrl(), '', pags ? (port ? 'Sí' : 'No') : '', impreso || (pags && pk === 1 && !port ? 'Igual al original' : '')]);
  const $ = function (v) { return '$' + Math.round(v).toLocaleString('es-AR'); };
  const det = producto + (pags ? ' · ' + pags + ' páginas · ' + faz + (pk > 1 ? ' · ' + pk + ' por carilla' : '') + (port ? ' · portada aparte' : '') + ' · ' + term : '') + ' · ' + n + ' ejemplar' + (n > 1 ? 'es' : '');
  alarma_();                                          // a ABM le llega un resumen por hora (tareasHorarias), no un mail por pedido
  const pagoTxt = pago === 'Transferencia'
    ? 'Recibimos tu comprobante: tu pedido ya está iniciado y te avisamos por mail cuando esté listo para retirar.'
    : 'Te vamos a escribir para coordinar el pago en efectivo. Lo imprimimos cuando esté pagado y te avisamos por mail cuando esté listo para retirar.';
  const enviado = mailCliente_(mail, 'Tu pedido de fotocopias ' + numero + ' · ABM FAMAF',
    'Hola, ' + nombre.split(' ')[0] + ':\n\nRecibimos tu pedido de fotocopias.\n\nN.º de pedido: ' + numero + '\nDetalle: ' + det + '\nTotal: ' + $(total) +
    '\n\n' + pagoTxt + '\n\nRetiro: ' + F.retiro + '\n\nCualquier duda, respondé este mail.\nAgrupación Bialet Massé (ABM) · FAMAF');
  return json_({ ok: true, numero: numero, total: total, mail: enviado });
}

// Estado de un pedido. 'Listo para retirar': avisa por mail una sola vez (fecha en 'Aviso de retiro'); si no hay cupo de mails,
// queda 'Pendiente', aparece un link para avisar por WhatsApp y se reintenta solo cada hora. 'Cancelado': se anota la fecha y,
// pasadas 24 h, la carpeta del pedido va a la papelera de Drive (se recupera desde ahí durante 30 días).
function pedidoEstado_(e) {
  if (e.range.getColumn() !== 3 || e.range.getRow() < 2 || e.range.getNumRows() > 1) return;
  const sh = e.range.getSheet(), row = e.range.getRow(), v = e.range.getValue();
  sh.getRange(row, 25).setValue(v === 'Cancelado' ? new Date() : '');
  if (v !== 'Listo para retirar') return;
  const avisado = sh.getRange(row, 21).getValue();
  if (avisado && String(avisado).indexOf('Pendiente') !== 0) return;
  avisoListo_(sh, row);
}
function avisoListo_(sh, row) {
  const r = sh.getRange(row, 1, 1, COLS_PEDIDO.length).getValues()[0];
  const numero = r[1], nombre = String(r[3]), mail = String(r[4]), wa = String(r[5]), producto = r[6], total = r[15];
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) return;
  const txt = 'Hola, ' + nombre.split(' ')[0] + ':\n\nTu pedido de fotocopias ' + numero + ' (' + producto + ') ya está listo para retirar.' +
    (total ? '\nTotal: $' + Math.round(total).toLocaleString('es-AR') : '') + '\n\nPara coordinar el día y el lugar de retiro, respondé este mail.' +
    '\n\nAgrupación Bialet Massé (ABM) · FAMAF';
  if (mailCliente_(mail, 'Tu pedido ' + numero + ' está listo para retirar · ABM FAMAF', txt)) {
    sh.getRange(row, 21).setValue(new Date()); sh.getRange(row, 24).setValue(''); return;
  }
  sh.getRange(row, 21).setValue('Pendiente: sin cupo de mails');
  const corto = 'Hola, ' + nombre.split(' ')[0] + '. Te escribimos de ABM FAMAF: tu pedido de fotocopias ' + numero + ' ya está listo para retirar. ¿Cuándo te queda cómodo pasar?';
  const link = waLink_(wa, corto);
  if (link) sh.getRange(row, 24).setFormula('=HYPERLINK("' + link + '","Avisar por WhatsApp")');
}
function waLink_(wa, texto) {                       // número argentino a formato wa.me (549 + área + número, sin 0 ni 15)
  let d = String(wa).replace(/\D/g, '').replace(/^0+/, '');
  if (d.indexOf('54') === 0) d = d.slice(2).replace(/^9/, '');
  if (d.length === 12) { for (const a of [3, 2, 4]) if (d.substr(a, 2) === '15') { d = d.slice(0, a) + d.slice(a + 2); break; } }
  if (d.length !== 10) return '';
  return 'https://wa.me/549' + d + '?text=' + encodeURIComponent(texto);
}

// Cupo de archivos subidos por día (protege el Drive de pedidos falsos en masa). Si se pasa, la web pide un link de Drive.
const CUPO_ARCHIVOS_DIA = 2 * 1024 * 1024 * 1024, ALARMA_PEDIDOS = 30;
function cupoArchivos_(bytes) {
  const p = PropertiesService.getScriptProperties(), k = 'bytes_' + Utilities.formatDate(new Date(), 'America/Argentina/Cordoba', 'yyyyMMdd');
  const usado = Number(p.getProperty(k) || 0);
  if (usado + bytes > CUPO_ARCHIVOS_DIA) return false;
  p.setProperty(k, String(usado + bytes)); return true;
}
// Alarma: si entran 30 o más pedidos en 10 minutos, un solo mail a ABM (como mucho uno por hora). No bloquea nada.
function alarma_() {
  const c = CacheService.getScriptCache(), now = Date.now();
  const ts = JSON.parse(c.get('ped_ts') || '[]').filter(function (t) { return now - t < 600000; });
  ts.push(now); c.put('ped_ts', JSON.stringify(ts), 900);
  if (ts.length >= ALARMA_PEDIDOS && !c.get('alarma')) {
    c.put('alarma', '1', 3600);
    try {
      MailApp.sendEmail(aviso_(), 'ALERTA fotocopias: ' + ts.length + ' pedidos en 10 minutos',
        'Entraron ' + ts.length + ' pedidos en los últimos 10 minutos. Puede ser mucha demanda o pedidos falsos.\n\n' +
        'Revisá la pestaña Pedidos: ' + ss_().getUrl() + '\nSi son falsos, marcalos como "Cancelado": en 24 h sus carpetas van a la papelera de Drive.');
    } catch (x) {}
  }
}

// Cada hora (activador instalado con instalarTareas): resumen de pedidos nuevos para ABM, reintento de avisos pendientes
// y papelera para las carpetas de pedidos cancelados hace más de 24 h.
function tareasHorarias() {
  const sh = pedidosSheet_(), last = sh.getLastRow();
  if (last < 2) return;
  const rows = sh.getRange(2, 1, last - 1, COLS_PEDIDO.length).getValues();
  const p = PropertiesService.getScriptProperties(), ult = Number(p.getProperty('ult_resumen') || 0);
  const nuevos = rows.filter(function (r) { return r[0] instanceof Date && r[0].getTime() > ult; });
  if (nuevos.length && MailApp.getRemainingDailyQuota() > 0) {
    const $ = function (v) { return '$' + Math.round(Number(v) || 0).toLocaleString('es-AR'); };
    const lineas = nuevos.map(function (r) {
      const ojo = [];
      if (r[7] && (r[10] > 1 || r[21] === 'Sí') && !r[22]) ojo.push('no llegó el archivo armado');
      if (r[7] && r[8] && r[7] !== r[8]) ojo.push('el PDF parece tener ' + r[8] + ' páginas y declararon ' + r[7]);
      return '• ' + r[1] + ' · ' + r[3] + ' · ' + r[6] + (r[7] ? ' (' + r[7] + ' pág.)' : '') + ' · ' + r[13] + ' ej. · ' + $(r[15]) + ' · ' + r[16] +
        (r[17] ? ' (con comprobante)' : '') + '\n  ' + r[4] + ' · WhatsApp ' + r[5] + '\n  Carpeta: ' + r[19] + (ojo.length ? '\n  OJO: ' + ojo.join('; ') : '');
    });
    MailApp.sendEmail(aviso_(), 'Fotocopias: ' + nuevos.length + ' pedido' + (nuevos.length > 1 ? 's' : '') + ' nuevo' + (nuevos.length > 1 ? 's' : ''),
      lineas.join('\n\n') + '\n\nPlanilla: ' + ss_().getUrl());
    p.setProperty('ult_resumen', String(Math.max.apply(null, nuevos.map(function (r) { return r[0].getTime(); }))));
  }
  rows.forEach(function (r, i) {
    const row = i + 2;
    if (r[2] === 'Listo para retirar' && String(r[20]).indexOf('Pendiente') === 0) avisoListo_(sh, row);
    if (r[2] === 'Cancelado' && r[24] instanceof Date && Date.now() - r[24].getTime() > 864e5 && /\/folders\/([\w-]+)/.test(String(r[19]))) {
      try { DriveApp.getFolderById(/\/folders\/([\w-]+)/.exec(String(r[19]))[1]).setTrashed(true); sh.getRange(row, 20).setValue('En la papelera desde ' + Utilities.formatDate(new Date(), 'America/Argentina/Cordoba', 'dd/MM/yyyy')); } catch (x) {}
    }
  });
}
// Correr UNA vez a mano (no borra los otros activadores): instala la tarea de cada hora y actualiza la pestaña Pedidos.
function instalarTareas() {
  pedidosSheet_();
  if (!PropertiesService.getScriptProperties().getProperty('ult_resumen')) PropertiesService.getScriptProperties().setProperty('ult_resumen', String(Date.now()));
  if (!ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'tareasHorarias'; }))
    ScriptApp.newTrigger('tareasHorarias').timeBased().everyHours(1).create();
  Logger.log('Listo. Cupo de mails que queda hoy: ' + MailApp.getRemainingDailyQuota());
}

// Seguimiento desde la web (/pedido/): con número y mail devuelve el estado. Sin el mail correcto no muestra nada.
function consultaPedido_(n, m) {
  n = String(n || '').trim().toUpperCase(); m = String(m || '').trim().toLowerCase();
  if (!/^F-\d{6}-\d+$/.test(n) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m)) return { ok: false };
  const sh = pedidosSheet_(), last = sh.getLastRow();
  if (last < 2) return { ok: false };
  const rows = sh.getRange(2, 1, last - 1, 17).getValues();
  for (let i = rows.length - 1; i >= 0; i--) {
    const r = rows[i];
    if (String(r[1]).toUpperCase() === n && String(r[4]).trim().toLowerCase() === m)
      return { ok: true, numero: r[1], estado: r[2], producto: r[6], total: Number(r[15]) || 0, pago: r[16],
        fecha: r[0] instanceof Date ? Utilities.formatDate(r[0], 'America/Argentina/Cordoba', 'dd/MM/yyyy') : '' };
  }
  return { ok: false };
}

// Prueba y puesta a punto: Ejecutar → probarFotocopias. Actualiza la pestaña Pedidos y tiene que mostrar 10500.
function probarFotocopias() { pedidosSheet_(); Logger.log(cotizar_(foto_(), 202, 2, 1, true).precio); }

/* ---- links de Drive en el cotizador ----
 * La web pide ?action=drive&id=… para leer un PDF (o un Doc/Slides, que se exporta a PDF) compartido como
 * "Cualquier persona con el enlace". Por seguridad solo se leen archivos públicos (no los restringidos a la UNC ni los privados).
 */
function idDrive_(u) {
  u = String(u || '');
  const m = u.match(/\/d\/([\w-]{20,})/) || u.match(/[?&]id=([\w-]{20,})/) || u.match(/^([\w-]{20,})$/);
  if (!m) throw new Error('link');
  return m[1];
}
function archivoPublico_(id) {                      // solo archivos abiertos a "Cualquier persona con el enlace"
  let f, acc;
  try { f = DriveApp.getFileById(id); } catch (e) { throw new Error('sinacceso'); }
  try { acc = f.getSharingAccess(); } catch (e) { throw new Error('privado'); }
  if (acc === DriveApp.Access.DOMAIN_WITH_LINK || acc === DriveApp.Access.DOMAIN) throw new Error('dominio');
  if (acc !== DriveApp.Access.ANYONE_WITH_LINK && acc !== DriveApp.Access.ANYONE) throw new Error('privado');
  return f;
}
function driveInfo_(id) {
  let f;
  try { f = archivoPublico_(idDrive_(id)); }
  catch (e) { const k = String(e.message); return { ok: false, error: ['link', 'dominio', 'sinacceso'].indexOf(k) >= 0 ? k : 'privado' }; }
  try {
    const mime = f.getMimeType(), esPdf = mime === 'application/pdf';
    if (!esPdf && mime.indexOf('application/vnd.google-apps.') !== 0) return { ok: false, error: 'formato' };
    const b = esPdf ? f.getBlob() : f.getAs('application/pdf'), bytes = b.getBytes();
    return { ok: true, nombre: f.getName().replace(/\.pdf$/i, '') + '.pdf', size: bytes.length, paginas: contarPaginasPdf_(b) || 0,
      data: bytes.length <= 15 * 1024 * 1024 ? Utilities.base64Encode(bytes) : '' };
  } catch (e) { return { ok: false, error: /download|descarg/i.test(String(e.message)) ? 'descarga' : 'lectura' }; }
}
