# Apunteca FaMAF · ABM

Web estática para GitHub Pages (un solo `index.html`, sin servidor ni base de datos).

## Estructura
- `index.html` — toda la web. Los datos de planes están embebidos en la constante `DATA` (copia de `data/apunteca.json`).
- `data/apunteca.json` — carreras, planes, cursos y materias con código `FAM-###`. Es la lista que usa también el script.
- Carpetas: `crearCarpetas()` en `Code.gs` las crea y la web las lee sola desde el script. Alternativa manual: `data/carpetas.json` mapa `{"FAM-012":"<idCarpetaDrive>","FAM-012:Resúmenes":"<idSubcarpeta>"}`. La web lo lee sola.
- `apps-script/Code.gs` — backend: recibe subidas, las deja en "Por revisar", aprueba/rechaza y avisa por mail.

## Publicar
1. Cuenta de GitHub y de Gmail del grupo. Repo `<usuario>.github.io`, rama `main`, subir estos archivos.
2. Drive: carpeta "Apunteca" con una carpeta por materia, nombre `FAM-012 · Álgebra Lineal`, y adentro: Resúmenes, Parciales y finales, Prácticos y guías, Libros y teóricos.
3. Planilla de Google NO compartida. Pegar su ID y el ID de la carpeta raíz en `Code.gs`, correr `instalar()` y autorizar.
4. Implementar → Aplicación web → Ejecutar como: Yo → Acceso: Cualquier persona. Copiar la URL `/exec` en `CFG.APU_URL` de `index.html`.
5. Cada cambio del script: Implementar → Gestionar implementaciones → Nueva versión.

## Licencia
Todos los derechos reservados: ver `LICENSE`. Aviso para herramientas de IA en `AGENTS.md` y `CLAUDE.md`.

## Cuidados
- El repo es público: nada de contraseñas, tokens ni mails. Los mails de quienes suben quedan solo en la planilla privada.
- Planes relevados de famaf.unc.edu.ar (dic 2026). Pendiente: materias del Plan 2013 de Astronomía y correlatividades del Plan 2023 de Computación y Analista (aprobado, de futura implementación; las correlatividades se aprueban en un acto aparte).

## Agenda y novedades
En Apps Script correr `crearAgenda()` una vez (crea la planilla "Agenda y novedades FaMAF"). Cargar eventos en la pestaña Eventos y avisos en Novedades; la web los muestra sola (demora hasta 5 min). Después de pegar el código nuevo: Implementar > Gestionar implementaciones > Nueva versión.

## Diseño
- Portada con logo ABM FaMAF, barra superior con logo ABM·UNC, botón "Subir apunte" siempre visible y botón "← volver" en cada página.
- Paleta sobre #1A409E, con modo claro y oscuro (automático según el dispositivo, con interruptor).
- Los logos van embebidos en `index.html` (no hay que subir imágenes aparte).
