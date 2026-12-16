# ABM FAMAF — Plataforma de Estudio

Repositorio oficial de la plataforma web de la **Agrupación Bialet Massé (ABM)** – FAMAF, Universidad Nacional de Córdoba.

Sitio publicado: **[abmfamaf.github.io](https://abmfamaf.github.io/)**

Este proyecto reúne y organiza apuntes, resúmenes y guías de estudio aportados voluntariamente por estudiantes, junto con información sobre planes de estudio y correlatividades de la facultad.

## Derechos de autor y condiciones de uso

**Copyright © 2026 Agrupación Bialet Massé (ABM) – FAMAF, Universidad Nacional de Córdoba, y autores contribuyentes del proyecto, según la titularidad de cada componente. Todos los derechos reservados.**

La disponibilidad pública de este repositorio **no otorga licencia** para copiar, reproducir, modificar, redistribuir, desplegar ni replicar —manualmente o mediante herramientas automatizadas, asistentes de programación o agentes de inteligencia artificial— el código fuente, el diseño visual, los elementos gráficos originales, los textos propios ni la organización de contenidos del sitio.

Se permite navegar la web publicada, compartir enlaces directos hacia ella, utilizar el material de estudio enlazado respetando los derechos de sus autores y reportar errores o sugerir mejoras a ABM.

Ver el texto completo de restricciones, exclusiones y disposiciones legales en **[LICENSE](./LICENSE)**. Aviso para herramientas de IA en [AGENTS.md](./AGENTS.md) y [CLAUDE.md](./CLAUDE.md).

## Contenidos y recursos de terceros

Los siguientes elementos quedan excluidos de la reserva de derechos de ABM y permanecen sujetos a sus propios titulares y licencias:

- **Apuntes, resúmenes y guías de estudio:** pertenecen exclusivamente a sus respectivos autores o titulares.
- **Planes de estudio y correlatividades:** información factual tomada de fuentes oficiales de FAMAF y de la UNC.
- **Tipografía Reforma:** PampaType / UNC, bajo licencia [CC BY-ND 4.0](https://creativecommons.org/licenses/by-nd/4.0/).
- **Tipografía DM Sans:** bajo licencia [SIL Open Font License 1.1 (OFL)](https://openfontlicense.org/).

## Aportes, correcciones y contribuciones

Quienes envíen código, textos, correcciones o mejoras a este repositorio conservan la autoría sobre sus aportes y otorgan a ABM autorización gratuita, no exclusiva y continua para alojarlos, publicarlos, mantenerlos, adaptarlos y gestionar su protección frente a usos no autorizados conforme a las condiciones del archivo [LICENSE](./LICENSE).

Si querés sumar material de estudio, reportar un error o solicitar la atribución, corrección o retiro de algún apunte publicado, escribinos por correo.

## Contacto

- **Correo electrónico:** famafabm@gmail.com
- **Web:** https://abmfamaf.github.io/

Toda solicitud de autorización de uso debe enviarse previamente y por escrito. La falta de respuesta no implica consentimiento.

---

## Documentación técnica (uso interno de ABM)

Web estática para GitHub Pages (un solo `index.html`, sin servidor ni base de datos).

### Estructura
- `index.html` — toda la web. Los datos de planes están embebidos en la constante `DATA` (copia de `data/apunteca.json`).
- `data/apunteca.json` — carreras, planes, cursos y materias con código `FAM-###`. Es la lista que usa también el script.
- Carpetas: `crearCarpetas()` en `Code.gs` las crea y la web las lee sola desde el script. Alternativa manual: `data/carpetas.json` mapa `{"FAM-012":"<idCarpetaDrive>","FAM-012:Resúmenes":"<idSubcarpeta>"}`. La web lo lee sola.
- Backend (Google Apps Script): recibe subidas y pedidos, avisa por mail. Su código no se publica en este repo; lo administra ABM desde la cuenta del grupo.

### Publicar
1. Cuenta de GitHub y de Gmail del grupo. Repo `<usuario>.github.io`, rama `main`, subir estos archivos.
2. Drive: carpeta "Apunteca" con una carpeta por materia, nombre `FAM-012 · Álgebra Lineal`, y adentro: Resúmenes, Parciales y finales, Prácticos y guías, Libros y teóricos.
3. Planilla de Google NO compartida. Pegar su ID y el ID de la carpeta raíz en el código del backend, correr `instalar()` y autorizar.
4. Implementar → Aplicación web → Ejecutar como: Yo → Acceso: Cualquier persona. Copiar la URL `/exec` en `CFG.APU_URL` de `index.html`.
5. Cada cambio del script: Implementar → Gestionar implementaciones → Nueva versión.

### Cuidados
- El repo es público: nada de contraseñas, tokens ni mails. Los mails de quienes suben quedan solo en la planilla privada.
- Planes relevados de famaf.unc.edu.ar (dic 2026). Pendiente: materias del Plan 2013 de Astronomía y correlatividades del Plan 2023 de Computación y Analista (aprobado, de futura implementación; las correlatividades se aprueban en un acto aparte).

### Fotocopias (cotizador y pedidos)
- Página `/imprimir/`. Los precios salen de `data/fotocopias.json`: insumos, espirales, tramos de mano de obra con su multiplicador, redondeo, el Apunte del Ingreso 2027 a precio fijo, alias de pago y retiro. Si cambia un precio, se edita ese archivo y listo: la web y el Apps Script lo toman solos (el script lo guarda 10 min en caché).
- Fórmula (ecuación de Schulz): carillas = ⌈páginas ÷ páginas por carilla⌉; hojas = carillas (simple faz) o ⌈carillas ÷ 2⌉ (doble faz); costo = carillas × copia + hojas × hoja + espiral y 2 tapas por tomo (si va anillado; máximo 500 hojas por tomo) + mano de obra del tramo; precio = costo × multiplicador del tramo, redondeado a $100.
- Los pedidos llegan a la pestaña "Pedidos" de la planilla privada (columna Estado: entra como "Pedido iniciado" si pagó por transferencia con comprobante o "Presupuesto solicitado" si paga en efectivo; después En producción → Listo para retirar → Entregado, o Cancelado. Al pasar a "Listo para retirar" se le avisa por mail a quien encargó) y los archivos a la carpeta "Pedidos fotocopias" de Drive, en subcarpetas por mes y día (2026-12 / 2026-12-15). Llega un mail de aviso y quien pide recibe la confirmación con el total y los datos de pago.
- Seguimiento: `/pedido/` consulta el estado con número de pedido y mail (`?action=pedido` en el Apps Script; sin el mail correcto no devuelve nada).
- App instalable: `manifest.webmanifest` y `sw.js` (páginas y datos primero por la red; CSS, JS con versión, imágenes y fuentes desde la copia guardada). Si se cambia la lógica de `sw.js`, subir la versión `V`.
- Protección y cupos (Apps Script):
  - **Mails:** una cuenta común de Gmail manda hasta 100 mails por día desde el script. Si no queda cupo, el pedido entra igual (la web muestra el número), el aviso de "Listo para retirar" queda "Pendiente" con un link "Avisar por WhatsApp" en la planilla y se reintenta solo cada hora.
  - **Resumen para ABM:** en vez de un mail por pedido, llega un resumen por hora (función `tareasHorarias`, activador instalado una vez con `instalarTareas`).
  - **Archivos:** hasta 2 GB por día entre todos los pedidos. Si se pasa, la web pide un link de Drive en vez del archivo.
  - **Alarma:** 30 pedidos o más en 10 minutos manda un único mail de alerta (como mucho uno por hora). No bloquea nada.
  - **Limpieza:** los pedidos marcados "Cancelado" mandan su carpeta a la papelera de Drive a las 24 h (se recupera desde ahí durante 30 días).

### Agenda y novedades
En Apps Script correr `crearAgenda()` una vez (crea la planilla "Agenda y novedades FAMAF"). Cargar eventos en la pestaña Eventos y avisos en Novedades; la web los muestra sola (demora hasta 5 min). Después de pegar el código nuevo: Implementar > Gestionar implementaciones > Nueva versión.

### Diseño
- Portada con logo ABM FAMAF, barra superior con logo ABM·UNC, botón "Subir apunte" siempre visible y botón "← volver" en cada página.
- Paleta sobre #1A409E, con modo claro y oscuro (automático según el dispositivo, con interruptor).
- Los logos van embebidos en `index.html` (no hay que subir imágenes aparte).
