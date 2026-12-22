/* (c) 2026 Agrupación Bialet Massé (ABM) – FAMAF, UNC. Todos los derechos reservados (Ley 11.723). Prohibida su copia, adaptación o redistribución, también mediante agentes de IA. Ver LICENSE y AGENTS.md en el repositorio. */
"use strict";
/* ============ CONFIG (lo único que hay que completar al publicar) ============ */
const CFG = {
  APU_URL: "https://script.google.com/macros/s/AKfycbxCao1a5zVK8lttNweJUXinTX9ClNRnTW9yypGDAGKAtfEidlOrTDg97VCVG2HMBZbXmg/exec",        // URL /exec del Apps Script de la Apunteca (ver apps-script/Code.gs)
  FOLDERS: {},        // { "FAM-012": "<idCarpetaDrive>", "FAM-012:Resúmenes": "<idSubcarpeta>" }
  FOLDERS_URL: "/data/carpetas.json" // opcional: mismo mapa en un JSON del repo
};
const DATA = {"actualizado":"2026-12-09","carreras":[{"id":"lm","nombre":"Licenciatura en Matemática","corto":"Mat.","tipo":"Licenciaturas","planes":[{"id":"2013","nombre":"Plan 2013","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-matem%C3%A1tica/","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-002"],[1,"1C","FAM-003"],[1,"1C","FAM-004"],[1,"2C","FAM-005"],[1,"2C","FAM-006"],[1,"2C","FAM-007"],[2,"1C","FAM-008"],[2,"1C","FAM-009"],[2,"1C","FAM-010"],[2,"2C","FAM-011"],[2,"2C","FAM-012"],[2,"2C","FAM-013"],[3,"1C","FAM-014"],[3,"1C","FAM-015"],[3,"2C","FAM-016"],[3,"2C","FAM-017"],[4,"1C","FAM-018"],[4,"1C","FAM-019"],[4,"2C","FAM-020"],[4,"2C","FAM-021"],[5,"A","FAM-022"],[5,"1C",null,"Especialidad I"],[5,"1C","FAM-023"],[5,"2C",null,"Optativa"],[5,"2C",null,"Especialidad II"],[5,"OPT","FAM-024"],[5,"OPT","FAM-025"]],"cr":{"FAM-001":{"r":[],"a":[],"f":[]},"FAM-002":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-003":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-004":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-005":{"r":["Introducción a la Física"],"a":["Curso de Nivelación"],"f":["Introducción a la Física"]},"FAM-006":{"r":["Álgebra I"],"a":["Curso de Nivelación"],"f":["Álgebra I"]},"FAM-007":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"f":["Análisis Matemático I"]},"FAM-008":{"r":["Álgebra II"],"a":["Álgebra I"],"f":["Álgebra II"]},"FAM-009":{"r":["Álgebra II","Análisis Matemático II"],"a":["Álgebra I","Análisis Matemático I"],"f":["Álgebra II","Análisis Matemático II"]},"FAM-010":{"r":["Álgebra II","Análisis Matemático II"],"a":["Álgebra I","Análisis Matemático I"],"f":["Álgebra II","Análisis Matemático II"]},"FAM-011":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-012":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-013":{"r":["Análisis Numérico I","Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Numérico I","Análisis Matemático III"]},"FAM-014":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-015":{"r":["Probabilidad"],"a":["Análisis Matemático III"],"f":["Probabilidad"]},"FAM-016":{"r":["Álgebra III"],"a":["Álgebra II"],"f":["Álgebra III"]},"FAM-017":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-018":{"r":["Análisis Numérico I","Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Numérico I","Análisis Matemático III"]},"FAM-019":{"r":["Álgebra III","Geometría Diferencial","Topología General"],"a":["Álgebra II","Análisis Matemático III"],"f":["Álgebra III","Geometría Diferencial","Topología General"]},"FAM-020":{"r":["Topología General","Funciones Reales"],"a":["Análisis Matemático III","Probabilidad"],"f":["Topología General","Funciones Reales"]},"FAM-021":{"r":["Ecuaciones Diferenciales I","Funciones Analíticas"],"a":["Análisis Numérico II"],"f":["Ecuaciones Diferenciales I","Funciones Analíticas","Análisis Numérico II"]},"FAM-022":{"ver":true},"Especialidad I":{"ver":true},"FAM-023":{"r":["Funciones Reales"],"a":["Probabilidad"],"f":["Funciones Reales","Topología General"]},"Especialidad II":{"ver":true},"FAM-024":{"r":["Análisis Numérico II"],"a":["Análisis Numérico I","Análisis Matemático III"],"f":["Análisis Numérico II","Análisis Matemático III"]},"FAM-025":{"r":[],"a":["Estructuras Algebraicas"],"f":["Estructuras Algebraicas"]}},"corr":"https://famaf.unc.edu.ar/documents/6052/LM_601.pdf"}]},{"id":"lf","nombre":"Licenciatura en Física","corto":"Física","tipo":"Licenciaturas","planes":[{"id":"2010","nombre":"Plan 2010","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-f%C3%ADsica/","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-004"],[1,"1C","FAM-002"],[1,"1C","FAM-003"],[1,"2C","FAM-026"],[1,"2C","FAM-007"],[1,"2C","FAM-006"],[2,"1C","FAM-027"],[2,"1C","FAM-028"],[2,"1C","FAM-029"],[2,"1C","FAM-009"],[2,"2C","FAM-030"],[2,"2C","FAM-031"],[2,"2C","FAM-032"],[3,"1C","FAM-033"],[3,"1C","FAM-034"],[3,"1C","FAM-035"],[3,"1C","FAM-036"],[3,"2C","FAM-037"],[3,"2C","FAM-038"],[3,"2C","FAM-039"],[4,"1C","FAM-040"],[4,"1C","FAM-041"],[4,"1C","FAM-042"],[4,"2C","FAM-043"],[4,"2C","FAM-044"],[4,"2C",null,"Especialidad I"],[5,"A","FAM-022"],[5,"1C","FAM-045"],[5,"1C",null,"Especialidad II"],[5,"2C","FAM-046"]],"cr":{"FAM-001":{"r":[],"a":[],"f":[]},"FAM-004":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-002":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-003":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-026":{"r":["Introducción a la Física"],"a":["Curso de Nivelación"],"f":["Introducción a la Física"]},"FAM-007":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"f":["Análisis Matemático I"]},"FAM-006":{"r":["Álgebra I"],"a":["Curso de Nivelación"],"f":["Álgebra I"]},"FAM-027":{"r":["Álgebra II","Análisis Matemático II"],"a":["Álgebra I","Análisis Matemático I"],"f":["Álgebra II","Análisis Matemático II"]},"FAM-028":{"r":["Análisis Matemático II","Física General I"],"a":["Análisis Matemático I","Introducción a la Física"],"f":["Análisis Matemático II","Física General I"]},"FAM-029":{"r":["Física General I"],"a":["Introducción a la Física"],"f":["Introducción a la Física"]},"FAM-009":{"r":["Álgebra II","Análisis Matemático II"],"a":["Álgebra I","Análisis Matemático I"],"f":["Álgebra II","Análisis Matemático II"]},"FAM-030":{"r":["Análisis Matemático III","Física General II"],"a":["Álgebra II","Análisis Matemático II","Física General I"],"f":["Análisis Matemático III","Física General II"]},"FAM-031":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-032":{"r":["Física General II"],"a":["Análisis Matemático II","Física General I","Física Experimental I"],"f":["Análisis Matemático II","Física General I","Física Experimental I"]},"FAM-033":{"r":["Métodos Matemáticos de la Física I","Física General III"],"a":["Análisis Matemático III","Física General II"],"f":["Física Experimental I","Métodos Matemáticos de la Física I","Física General III"]},"FAM-034":{"r":["Física General III"],"a":["Análisis Matemático III","Física General II","Física Experimental II"],"f":["Análisis Matemático III","Física General II","Física Experimental II"]},"FAM-035":{"r":["Métodos Matemáticos de la Física I","Física General III"],"a":["Análisis Matemático III","Física General II"],"f":["Métodos Matemáticos de la Física I","Física General III"]},"FAM-036":{"r":["Métodos Matemáticos de la Física I"],"a":["Análisis Matemático III"],"f":["Métodos Matemáticos de la Física I"]},"FAM-037":{"r":[],"a":["Métodos Matemáticos de la Física I","Física General III"],"f":["Métodos Matemáticos de la Física I","Física General III","Física Experimental I"]},"FAM-038":{"r":["Electromagnetismo I","Métodos Matemáticos de la Física II"],"a":["Métodos Matemáticos de la Física I","Física General III"],"f":["Electromagnetismo I","Métodos Matemáticos de la Física II"]},"FAM-039":{"r":["Física General IV"],"a":["Métodos Matemáticos de la Física I","Física General III","Física Experimental III"],"f":["Métodos Matemáticos de la Física I","Física General III","Física Experimental III"]},"FAM-040":{"r":["Métodos Matemáticos de la Física II","Mecánica"],"a":["Electromagnetismo I","Física General IV"],"f":["Electromagnetismo I","Física General IV","Métodos Matemáticos de la Física II","Mecánica"]},"FAM-041":{"r":["Mecánica"],"a":["Electromagnetismo I"],"f":["Electromagnetismo I","Física General IV","Mecánica"]},"FAM-042":{"r":["Electromagnetismo II"],"a":["Electromagnetismo I","Física General IV","Física Experimental IV"],"f":["Electromagnetismo I","Física General IV","Física Experimental IV"]},"FAM-043":{"r":["Mecánica Cuántica I","Termodinámica y Mecánica Estadística I"],"a":["Mecánica","Métodos Matemáticos de la Física II"],"f":["Mecánica Cuántica I","Termodinámica y Mecánica Estadística I"]},"FAM-044":{"r":["Mecánica Cuántica I"],"a":["Mecánica","Métodos Matemáticos de la Física II"],"f":["Mecánica Cuántica I"]},"Especialidad I":{"r":["Lo que solicite el docente (con aprobación del HCD)"],"a":["Lo que solicite el docente (con aprobación del HCD)"],"f":["Lo que solicite el docente (con aprobación del HCD)"]},"FAM-022":{"r":["Especialidad I + lo que solicite el docente"],"a":["Electromagnetismo II","Mecánica Cuántica I","Termodinámica y Mecánica Estadística I","Física Experimental V"],"f":["Especialidad II","Física del Estado Sólido","Física Contemporánea + lo que solicite el docente"]},"FAM-045":{"r":["Mecánica Cuántica II","Termodinámica y Mecánica Estadística II"],"a":["Electromagnetismo II","Mecánica Cuántica I","Termodinámica y Mecánica Estadística I"],"f":["Electromagnetismo II","Mecánica Cuántica II","Termodinámica y Mecánica Estadística II"]},"Especialidad II":{"r":["Lo que solicite el docente (con aprobación del HCD)"],"a":["Lo que solicite el docente (con aprobación del HCD)"],"f":["Lo que solicite el docente (con aprobación del HCD)"]},"FAM-046":{"r":["Mecánica Cuántica II","Termodinámica y Mecánica Estadística II"],"a":["Electromagnetismo II","Mecánica Cuántica I","Termodinámica y Mecánica Estadística I"],"f":["Electromagnetismo II","Mecánica Cuántica II","Termodinámica y Mecánica Estadística II"]}},"corr":"https://famaf.unc.edu.ar/documents/6055/LF_621.pdf"}]},{"id":"la","nombre":"Licenciatura en Astronomía","corto":"Astro.","tipo":"Licenciaturas","planes":[{"id":"2023","nombre":"Plan 2023","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-astronom%C3%ADa/","nota":"Rige para todos desde 2027. Título intermedio a los 3 años: Técnico/a Universitario/a en Astronomía.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-004"],[1,"1C","FAM-003"],[1,"1C","FAM-002"],[1,"1C","FAM-047"],[1,"2C","FAM-026"],[1,"2C","FAM-007"],[1,"2C","FAM-006"],[2,"1C","FAM-009"],[2,"1C","FAM-028"],[2,"1C","FAM-029"],[2,"1C","FAM-048"],[2,"2C","FAM-031"],[2,"2C","FAM-030"],[2,"2C","FAM-049"],[2,"2C","FAM-050"],[3,"1C","FAM-035"],[3,"1C","FAM-051"],[3,"1C","FAM-052"],[3,"1C","FAM-036"],[3,"2C","FAM-038"],[3,"2C","FAM-037"],[3,"2C","FAM-053"],[4,"1C","FAM-054"],[4,"1C","FAM-055"],[4,"1C","FAM-056"],[4,"2C","FAM-057"],[4,"2C","FAM-058"],[4,"2C","FAM-059"],[5,"A","FAM-022"],[5,"1C",null,"Especialidad I"],[5,"1C","FAM-060"],[5,"2C",null,"Especialidad II"],[5,"2C","FAM-061"]],"cr":{"FAM-001":{"r":[],"a":[],"f":[]},"FAM-004":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-003":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-002":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-047":{"r":["Curso de Nivelación"],"a":[],"f":["PROMO"]},"FAM-026":{"r":["Introducción a la Física"],"a":["Curso de Nivelación"],"f":["Introducción a la Física"]},"FAM-007":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"f":["Análisis Matemático I"]},"FAM-006":{"r":["Álgebra I"],"a":["Curso de Nivelación"],"f":["Álgebra I"]},"FAM-009":{"r":["Álgebra II","Análisis Matemático II"],"a":["Álgebra I","Análisis Matemático I"],"f":["Álgebra II","Análisis Matemático II"]},"FAM-028":{"r":["Análisis Matemático II","Física General I"],"a":["Análisis Matemático I","Introducción a la Física"],"f":["Análisis Matemático II","Física General I"]},"FAM-029":{"r":["Física General I"],"a":["Introducción a la Física"],"f":["PROMO"]},"FAM-048":{"r":["Análisis Matemático II","Física General I"],"a":["Análisis Matemático I","Introducción a la Física"],"f":["Análisis Matemático II","Física General I"]},"FAM-031":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-030":{"r":["Análisis Matemático III","Física General II"],"a":["Álgebra II","Análisis Matemático II","Física General I"],"f":["Análisis Matemático III","Física General II"]},"FAM-049":{"r":["Física General II"],"a":["Análisis Matemático II","Física General I","Física Experimental I"],"f":["PROMO"]},"FAM-050":{"r":["Física General II"],"a":["Seminarios Astronómicos"],"f":["Física General II"]},"FAM-035":{"r":["Física General III","Métodos Matemáticos de la Física I"],"a":["Física General II","Análisis Matemático III"],"f":["Física General III","Métodos Matemáticos de la Física I"]},"FAM-051":{"r":["Física General III","Métodos Matemáticos de la Física I"],"a":["Física General II","Análisis Matemático III"],"f":["Física General III","Métodos Matemáticos de la Física I"]},"FAM-052":{"r":["Física General III"],"a":["Laboratorios de Termodinámica y Electromagnetismo"],"f":["PROMO"]},"FAM-036":{"r":["Métodos Matemáticos de la Física I"],"a":["Análisis Matemático III"],"f":["Métodos Matemáticos de la Física I"]},"FAM-038":{"r":["Electromagnetismo I","Métodos Matemáticos de la Física II"],"a":["Física General III","Métodos Matemáticos de la Física I"],"f":["Electromagnetismo I","Métodos Matemáticos de la Física II"]},"FAM-037":{"r":[],"a":["Física General III","Métodos Matemáticos de la Física I"],"f":["Física General III","Métodos Matemáticos de la Física I"]},"FAM-053":{"r":["Óptica Astronómica","Introducción a la Astrofísica"],"a":["Astronomía de Posición y Métodos Numéricos","Métodos Matemáticos de la Física I","Laboratorio de Óptica Astronómica"],"f":["Óptica Astronómica","Introducción a la Astrofísica"]},"FAM-054":{"r":["Electromagnetismo II","Mecánica"],"a":["Electromagnetismo I","Métodos Matemáticos de la Física II"],"f":["Electromagnetismo II","Mecánica"]},"FAM-055":{"r":["Astronomía Observacional y Reducción de Datos"],"a":["Introducción a la Astrofísica","Óptica Astronómica"],"f":["Astronomía Observacional y Reducción de Datos"]},"FAM-056":{"r":["Mecánica","Astronomía Observacional y Reducción de Datos"],"a":["Métodos Matemáticos de la Física II"],"f":["Mecánica","Astronomía Observacional y Reducción de Datos"]},"FAM-057":{"r":["Electromagnetismo II","Mecánica"],"a":["Electromagnetismo I","Métodos Matemáticos de la Física II"],"f":["Electromagnetismo II","Mecánica"]},"FAM-058":{"r":["Mecánica"],"a":["Física General II","Métodos Matemáticos de la Física II"],"f":["Mecánica"]},"FAM-059":{"r":["Elementos de Relatividad General","Astrofísica General"],"a":["Mecánica"],"f":["Elementos de Relatividad General","Astrofísica General"]},"FAM-022":{"r":["Lo que determine la dirección del mismo"],"a":[],"f":[]},"Especialidad I":{"r":["Lo que determine el personal docente encargado"],"a":[],"f":[]},"FAM-060":{"r":["Astrofísica General","Mecánica Celeste"],"a":["Astronomía Observacional y Reducción de Datos"],"f":["PROMO"]},"Especialidad II":{"r":["Lo que determine el personal docente encargado"],"a":[],"f":[]},"FAM-061":{"r":["Introducción a la Astronomía Galáctica y Extragaláctica","Seminario I"],"a":["Astrofísica General","Mecánica Celeste"],"f":["PROMO"]}},"corr":"https://famaf.unc.edu.ar/documents/6054/LA_2023.pdf"},{"id":"2013","nombre":"Plan 2013","estado":"en extinción","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-astronom%C3%ADa/","nota":"El plan se fue reemplazando año a año y 2026 es el último en que se dicta 5° año. FAMAF no publica el listado de materias de este plan en la web, por eso está pendiente de cargar.","pendiente":true,"cursos":[]}]},{"id":"lcc","nombre":"Licenciatura en Ciencias de la Computación","corto":"Computación","tipo":"Licenciaturas","planes":[{"id":"2002","nombre":"Plan 2002","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-ciencias-de-la-computaci%C3%B3n/","corr":"https://famaf.unc.edu.ar/documents/6056/LCC_638.pdf","nota":"Es el plan que se dicta actualmente. El Plan 2023 está aprobado pero todavía no se implementa.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-062"],[1,"1C","FAM-003"],[1,"1C","FAM-063"],[1,"2C","FAM-064"],[1,"2C","FAM-065"],[1,"2C","FAM-007"],[2,"1C","FAM-066"],[2,"1C","FAM-067"],[2,"1C","FAM-068"],[2,"2C","FAM-069"],[2,"2C","FAM-070"],[2,"2C","FAM-071"],[3,"1C","FAM-072"],[3,"1C","FAM-073"],[3,"1C","FAM-074"],[3,"2C","FAM-075"],[3,"2C","FAM-076"],[3,"2C","FAM-077"],[4,"1C","FAM-078"],[4,"1C","FAM-079"],[4,"2C","FAM-080"],[4,"2C","FAM-025"],[5,"A","FAM-022"],[5,"1C","FAM-081"],[5,"1C","FAM-082"],[5,"2C",null,"Optativa"],[5,"OPT","FAM-083"]],"cr":{"FAM-001":{"r":[],"a":[],"f":[]},"FAM-062":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-003":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-063":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-064":{"r":["Introducción a los Algoritmos"],"a":["Curso de Nivelación"],"f":["Introducción a los Algoritmos"]},"FAM-065":{"r":["Matemática Discreta I"],"a":["Curso de Nivelación"],"f":["Matemática Discreta I"]},"FAM-007":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"f":["Análisis Matemático I"]},"FAM-066":{"r":["Algoritmos y Estructuras de Datos I"],"a":["Introducción a los Algoritmos"],"f":["Algoritmos y Estructuras de Datos I"]},"FAM-067":{"r":["Algoritmos y Estructuras de Datos I"],"a":["Introducción a los Algoritmos"],"f":["Algoritmos y Estructuras de Datos I"]},"FAM-068":{"r":["Álgebra","Análisis Matemático II"],"a":["Matemática Discreta I","Análisis Matemático I"],"f":["Álgebra","Análisis Matemático II"]},"FAM-069":{"r":["Análisis Matemático II"],"a":["Análisis Matemático I"],"f":["Análisis Matemático II"]},"FAM-070":{"r":["Matemática Discreta I","Algoritmos y Estructuras de Datos I"],"a":["Introducción a los Algoritmos"],"f":["Matemática Discreta I","Algoritmos y Estructuras de Datos I"]},"FAM-071":{"r":["Organización del Computador"],"a":["Algoritmos y Estructuras de Datos I"],"f":["Organización del Computador"]},"FAM-072":{"r":["Algoritmos y Estructuras de Datos II","Sistemas Operativos"],"a":["Organización del Computador"],"f":["Algoritmos y Estructuras de Datos II","Sistemas Operativos"]},"FAM-073":{"r":["Algoritmos y Estructuras de Datos II"],"a":["Algoritmos y Estructuras de Datos I"],"f":["Algoritmos y Estructuras de Datos II"]},"FAM-074":{"r":["Matemática Discreta I","Algoritmos y Estructuras de Datos II"],"a":["Algoritmos y Estructuras de Datos I"],"f":["Matemática Discreta I","Algoritmos y Estructuras de Datos II"]},"FAM-075":{"r":["Algoritmos y Estructuras de Datos II"],"a":["Algoritmos y Estructuras de Datos I"],"f":["Algoritmos y Estructuras de Datos II"]},"FAM-076":{"r":["Algoritmos y Estructuras de Datos II","Sistemas Operativos"],"a":["Organización del Computador"],"f":["Algoritmos y Estructuras de Datos II","Sistemas Operativos"]},"FAM-077":{"r":["Sistemas Operativos"],"a":["Organización del Computador"],"f":["Sistemas Operativos"]},"FAM-078":{"r":["Introducción a la Lógica y la Computación"],"a":["Matemática Discreta I","Algoritmos y Estructuras de Datos II"],"f":["Introducción a la Lógica y la Computación"]},"FAM-079":{"r":["Algoritmos y Estructuras de Datos I","Probabilidad y Estadística"],"a":["Introducción a los Algoritmos","Análisis Matemático II"],"f":["Algoritmos y Estructuras de Datos I","Probabilidad y Estadística"]},"FAM-080":{"r":["Análisis Matemático II"],"a":["Análisis Matemático I"],"f":["Análisis Matemático II"]},"FAM-025":{"r":["Introducción a la Lógica y la Computación"],"a":["Matemática Discreta I","Algoritmos y Estructuras de Datos II"],"f":["Introducción a la Lógica y la Computación"]},"FAM-022":{"r":["Lo que determine el Director"],"a":["Redes y Sistemas Distribuidos","Bases de Datos","Arquitectura de Computadoras","Ingeniería del Software I","Lenguajes Formales y Computabilidad","Modelos y Simulación","Lógica","Física + lo que determine el Director"],"f":["Redes y Sistemas Distribuidos","Bases de Datos","Arquitectura de Computadoras","Ingeniería del Software I","Lenguajes Formales y Computabilidad","Modelos y Simulación","Lógica","Física + lo que determine el Director"]},"FAM-081":{"r":["Lenguajes Formales y Computabilidad","Lógica"],"a":["Introducción a la Lógica y la Computación"],"f":["Lenguajes Formales y Computabilidad","Lógica"]},"FAM-082":{"r":["Ingeniería del Software I"],"a":["Algoritmos y Estructuras de Datos II"],"f":["Ingeniería del Software I"]},"Optativa":{"r":[],"a":["Análisis Numérico","Matemática Discreta II","Paradigmas de Programación"],"f":["Análisis Numérico","Matemática Discreta II","Paradigmas de Programación"]}}},{"id":"2023","nombre":"Plan 2023","estado":"futuro","sincorr":true,"fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-ciencias-de-la-computaci%C3%B3n/","nota":"Plan aprobado (RHCD-2024-196 y RHCS-2025-1673) que todavía no se implementa: sus correlatividades no están aprobadas. Cuando se implemente, quien no haya cursado materias de 4° o 5° año pasará a este plan. Equivalencias: Análisis Matemático I → Cálculo I, Álgebra → Álgebra Lineal, Análisis Matemático II → Cálculo II; Física, Modelos y Simulación y la optativa de 120 h → Optativa I u Optativa II.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-063"],[1,"1C","FAM-084"],[1,"1C","FAM-062"],[1,"2C","FAM-085"],[1,"2C","FAM-086"],[1,"2C","FAM-064"],[2,"1C","FAM-068"],[2,"1C","FAM-067"],[2,"1C","FAM-066"],[2,"2C","FAM-070"],[2,"2C","FAM-069"],[2,"2C","FAM-071"],[3,"1C","FAM-073"],[3,"1C","FAM-074"],[3,"1C","FAM-072"],[3,"2C","FAM-076"],[3,"2C","FAM-087"],[3,"2C","FAM-075"],[4,"1C","FAM-078"],[4,"1C","FAM-088"],[4,"1C","FAM-089"],[4,"2C","FAM-025"],[4,"2C","FAM-077"],[5,"A","FAM-022"],[5,"1C","FAM-082"],[5,"1C",null,"Optativa I"],[5,"2C","FAM-081"],[5,"2C",null,"Optativa II"]]}]},{"id":"lma","nombre":"Licenciatura en Matemática Aplicada","corto":"Mat. Aplicada","tipo":"Licenciaturas","planes":[{"id":"2020","nombre":"Plan 2020","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-matem%C3%A1tica-aplicada/","corr":"https://famaf.unc.edu.ar/documents/6057/LMA_602.pdf","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-090"],[1,"1C","FAM-084"],[1,"1C","FAM-063"],[1,"2C","FAM-085"],[1,"2C","FAM-086"],[1,"2C","FAM-091"],[2,"1C","FAM-010"],[2,"1C","FAM-092"],[2,"1C","FAM-093"],[2,"2C","FAM-013"],[2,"2C","FAM-069"],[2,"2C","FAM-094"],[3,"1C","FAM-095"],[3,"1C","FAM-018"],[3,"1C","FAM-079"],[3,"2C","FAM-021"],[3,"2C","FAM-096"],[3,"2C","FAM-097"],[4,"1C","FAM-098"],[4,"1C","FAM-099"],[4,"1C","FAM-074"],[4,"2C","FAM-100"],[4,"2C",null,"Optativa I"],[4,"2C","FAM-024"],[5,"A","FAM-022"],[5,"1C","FAM-101"],[5,"1C",null,"Optativa II"],[5,"2C","FAM-102"],[5,"2C",null,"Optativa III"]],"cr":{"FAM-001":{"r":[],"a":[],"f":[]},"FAM-090":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-084":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-063":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-085":{"r":["Matemática Discreta I"],"a":[],"f":["Matemática Discreta I"]},"FAM-086":{"r":["Cálculo I"],"a":[],"f":["Cálculo I"]},"FAM-091":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-010":{"r":["Álgebra Lineal","Cálculo II"],"a":["Matemática Discreta I","Cálculo I"],"f":["Álgebra Lineal","Cálculo II"]},"FAM-092":{"r":["Álgebra Lineal","Cálculo II"],"a":["Matemática Discreta I","Cálculo I"],"f":["Álgebra Lineal","Cálculo II"]},"FAM-093":{"r":["Física I"],"a":["Matemática Discreta I","Cálculo I"],"f":["Física I"]},"FAM-013":{"r":["Análisis Numérico I","Cálculo Vectorial"],"a":["Álgebra Lineal","Cálculo II"],"f":["Análisis Numérico I","Cálculo Vectorial"]},"FAM-069":{"r":["Cálculo Vectorial"],"a":["Álgebra Lineal","Cálculo II"],"f":["Cálculo Vectorial"]},"FAM-094":{"r":["Cálculo Vectorial"],"a":["Álgebra Lineal","Cálculo II"],"f":["Cálculo Vectorial"]},"FAM-095":{"r":[],"a":["Algoritmos y Programación"],"f":["Algoritmos y Programación"]},"FAM-018":{"r":["Física I","Funciones Complejas"],"a":["Cálculo Vectorial"],"f":["Funciones Complejas"]},"FAM-079":{"r":["Probabilidad y Estadística"],"a":["Cálculo Vectorial","Análisis Numérico I"],"f":["Probabilidad y Estadística"]},"FAM-021":{"r":["Ecuaciones Diferenciales I","Física II","Funciones Complejas"],"a":["Cálculo Vectorial","Análisis Numérico I"],"f":["Ecuaciones Diferenciales I","Física II","Funciones Complejas"]},"FAM-096":{"r":["Funciones Complejas","Análisis Numérico II"],"a":["Cálculo Vectorial","Análisis Numérico I"],"f":["Funciones Complejas","Análisis Numérico II"]},"FAM-097":{"r":["Probabilidad y Estadística","Modelos y Simulación","Ecuaciones Diferenciales I"],"a":["Cálculo Vectorial","Análisis Numérico I"],"f":["Probabilidad y Estadística","Modelos y Simulación","Ecuaciones Diferenciales I"]},"FAM-098":{"r":["Cálculo Vectorial"],"a":["Análisis Numérico II"],"f":["Cálculo Vectorial"]},"FAM-099":{"r":["Modelos y Simulación"],"a":["Probabilidad y Estadística"],"f":["Modelos y Simulación"]},"FAM-074":{"r":[],"a":["Álgebra Lineal"],"f":["Álgebra Lineal"]},"FAM-100":{"r":["Ecuaciones Diferenciales I"],"a":["Física II","Funciones Complejas"],"f":["Física II","Funciones Complejas","Ecuaciones Diferenciales I"]},"Optativa I":{"r":["Lo que solicite el docente"],"a":["Lo que solicite el docente"],"f":["Lo que solicite el docente"]},"FAM-024":{"r":["Investigación de Operaciones"],"a":["Cálculo Vectorial","Análisis Numérico II"],"f":["Investigación de Operaciones"]},"FAM-022":{"r":["Lo que solicite el docente"],"a":["Lo que solicite el docente"],"f":["Lo que solicite el docente"]},"FAM-101":{"r":["Algoritmos y Estructura de Datos","Análisis Numérico I"],"a":["Algoritmos y Programación"],"f":["Algoritmos y Estructura de Datos","Análisis Numérico I"]},"Optativa II":{"r":["Lo que solicite el docente"],"a":["Lo que solicite el docente"],"f":["Lo que solicite el docente"]},"FAM-102":{"r":["Lo que solicite el docente"],"a":["Lo que solicite el docente"],"f":["Lo que solicite el docente"]},"Optativa III":{"r":["Lo que solicite el docente"],"a":["Lo que solicite el docente"],"f":["Lo que solicite el docente"]}}}]},{"id":"lhm","nombre":"Licenciatura en Hidrometeorología","corto":"Hidromet.","tipo":"Licenciaturas","planes":[{"id":"unico","nombre":"Plan vigente","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-hidrometeorolog%C3%ADa/","nota":"La web de FAMAF no indica el año del plan. Varias materias se dictan en FCEFyN y en el Instituto Gulich.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-103"],[1,"1C","FAM-104"],[1,"1C","FAM-003"],[1,"2C","FAM-085"],[1,"2C","FAM-007"],[1,"2C","FAM-105"],[1,"2C","FAM-091"],[2,"1C","FAM-069"],[2,"1C","FAM-093"],[2,"1C","FAM-106"],[2,"1C","FAM-009"],[2,"2C","FAM-107"],[2,"2C","FAM-089"],[2,"2C","FAM-058"],[2,"2C","FAM-027"],[3,"1C","FAM-108"],[3,"1C","FAM-109"],[3,"1C","FAM-110"],[3,"2C","FAM-111"],[3,"2C","FAM-112"],[3,"2C","FAM-113"],[3,"2C","FAM-114"],[4,"1C","FAM-115"],[4,"1C","FAM-116"],[4,"1C","FAM-117"],[4,"1C","FAM-118"],[4,"2C","FAM-119"],[4,"2C","FAM-120"],[4,"2C","FAM-121"],[4,"2C","FAM-122"],[5,"1C","FAM-123"],[5,"1C","FAM-124"],[5,"2C","FAM-022"],[5,"OPT",null,"Optativa I"],[5,"OPT",null,"Optativa II"]],"cr":{"FAM-001":{"r":[],"a":[],"fr":[],"f":[]},"FAM-103":{"r":["Curso de Nivelación"],"a":[],"fr":[],"f":["Curso de Nivelación"]},"FAM-104":{"r":["Curso de Nivelación"],"a":[],"fr":[],"f":["Curso de Nivelación"]},"FAM-003":{"r":["Curso de Nivelación"],"a":[],"fr":[],"f":["Curso de Nivelación"]},"FAM-085":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"fr":["Análisis Matemático I"],"f":["Curso de Nivelación"]},"FAM-007":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"fr":[],"f":["Análisis Matemático I"]},"FAM-105":{"r":["Introducción a la Atmósfera"],"a":["Curso de Nivelación"],"fr":["Introducción a la Atmósfera"],"f":["Curso de Nivelación"]},"FAM-091":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"fr":["Análisis Matemático I"],"f":["Curso de Nivelación"]},"FAM-069":{"r":["Análisis Matemático I"],"a":[],"fr":["Análisis Matemático I"],"f":[]},"FAM-093":{"r":["Análisis Matemático I","Análisis Matemático II","Física I"],"a":[],"fr":["Análisis Matemático I","Análisis Matemático II","Física I"],"f":[]},"FAM-106":{"r":["Introducción a la Atmósfera","Instrumental y Prácticas de Laboratorio I"],"a":[],"fr":["Introducción a la Atmósfera","Instrumental y Prácticas de Laboratorio I"],"f":[]},"FAM-009":{"r":["Análisis Matemático II"],"a":["Análisis Matemático I"],"fr":[],"f":["Análisis Matemático II"]},"FAM-107":{"r":["Química General","Física I","Análisis Matemático III"],"a":[],"fr":["Química General","Física I","Análisis Matemático III"],"f":[]},"FAM-089":{"r":["10 materias"],"a":[],"fr":["10 materias"],"f":[]},"FAM-058":{"r":["Física II","Análisis Matemático III"],"a":[],"fr":["Física II","Análisis Matemático III"],"f":[]},"FAM-027":{"r":["Análisis Matemático I","Análisis Matemático II"],"a":[],"fr":["Análisis Matemático I","Análisis Matemático II"],"f":[]},"FAM-108":{"r":["Mecánica de Fluidos"],"a":[],"fr":["Mecánica de Fluidos"],"f":[]},"FAM-109":{"r":["Física III","Mecánica de Fluidos"],"a":["Introducción a la Atmósfera"],"fr":[],"f":["Física III","Mecánica de Fluidos","Introducción a la Atmósfera"]},"FAM-110":{"r":[],"a":["Curso de Nivelación"],"fr":[],"f":["Curso de Nivelación"]},"FAM-111":{"r":["Hidrometeorología I","Hidrología y Procesos Hidráulicos"],"a":[],"fr":["Hidrometeorología I","Hidrología y Procesos Hidráulicos"],"f":[]},"FAM-112":{"r":["Instrumental y Prácticas de Laboratorio I"],"a":[],"fr":["Instrumental y Prácticas de Laboratorio I"],"f":[]},"FAM-113":{"r":["Termodinámica de la Atmósfera"],"a":["Física III","Mecánica de Fluidos"],"fr":[],"f":["Termodinámica de la Atmósfera"]},"FAM-114":{"r":["Probabilidad y Estadística","Métodos Numéricos","Informática"],"a":[],"fr":["Probabilidad y Estadística","Métodos Numéricos","Informática"],"f":[]},"FAM-115":{"r":["Hidrología y Procesos Hidráulicos","Hidrometeorología I"],"a":[],"fr":["Hidrología y Procesos Hidráulicos","Hidrometeorología I"],"f":[]},"FAM-116":{"r":["Dinámica de la Atmósfera I"],"a":[],"fr":["Dinámica de la Atmósfera I"],"f":[]},"FAM-117":{"r":["Instrumental y Prácticas de Laboratorio I","Hidrometeorología II"],"a":[],"fr":["Instrumental y Prácticas de Laboratorio I","Hidrometeorología II"],"f":[]},"FAM-118":{"r":["Hidrología y Procesos Hidráulicos"],"a":[],"fr":["Hidrología y Procesos Hidráulicos"],"f":[]},"FAM-119":{"r":["Química General","Termodinámica de la Atmósfera"],"a":[],"fr":["Química General","Termodinámica de la Atmósfera"],"f":[]},"FAM-120":{"r":["Meteorología Sinóptica"],"a":[],"fr":["Meteorología Sinóptica"],"f":[]},"FAM-121":{"r":["Métodos Numéricos","Informática","Introducción al Sensado Remoto"],"a":[],"fr":["Métodos Numéricos","Informática","Introducción al Sensado Remoto"],"f":[]},"FAM-122":{"r":["Introducción al Sensado Remoto"],"a":[],"fr":["Introducción al Sensado Remoto"],"f":[]},"FAM-123":{"r":["Hidrología y Procesos Hidráulicos","Análisis de Series Temporales","Climatología"],"a":[],"fr":["Hidrología y Procesos Hidráulicos","Análisis de Series Temporales","Climatología"],"f":[]},"FAM-124":{"r":["Dinámica de la Atmósfera I"],"a":[],"fr":[],"f":["Dinámica de la Atmósfera I"]},"FAM-022":{"r":[],"a":["27 materias aprobadas"],"fr":[],"f":["Todas las demás materias"]},"Optativa I":{"r":["Según asignatura"],"a":["Según asignatura"],"fr":["Según asignatura"],"f":["Según asignatura"]},"Optativa II":{"r":["Según asignatura"],"a":["Según asignatura"],"fr":["Según asignatura"],"f":["Según asignatura"]}},"corr":"https://famaf.unc.edu.ar/documents/6058/LHM_690.pdf"}]},{"id":"pm","nombre":"Profesorado en Matemática","corto":"Prof. Mat.","tipo":"Profesorados","planes":[{"id":"1998","nombre":"Plan 1998","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/profesorado-en-matem%C3%A1tica/","nota":"Las materias del profesorado se agrupan como optativas cuando FAMAF no les asigna cuatrimestre.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-002"],[1,"1C","FAM-003"],[1,"2C","FAM-007"],[1,"2C","FAM-006"],[2,"1C","FAM-125"],[2,"1C","FAM-009"],[2,"1C","FAM-126"],[2,"2C","FAM-127"],[2,"2C","FAM-128"],[2,"2C","FAM-129"],[3,"A","FAM-130"],[3,"1C","FAM-131"],[3,"1C","FAM-132"],[3,"2C","FAM-133"],[3,"2C","FAM-134"],[4,"A","FAM-135"],[4,"A","FAM-136"],[4,"1C","FAM-137"],[4,"1C","FAM-138"],[4,"OPT","FAM-139"],[4,"OPT","FAM-097"],[4,"OPT","FAM-070"],[4,"OPT","FAM-140"],[4,"OPT","FAM-012"],[4,"OPT","FAM-141"]],"cr":{"FAM-001":{"r":[],"a":[],"f":[]},"FAM-002":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-003":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-007":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"f":["Análisis Matemático I"]},"FAM-006":{"r":["Álgebra I"],"a":["Curso de Nivelación"],"f":["Álgebra I"]},"FAM-125":{"r":["Álgebra II"],"a":["Álgebra I"],"f":["Álgebra II"]},"FAM-009":{"r":["Álgebra II","Análisis Matemático II"],"a":["Álgebra I","Análisis Matemático I"],"f":["Álgebra II","Análisis Matemático II"]},"FAM-126":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-127":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-128":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-129":{"r":["Análisis Matemático I","Álgebra II"],"a":["Álgebra I"],"f":["Análisis Matemático I","Álgebra II"]},"FAM-130":{"r":["Pedagogía","Psicología del Aprendizaje","Geometría I"],"a":["Análisis Matemático I","Álgebra II"],"f":["Pedagogía","Psicología del Aprendizaje","Geometría I"]},"FAM-131":{"r":["Geometría I"],"a":["Análisis Matemático I","Álgebra II"],"f":["Geometría I"]},"FAM-132":{"r":["Álgebra II","Análisis Matemático II"],"a":["Álgebra I","Análisis Matemático I"],"f":["Álgebra II","Análisis Matemático II"]},"FAM-133":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-134":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-135":{"r":["Análisis Matemático III"],"a":["Análisis Matemático II","Didáctica Especial y Taller de Matemática"],"f":["Análisis Matemático II","Didáctica Especial y Taller de Matemática"]},"FAM-136":{"r":["Didáctica Especial y Taller de Matemática"],"a":["Pedagogía","Psicología del Aprendizaje","Geometría I"],"f":["Didáctica Especial y Taller de Matemática"]},"FAM-137":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-138":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-139":{"r":["Análisis Matemático III","Elementos de Física"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III","Elementos de Física"]},"FAM-097":{"r":["Introducción a Probabilidad y Estadística"],"a":["Análisis Matemático III"],"f":["Introducción a Probabilidad y Estadística"]},"FAM-070":{"r":["Álgebra II"],"a":["Álgebra I"],"f":["Álgebra II"]},"FAM-140":{"r":["Computación","Geometría II"],"a":["Psicología del Aprendizaje","Geometría I","Pedagogía"],"f":["Psicología del Aprendizaje","Geometría II","Pedagogía","Computación"]},"FAM-012":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-141":{"r":["Didáctica Especial y Taller de Matemática"],"a":["Pedagogía","Psicología del Aprendizaje"],"f":["Didáctica Especial y Taller de Matemática"]}},"corr":"https://famaf.unc.edu.ar/documents/6231/pm2c2026.pdf"}]},{"id":"pf","nombre":"Profesorado en Física","corto":"Prof. Física","tipo":"Profesorados","planes":[{"id":"1998","nombre":"Plan 1998","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/profesorado-en-f%C3%ADsica/","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-003"],[1,"1C","FAM-004"],[1,"1C","FAM-002"],[1,"2C","FAM-007"],[1,"2C","FAM-006"],[1,"2C","FAM-026"],[2,"1C","FAM-028"],[2,"1C","FAM-142"],[2,"1C","FAM-126"],[2,"2C","FAM-030"],[2,"2C","FAM-128"],[3,"A","FAM-143"],[3,"1C","FAM-132"],[3,"1C","FAM-033"],[3,"2C","FAM-139"],[3,"2C","FAM-133"],[4,"A","FAM-144"],[4,"A","FAM-136"],[4,"1C","FAM-145"]],"cr":{"FAM-001":{"r":[],"a":[],"f":[]},"FAM-003":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-004":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-002":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-007":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"f":["Análisis Matemático I"]},"FAM-006":{"r":["Álgebra I"],"a":["Curso de Nivelación"],"f":["Álgebra I"]},"FAM-026":{"r":["Análisis Matemático I","Introducción a la Física"],"a":["Curso de Nivelación"],"f":["Análisis Matemático I","Introducción a la Física"]},"FAM-028":{"r":["Análisis Matemático II","Física General I"],"a":["Análisis Matemático I","Introducción a la Física"],"f":["Análisis Matemático II","Física General I"]},"FAM-142":{"r":["Álgebra II","Análisis Matemático II"],"a":["Álgebra I","Análisis Matemático I"],"f":["Álgebra II","Análisis Matemático II"]},"FAM-126":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-030":{"r":["Complementos de Análisis Matemático","Física General II"],"a":["Álgebra II","Análisis Matemático II","Física General I"],"f":["Complementos de Análisis Matemático","Física General II"]},"FAM-128":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-143":{"r":["Física General III","Pedagogía","Psicología del Aprendizaje"],"a":["Complementos de Análisis Matemático","Física General II"],"f":["Física General III","Pedagogía","Psicología del Aprendizaje"]},"FAM-132":{"r":["Álgebra II","Análisis Matemático II"],"a":["Álgebra I","Análisis Matemático I"],"f":["Álgebra II","Análisis Matemático II"]},"FAM-033":{"r":["Física General III"],"a":["Complementos de Análisis Matemático","Física General II"],"f":["Física General III"]},"FAM-139":{"r":["Física General I","Complementos de Análisis Matemático"],"a":["Introducción a la Física","Álgebra II","Análisis Matemático II"],"f":["Física General I","Complementos de Análisis Matemático"]},"FAM-133":{"r":["Complementos de Análisis Matemático"],"a":["Álgebra II","Análisis Matemático II"],"f":["Complementos de Análisis Matemático"]},"FAM-144":{"r":["Didáctica Especial y Taller de Física","Mecánica Clásica"],"a":["Física General III","Pedagogía","Psicología del Aprendizaje"],"f":["Didáctica Especial y Taller de Física","Mecánica Clásica"]},"FAM-136":{"r":["Didáctica Especial y Taller de Física"],"a":["Física General III","Pedagogía","Psicología del Aprendizaje"],"f":["Didáctica Especial y Taller de Física"]},"FAM-145":{"r":["Física General IV"],"a":["Física General III"],"f":["Física General IV"]}},"corr":"https://famaf.unc.edu.ar/documents/6060/PF.pdf"}]},{"id":"an","nombre":"Analista en Computación","corto":"Analista","tipo":"Títulos intermedios y tecnicaturas","planes":[{"id":"2002","nombre":"Plan 2002","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/analista-en-computaci%C3%B3n/","corr":"https://famaf.unc.edu.ar/documents/6056/LCC_638.pdf","nota":"Primeros 3 años de la Licenciatura en Ciencias de la Computación (Plan 2002), que es el plan que se dicta actualmente.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-062"],[1,"1C","FAM-003"],[1,"1C","FAM-063"],[1,"2C","FAM-064"],[1,"2C","FAM-065"],[1,"2C","FAM-007"],[2,"1C","FAM-066"],[2,"1C","FAM-067"],[2,"1C","FAM-068"],[2,"2C","FAM-069"],[2,"2C","FAM-070"],[2,"2C","FAM-071"],[3,"1C","FAM-072"],[3,"1C","FAM-073"],[3,"1C","FAM-074"],[3,"2C","FAM-075"],[3,"2C","FAM-076"],[3,"2C","FAM-077"]],"cr":{"FAM-001":{"r":[],"a":[],"f":[]},"FAM-062":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-003":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-063":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-064":{"r":["Introducción a los Algoritmos"],"a":["Curso de Nivelación"],"f":["Introducción a los Algoritmos"]},"FAM-065":{"r":["Matemática Discreta I"],"a":["Curso de Nivelación"],"f":["Matemática Discreta I"]},"FAM-007":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"f":["Análisis Matemático I"]},"FAM-066":{"r":["Algoritmos y Estructuras de Datos I"],"a":["Introducción a los Algoritmos"],"f":["Algoritmos y Estructuras de Datos I"]},"FAM-067":{"r":["Algoritmos y Estructuras de Datos I"],"a":["Introducción a los Algoritmos"],"f":["Algoritmos y Estructuras de Datos I"]},"FAM-068":{"r":["Álgebra","Análisis Matemático II"],"a":["Matemática Discreta I","Análisis Matemático I"],"f":["Álgebra","Análisis Matemático II"]},"FAM-069":{"r":["Análisis Matemático II"],"a":["Análisis Matemático I"],"f":["Análisis Matemático II"]},"FAM-070":{"r":["Matemática Discreta I","Algoritmos y Estructuras de Datos I"],"a":["Introducción a los Algoritmos"],"f":["Matemática Discreta I","Algoritmos y Estructuras de Datos I"]},"FAM-071":{"r":["Organización del Computador"],"a":["Algoritmos y Estructuras de Datos I"],"f":["Organización del Computador"]},"FAM-072":{"r":["Algoritmos y Estructuras de Datos II","Sistemas Operativos"],"a":["Organización del Computador"],"f":["Algoritmos y Estructuras de Datos II","Sistemas Operativos"]},"FAM-073":{"r":["Algoritmos y Estructuras de Datos II"],"a":["Algoritmos y Estructuras de Datos I"],"f":["Algoritmos y Estructuras de Datos II"]},"FAM-074":{"r":["Matemática Discreta I","Algoritmos y Estructuras de Datos II"],"a":["Algoritmos y Estructuras de Datos I"],"f":["Matemática Discreta I","Algoritmos y Estructuras de Datos II"]},"FAM-075":{"r":["Algoritmos y Estructuras de Datos II"],"a":["Algoritmos y Estructuras de Datos I"],"f":["Algoritmos y Estructuras de Datos II"]},"FAM-076":{"r":["Algoritmos y Estructuras de Datos II","Sistemas Operativos"],"a":["Organización del Computador"],"f":["Algoritmos y Estructuras de Datos II","Sistemas Operativos"]},"FAM-077":{"r":["Sistemas Operativos"],"a":["Organización del Computador"],"f":["Sistemas Operativos"]}}},{"id":"2023","nombre":"Plan 2023","estado":"futuro","sincorr":true,"fuente":"https://famaf.unc.edu.ar/academica/grado/analista-en-computaci%C3%B3n/","nota":"Primeros 3 años del Plan 2023 de la Licenciatura en Ciencias de la Computación, aprobado pero todavía sin implementar y sin correlatividades aprobadas.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-063"],[1,"1C","FAM-084"],[1,"1C","FAM-062"],[1,"2C","FAM-085"],[1,"2C","FAM-086"],[1,"2C","FAM-064"],[2,"1C","FAM-068"],[2,"1C","FAM-067"],[2,"1C","FAM-066"],[2,"2C","FAM-070"],[2,"2C","FAM-069"],[2,"2C","FAM-071"],[3,"1C","FAM-073"],[3,"1C","FAM-074"],[3,"1C","FAM-072"],[3,"2C","FAM-076"],[3,"2C","FAM-087"],[3,"2C","FAM-075"]]}]},{"id":"tma","nombre":"Tecnicatura Universitaria en Matemática Aplicada","corto":"Tec. Mat. Aplicada","tipo":"Títulos intermedios y tecnicaturas","planes":[{"id":"2020","nombre":"Plan 2020","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/tecnicatura-universitaria-en-matem%C3%A1tica-aplicada/","nota":"Primeros 3 años de la Licenciatura en Matemática Aplicada.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-090"],[1,"1C","FAM-084"],[1,"1C","FAM-063"],[1,"2C","FAM-085"],[1,"2C","FAM-086"],[1,"2C","FAM-091"],[2,"1C","FAM-010"],[2,"1C","FAM-092"],[2,"1C","FAM-093"],[2,"2C","FAM-013"],[2,"2C","FAM-069"],[2,"2C","FAM-094"],[3,"1C","FAM-095"],[3,"1C","FAM-018"],[3,"1C","FAM-079"],[3,"2C","FAM-021"],[3,"2C","FAM-096"],[3,"2C","FAM-097"]],"cr":{"FAM-001":{"r":[],"a":[],"f":[]},"FAM-090":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-084":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-063":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-085":{"r":["Matemática Discreta I"],"a":[],"f":["Matemática Discreta I"]},"FAM-086":{"r":["Cálculo I"],"a":[],"f":["Cálculo I"]},"FAM-091":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-010":{"r":["Álgebra Lineal","Cálculo II"],"a":["Matemática Discreta I","Cálculo I"],"f":["Álgebra Lineal","Cálculo II"]},"FAM-092":{"r":["Álgebra Lineal","Cálculo II"],"a":["Matemática Discreta I","Cálculo I"],"f":["Álgebra Lineal","Cálculo II"]},"FAM-093":{"r":["Física I"],"a":["Matemática Discreta I","Cálculo I"],"f":["Física I"]},"FAM-013":{"r":["Análisis Numérico I","Cálculo Vectorial"],"a":["Álgebra Lineal","Cálculo II"],"f":["Análisis Numérico I","Cálculo Vectorial"]},"FAM-069":{"r":["Cálculo Vectorial"],"a":["Álgebra Lineal","Cálculo II"],"f":["Cálculo Vectorial"]},"FAM-094":{"r":["Cálculo Vectorial"],"a":["Álgebra Lineal","Cálculo II"],"f":["Cálculo Vectorial"]},"FAM-095":{"r":[],"a":["Algoritmos y Programación"],"f":["Algoritmos y Programación"]},"FAM-018":{"r":["Física I","Funciones Complejas"],"a":["Cálculo Vectorial"],"f":["Funciones Complejas"]},"FAM-079":{"r":["Probabilidad y Estadística"],"a":["Cálculo Vectorial","Análisis Numérico I"],"f":["Probabilidad y Estadística"]},"FAM-021":{"r":["Ecuaciones Diferenciales I","Física II","Funciones Complejas"],"a":["Cálculo Vectorial","Análisis Numérico I"],"f":["Ecuaciones Diferenciales I","Física II","Funciones Complejas"]},"FAM-096":{"r":["Funciones Complejas","Análisis Numérico II"],"a":["Cálculo Vectorial","Análisis Numérico I"],"f":["Funciones Complejas","Análisis Numérico II"]},"FAM-097":{"r":["Probabilidad y Estadística","Modelos y Simulación","Ecuaciones Diferenciales I"],"a":["Cálculo Vectorial","Análisis Numérico I"],"f":["Probabilidad y Estadística","Modelos y Simulación","Ecuaciones Diferenciales I"]}},"corr":"https://famaf.unc.edu.ar/documents/6057/LMA_602.pdf"}]},{"id":"tas","nombre":"Tecnicatura Universitaria en Astronomía","corto":"Tec. Astronomía","tipo":"Títulos intermedios y tecnicaturas","planes":[{"id":"2023","nombre":"Plan 2023","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/tecnicatura-universitaria-en-astronom%C3%ADa/","nota":"Primeros 3 años de la Licenciatura en Astronomía.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-004"],[1,"1C","FAM-003"],[1,"1C","FAM-002"],[1,"1C","FAM-047"],[1,"2C","FAM-026"],[1,"2C","FAM-007"],[1,"2C","FAM-006"],[2,"1C","FAM-009"],[2,"1C","FAM-028"],[2,"1C","FAM-029"],[2,"1C","FAM-048"],[2,"2C","FAM-031"],[2,"2C","FAM-030"],[2,"2C","FAM-049"],[2,"2C","FAM-050"],[3,"1C","FAM-035"],[3,"1C","FAM-051"],[3,"1C","FAM-052"],[3,"1C","FAM-036"],[3,"2C","FAM-038"],[3,"2C","FAM-037"],[3,"2C","FAM-053"]],"cr":{"FAM-001":{"r":[],"a":[],"f":[]},"FAM-004":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-003":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-002":{"r":["Curso de Nivelación"],"a":[],"f":["Curso de Nivelación"]},"FAM-047":{"r":["Curso de Nivelación"],"a":[],"f":["PROMO"]},"FAM-026":{"r":["Introducción a la Física"],"a":["Curso de Nivelación"],"f":["Introducción a la Física"]},"FAM-007":{"r":["Análisis Matemático I"],"a":["Curso de Nivelación"],"f":["Análisis Matemático I"]},"FAM-006":{"r":["Álgebra I"],"a":["Curso de Nivelación"],"f":["Álgebra I"]},"FAM-009":{"r":["Álgebra II","Análisis Matemático II"],"a":["Álgebra I","Análisis Matemático I"],"f":["Álgebra II","Análisis Matemático II"]},"FAM-028":{"r":["Análisis Matemático II","Física General I"],"a":["Análisis Matemático I","Introducción a la Física"],"f":["Análisis Matemático II","Física General I"]},"FAM-029":{"r":["Física General I"],"a":["Introducción a la Física"],"f":["PROMO"]},"FAM-048":{"r":["Análisis Matemático II","Física General I"],"a":["Análisis Matemático I","Introducción a la Física"],"f":["Análisis Matemático II","Física General I"]},"FAM-031":{"r":["Análisis Matemático III"],"a":["Álgebra II","Análisis Matemático II"],"f":["Análisis Matemático III"]},"FAM-030":{"r":["Análisis Matemático III","Física General II"],"a":["Álgebra II","Análisis Matemático II","Física General I"],"f":["Análisis Matemático III","Física General II"]},"FAM-049":{"r":["Física General II"],"a":["Análisis Matemático II","Física General I","Física Experimental I"],"f":["PROMO"]},"FAM-050":{"r":["Física General II"],"a":["Seminarios Astronómicos"],"f":["Física General II"]},"FAM-035":{"r":["Física General III","Métodos Matemáticos de la Física I"],"a":["Física General II","Análisis Matemático III"],"f":["Física General III","Métodos Matemáticos de la Física I"]},"FAM-051":{"r":["Física General III","Métodos Matemáticos de la Física I"],"a":["Física General II","Análisis Matemático III"],"f":["Física General III","Métodos Matemáticos de la Física I"]},"FAM-052":{"r":["Física General III"],"a":["Laboratorios de Termodinámica y Electromagnetismo"],"f":["PROMO"]},"FAM-036":{"r":["Métodos Matemáticos de la Física I"],"a":["Análisis Matemático III"],"f":["Métodos Matemáticos de la Física I"]},"FAM-038":{"r":["Electromagnetismo I","Métodos Matemáticos de la Física II"],"a":["Física General III","Métodos Matemáticos de la Física I"],"f":["Electromagnetismo I","Métodos Matemáticos de la Física II"]},"FAM-037":{"r":[],"a":["Física General III","Métodos Matemáticos de la Física I"],"f":["Física General III","Métodos Matemáticos de la Física I"]},"FAM-053":{"r":["Óptica Astronómica","Introducción a la Astrofísica"],"a":["Astronomía de Posición y Métodos Numéricos","Métodos Matemáticos de la Física I","Laboratorio de Óptica Astronómica"],"f":["Óptica Astronómica","Introducción a la Astrofísica"]}},"corr":"https://famaf.unc.edu.ar/documents/6054/LA_2023.pdf"},{"id":"2013","nombre":"Plan 2013","estado":"en extinción","fuente":"https://famaf.unc.edu.ar/academica/grado/tecnicatura-universitaria-en-astronom%C3%ADa/","pendiente":true,"nota":"Listado de materias no publicado en la web.","cursos":[]}]}],"materias":[{"c":"FAM-001","n":"Curso de Nivelación"},{"c":"FAM-002","n":"Álgebra I"},{"c":"FAM-003","n":"Análisis Matemático I"},{"c":"FAM-004","n":"Introducción a la Física"},{"c":"FAM-005","n":"Física General"},{"c":"FAM-006","n":"Álgebra II"},{"c":"FAM-007","n":"Análisis Matemático II"},{"c":"FAM-008","n":"Álgebra III"},{"c":"FAM-009","n":"Análisis Matemático III"},{"c":"FAM-010","n":"Análisis Numérico I"},{"c":"FAM-011","n":"Probabilidad"},{"c":"FAM-012","n":"Geometría Diferencial"},{"c":"FAM-013","n":"Análisis Numérico II"},{"c":"FAM-014","n":"Topología General"},{"c":"FAM-015","n":"Funciones Reales"},{"c":"FAM-016","n":"Estructuras Algebraicas"},{"c":"FAM-017","n":"Funciones Analíticas"},{"c":"FAM-018","n":"Ecuaciones Diferenciales I"},{"c":"FAM-019","n":"Geometría Superior"},{"c":"FAM-020","n":"Análisis Funcional"},{"c":"FAM-021","n":"Ecuaciones Diferenciales II"},{"c":"FAM-022","n":"Trabajo Especial"},{"c":"FAM-023","n":"Inferencia Estadística"},{"c":"FAM-024","n":"Optimización"},{"c":"FAM-025","n":"Lógica"},{"c":"FAM-026","n":"Física General I"},{"c":"FAM-027","n":"Métodos Numéricos"},{"c":"FAM-028","n":"Física General II"},{"c":"FAM-029","n":"Física Experimental I"},{"c":"FAM-030","n":"Física General III"},{"c":"FAM-031","n":"Métodos Matemáticos de la Física I"},{"c":"FAM-032","n":"Física Experimental II"},{"c":"FAM-033","n":"Física General IV"},{"c":"FAM-034","n":"Física Experimental III"},{"c":"FAM-035","n":"Electromagnetismo I"},{"c":"FAM-036","n":"Métodos Matemáticos de la Física II"},{"c":"FAM-037","n":"Mecánica"},{"c":"FAM-038","n":"Electromagnetismo II"},{"c":"FAM-039","n":"Física Experimental IV"},{"c":"FAM-040","n":"Mecánica Cuántica I"},{"c":"FAM-041","n":"Termodinámica y Mecánica Estadística I"},{"c":"FAM-042","n":"Física Experimental V"},{"c":"FAM-043","n":"Termodinámica y Mecánica Estadística II"},{"c":"FAM-044","n":"Mecánica Cuántica II"},{"c":"FAM-045","n":"Física del Estado Sólido"},{"c":"FAM-046","n":"Física Contemporánea"},{"c":"FAM-047","n":"Seminarios Astronómicos"},{"c":"FAM-048","n":"Astronomía de Posición y Métodos Numéricos"},{"c":"FAM-049","n":"Laboratorio de Termodinámica y Electromagnetismo"},{"c":"FAM-050","n":"Introducción a la Astrofísica"},{"c":"FAM-051","n":"Óptica Astronómica"},{"c":"FAM-052","n":"Laboratorio de Óptica Astronómica"},{"c":"FAM-053","n":"Astronomía Observacional y Reducción de Datos"},{"c":"FAM-054","n":"Elementos de Relatividad General"},{"c":"FAM-055","n":"Astrofísica General"},{"c":"FAM-056","n":"Mecánica Celeste"},{"c":"FAM-057","n":"Elementos de Mecánica Cuántica"},{"c":"FAM-058","n":"Mecánica de Fluidos"},{"c":"FAM-059","n":"Introducción a la Astronomía Galáctica y Extragaláctica"},{"c":"FAM-060","n":"Seminario I"},{"c":"FAM-061","n":"Seminario II"},{"c":"FAM-062","n":"Introducción a los Algoritmos"},{"c":"FAM-063","n":"Matemática Discreta I"},{"c":"FAM-064","n":"Algoritmos y Estructuras de Datos I"},{"c":"FAM-065","n":"Álgebra"},{"c":"FAM-066","n":"Organización del Computador"},{"c":"FAM-067","n":"Algoritmos y Estructuras de Datos II"},{"c":"FAM-068","n":"Análisis Numérico"},{"c":"FAM-069","n":"Probabilidad y Estadística"},{"c":"FAM-070","n":"Introducción a la Lógica y la Computación"},{"c":"FAM-071","n":"Sistemas Operativos"},{"c":"FAM-072","n":"Redes y Sistemas Distribuidos"},{"c":"FAM-073","n":"Paradigmas de Programación"},{"c":"FAM-074","n":"Matemática Discreta II"},{"c":"FAM-075","n":"Ingeniería del Software I"},{"c":"FAM-076","n":"Bases de Datos"},{"c":"FAM-077","n":"Arquitectura de Computadoras"},{"c":"FAM-078","n":"Lenguajes Formales y Computabilidad"},{"c":"FAM-079","n":"Modelos y Simulación"},{"c":"FAM-080","n":"Física"},{"c":"FAM-081","n":"Lenguajes y Compiladores"},{"c":"FAM-082","n":"Ingeniería del Software II"},{"c":"FAM-083","n":"Álgebra Lineal Numérica"},{"c":"FAM-084","n":"Cálculo I"},{"c":"FAM-085","n":"Álgebra Lineal"},{"c":"FAM-086","n":"Cálculo II"},{"c":"FAM-087","n":"Computación y Sociedad"},{"c":"FAM-088","n":"Inteligencia Artificial"},{"c":"FAM-089","n":"Inglés"},{"c":"FAM-090","n":"Algoritmos y Programación"},{"c":"FAM-091","n":"Física I"},{"c":"FAM-092","n":"Cálculo Vectorial"},{"c":"FAM-093","n":"Física II"},{"c":"FAM-094","n":"Funciones Complejas"},{"c":"FAM-095","n":"Algoritmos y Estructura de Datos"},{"c":"FAM-096","n":"Análisis Numérico III"},{"c":"FAM-097","n":"Matemática Financiera"},{"c":"FAM-098","n":"Investigación de Operaciones"},{"c":"FAM-099","n":"Ciencia de Datos"},{"c":"FAM-100","n":"Sistemas de Control"},{"c":"FAM-101","n":"Modelos de Programación"},{"c":"FAM-102","n":"Gestión de Proyectos"},{"c":"FAM-103","n":"Introducción a la Atmósfera"},{"c":"FAM-104","n":"Química General"},{"c":"FAM-105","n":"Instrumental y Prácticas de Laboratorio I"},{"c":"FAM-106","n":"Hidrometeorología I"},{"c":"FAM-107","n":"Física III"},{"c":"FAM-108","n":"Hidrología y Procesos Hidráulicos"},{"c":"FAM-109","n":"Termodinámica de la Atmósfera"},{"c":"FAM-110","n":"Informática"},{"c":"FAM-111","n":"Hidrometeorología II"},{"c":"FAM-112","n":"Instrumental y Prácticas de Laboratorio II"},{"c":"FAM-113","n":"Dinámica de la Atmósfera I"},{"c":"FAM-114","n":"Análisis de Series Temporales"},{"c":"FAM-115","n":"Sistemas de Alerta Hidrometeorológicos"},{"c":"FAM-116","n":"Meteorología Sinóptica"},{"c":"FAM-117","n":"Introducción al Sensado Remoto"},{"c":"FAM-118","n":"Modelos Hidrológicos"},{"c":"FAM-119","n":"Química de la Atmósfera"},{"c":"FAM-120","n":"Climatología"},{"c":"FAM-121","n":"Modelado Numérico de Procesos Hidrometeorológicos"},{"c":"FAM-122","n":"Sensores Remotos y SIG"},{"c":"FAM-123","n":"Variabilidad y Cambio Climático"},{"c":"FAM-124","n":"Dinámica de la Atmósfera II"},{"c":"FAM-125","n":"Complementos de Álgebra Lineal"},{"c":"FAM-126","n":"Psicología del Aprendizaje"},{"c":"FAM-127","n":"Elementos de Física"},{"c":"FAM-128","n":"Pedagogía"},{"c":"FAM-129","n":"Geometría I"},{"c":"FAM-130","n":"Didáctica Especial y Taller de Matemática"},{"c":"FAM-131","n":"Geometría II"},{"c":"FAM-132","n":"Computación"},{"c":"FAM-133","n":"Introducción a Probabilidad y Estadística"},{"c":"FAM-134","n":"Elementos de Funciones Complejas"},{"c":"FAM-135","n":"Metodología y Práctica de la Enseñanza (Matemática)"},{"c":"FAM-136","n":"Seminario Formador de Formadores"},{"c":"FAM-137","n":"Elementos de Topología"},{"c":"FAM-138","n":"Elementos de Funciones Reales"},{"c":"FAM-139","n":"Mecánica Clásica"},{"c":"FAM-140","n":"Historia de la Matemática"},{"c":"FAM-141","n":"Abordaje STEAM y Modelización Matemática en Educación"},{"c":"FAM-142","n":"Complementos de Análisis Matemático"},{"c":"FAM-143","n":"Didáctica Especial y Taller de Física"},{"c":"FAM-144","n":"Metodología y Práctica de la Enseñanza (Física)"},{"c":"FAM-145","n":"Física Moderna"}],"equiv":[["FAM-003","FAM-084"],["FAM-065","FAM-085"],["FAM-007","FAM-086"]]};
const LOGOS={unc:"/img/logo-abm-famaf-oficial.png",famaf:"/img/logo-abm-famaf.webp"};
/* =============================================================================== */
const TIPOS=[["Resúmenes","doc","Resúmenes y apuntes de clase"],["Parciales y finales","exam","Exámenes de años anteriores"],["Prácticos y guías","pen","Guías resueltas y prácticos"],["Libros y teóricos","book","Libros, teóricos y bibliografía"]];
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const CUATL={"1C":"1° cuatrimestre","2C":"2° cuatrimestre","A":"Anual","OPT":"Optativas y sin cuatrimestre","N":"Nivelación"};
const ESTADO={vigente:["Vigente","ok"],nuevo:["Plan nuevo","ok"],"transición":["Vigente en transición","warn"],futuro:["Futura implementación",""],"en extinción":["En extinción","warn"]};

/* ---- índices ---- */
const CAR={},MAT={},USOS={};
DATA.carreras.forEach(c=>{CAR[c.id]=c;c.planes.forEach(p=>p.cursos.forEach(([a,q,code,b])=>{if(code){(USOS[code]=USOS[code]||[]).push({car:c.id,plan:p.id,a,q})}}))});
DATA.materias.forEach(m=>{
  MAT[m.c]=m;
  const stop=new Set(["de","la","los","y","a","el","del","en"]);
  const ws=m.n.replace(/[()]/g,"").split(/\s+/),ini=(keep)=>ws.filter(w=>!/^[IVX]+$/.test(w)&&(keep.includes(w.toLowerCase())||!stop.has(w.toLowerCase()))).map(w=>w[0]).join("").toLowerCase();
  m.sig=[ini([]),ini(["y"])].join(" ");
  m.h=norm(m.n+" "+m.c+" "+m.sig);
  m.uso=USOS[m.c]||[];
  m.hc=norm(m.uso.map(u=>CAR[u.car].nombre+" "+CAR[u.car].corto).join(" "));
  m.w=m.h.split(/[\s-]+/);
  m.eq=[];
});
DATA.equiv.forEach(([a,b])=>{MAT[a].eq.push(b);MAT[b].eq.push(a)});
const aYear=a=>a===0?"Nivelación":a+"° año";
const planOf=(cid,pid)=>CAR[cid].planes.find(p=>p.id===pid);
const crList=a=>a.map(x=>x==="PROMO"?"":esc(x)).filter(Boolean).join(", ");
/* correlativas visuales: qué necesitás para cursar esta materia y qué te habilita, dentro de un plan */
function planCode(p,name){const n=norm(name);for(const c of p.cursos){const code=c[2];if(code&&MAT[code]&&norm(MAT[code].n)===n)return code}return null}
function corrVis(p,code){
  if(!p.cr||p.sincorr)return "";const cr=p.cr[code];
  const chip=n=>{const c=planCode(p,n);return c?`<a class="cchip" href="#apunteca/${c}">${esc(MAT[c].n)}</a>`:`<span class="cchip off">${esc(n)}</span>`};
  const need=cr?[...new Set([...(cr.r||[]),...(cr.a||[])])].filter(x=>x!=="PROMO"):[];
  const me=norm(MAT[code].n),hab=[];
  Object.entries(p.cr).forEach(([c,x])=>{if(c!==code&&MAT[c]&&[...(x.r||[]),...(x.a||[])].some(n=>norm(n)===me))hab.push(MAT[c].n)});
  if(!need.length&&!hab.length)return "";
  return `<div class="corr">${need.length?`<div><span class="cl">${ic(P.back,' width="14" height="14"')}Antes necesitás</span><div class="cchips">${need.map(chip).join("")}</div></div>`:""}${hab.length?`<div><span class="cl">Después te habilita ${ic(P.next,' width="14" height="14"')}</span><div class="cchips">${[...new Set(hab)].map(chip).join("")}</div></div>`:""}</div>`}
function crHTML(cr){if(!cr)return "";if(cr.ver)return `<small class="crl">Correlativas: ver la tabla oficial</small>`;
  const c=[];if(cr.r&&cr.r.length)c.push(`regularizada ${crList(cr.r)}`);if(cr.a&&cr.a.length)c.push(`aprobada ${crList(cr.a)}`);
  const f=[];const promo=(cr.f||[]).includes("PROMO");if(cr.fr&&cr.fr.length)f.push(`regularizada ${crList(cr.fr)}`);if(cr.f&&cr.f.length&&!promo)f.push(`aprobada ${crList(cr.f)}`);
  if(!c.length&&!f.length&&!promo)return `<small class="crl">Sin correlativas</small>`;
  return `<small class="crl">${c.length?`<span><b>Cursar:</b> ${c.join(" · ")}</span>`:""}${promo?`<span><b>Rendir:</b> solo por promoción, sin final</span>`:f.length?`<span><b>Rendir:</b> ${f.join(" · ")}</span>`:""}</small>`}
let favs=new Set(store.get("favs",[]));
const F={q:"",car:"",plan:"",a:"",cu:"",fav:false};

/* ---- iconos, navegación y estructura ---- */
const P={
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  wa:'<path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.2A8.5 8.5 0 1 1 20.5 11.6z"/><path d="M9 8.5c0 3.4 2.6 6.5 6.4 6.6l1-1.6-2-1-1 .8c-1.2-.5-2.2-1.5-2.7-2.7l.8-1-1-2z"/>',
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  print:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
  book:'<path d="M5 3h10a4 4 0 0 1 4 4v14H9a4 4 0 0 1-4-4z"/><path d="M9 9h6M9 13h6"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 12.5 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  upload:'<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
  next:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  exam:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m9 10 2 2 4-4M9 16h6"/>',
  pen:'<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="m14 7 3 3"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'
};
const ic=(p,extra="")=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${p}</svg>`;
const back=(h,l)=>`<a class="back" href="${h}">${ic(P.back)}<span>${esc(l)}</span></a>`;
const NAV=[["inicio","Inicio","home"],["apunteca","Apuntes","book"],["planes","Planes de estudio","layers"],["agenda","Agenda","cal"],["imprimir","Fotocopias","print"],["subir","Subir un apunte","upload"],["acerca","Acerca","info"]];
(function chrome(){
  $("#logo-h").src=LOGOS.unc;$("#logo-f").src=LOGOS.unc;
  $("#tabs").innerHTML=NAV.filter(n=>n[0]!=="subir").map(([k,l])=>`<a href="#${k}" data-tab="${k}">${l==="Planes de estudio"?"Planes":l}</a>`).join("");
  $("#menu .wrap").innerHTML=NAV.map(([k,l,i])=>`<a href="#${k}" data-tab="${k}">${ic(P[i])}<span>${l}</span></a>`).join("")+`<button type="button" class="theme-btn"><span class="ti"></span><span>Cambiar tema claro u oscuro</span></button>`;
  $(".btn.up").innerHTML=ic(P.upload)+"<span>Subir apunte</span>";
  const mb=$("#mbtn"),mn=$("#menu");
  const tg=v=>{mn.hidden=!v;mb.setAttribute("aria-expanded",v);mb.querySelector("span").textContent=v?"Cerrar":"Menú"};
  mb.onclick=()=>tg(mn.hidden);
  mn.addEventListener("click",e=>{if(e.target.closest("a"))tg(false)});
  addEventListener("keydown",e=>{if(e.key==="Escape"&&!mn.hidden)tg(false)});
  addEventListener("popstate",()=>tg(false));addEventListener("hashchange",()=>tg(false));
})();

/* ---- tema ---- */
const ICON={sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'};
function isDark(){const t=document.documentElement.dataset.theme;return t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches}
function applyTheme(){const t=store.get("theme",null);if(t)document.documentElement.dataset.theme=t;document.querySelectorAll(".theme-btn").forEach(b=>{const i=b.querySelector(".ti");(i||b).innerHTML=isDark()?ICON.sun:ICON.moon})}
document.addEventListener("click",e=>{if(e.target.closest(".theme-btn")){store.set("theme",isDark()?"light":"dark");applyTheme()}});
applyTheme();

/* ---- filtros ---- */
/* búsqueda: acepta apodos (am2, aed, proba), números como romanos (álgebra 1) y un error de tipeo */
const ROM={"1":"i","2":"ii","3":"iii","4":"iv","5":"v"},ROMW=new Set(Object.values(ROM));
const ALIAS={am:"analisis matematico",alg:"algebra",aed:"algoritmos y estructuras de datos",algo:"algoritmos",md:"matematica discreta",discreta:"matematica discreta",proba:"probabilidad",numerico:"analisis numerico",edo:"ecuaciones diferenciales",electro:"electromagnetismo",cuantica:"mecanica cuantica",termo:"termodinamica",orga:"organizacion del computador",so:"sistemas operativos",ingreso:"curso de nivelacion",nivelacion:"curso de nivelacion",fisica:"fisica"};
function lev(a,b){if(a===b)return 0;const d=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
function tokScore(m,t){if(/^\d$/.test(t))return null;if(ROMW.has(t))return m.w.includes(t)?3:null;if(m.h.startsWith(t)||m.h.includes(" "+t))return 3;if(m.h.includes(t))return 2;if(m.hc.includes(t))return 1;return null}
function alts(t){const a=[[t]];if(ROM[t])a.push([ROM[t]]);const x=/^([a-z]+)(\d)$/.exec(t);if(x)a.push([...(ALIAS[x[1]]||x[1]).split(" "),ROM[x[2]]||x[2]]);if(ALIAS[t])a.push(ALIAS[t].split(" "));return a}
function qscore(m,q){let s=0;for(const t of norm(q).split(/\s+/).filter(Boolean)){let best=null;
  for(const g of alts(t)){let x=0;for(const u of g){const y=tokScore(m,u);if(y==null){x=null;break}x+=y}if(x!=null&&(best==null||x>best))best=x}
  if(best==null&&t.length>=4){const k=t.length>=7?2:1;if(m.w.some(w=>w.length>=3&&(lev(t,w)<=k||lev(t,w.slice(0,t.length))<=1)))best=1}
  if(best==null)return null;s+=best}return s}
function matches(m){
  const score=qscore(m,F.q);if(score==null)return null;
  if(F.fav&&!favs.has(m.c))return null;
  let us=m.uso;
  if(F.car)us=us.filter(u=>u.car===F.car);
  if(F.plan)us=us.filter(u=>u.plan===F.plan);
  if(F.a!=="")us=us.filter(u=>F.a==="opt"?u.q==="OPT":(u.a===+F.a&&u.q!=="OPT"));
  if(F.cu)us=us.filter(u=>u.q===F.cu);
  if(!us.length)return null;
  return{m,us,score};
}
function results(){
  const r=DATA.materias.map(matches).filter(Boolean);
  const hasQ=F.q.trim();
  r.sort((x,y)=>hasQ?(y.score-x.score||x.m.n.localeCompare(y.m.n,"es")):(F.car?(x.us[0].a-y.us[0].a||x.us[0].q.localeCompare(y.us[0].q)||x.m.n.localeCompare(y.m.n,"es")):x.m.n.localeCompare(y.m.n,"es")));
  return r;
}
function cardHTML({m,us}){
  const meta=[];
  if(F.car||F.plan){
    const u=us[0],p=planOf(u.car,u.plan);
    meta.push(`<span class="tag">${u.q==="OPT"?"Optativa":esc(aYear(u.a))}${u.q!=="OPT"&&u.q!=="N"?" · "+u.q:""}</span>`);
    if(CAR[u.car].planes.length>1)meta.push(`<span class="tag">${esc(p.nombre)}</span>`);
  }else{
    const ids=[...new Set(us.map(u=>u.car))];
    ids.slice(0,3).forEach(id=>meta.push(`<span class="tag">${esc(CAR[id].corto)}</span>`));
    if(ids.length>3)meta.push(`<span class="tag">+${ids.length-3}</span>`);
  }
  const f=favs.has(m.c);
  return `<a class="card" href="#apunteca/${m.c}"><span class="code">${m.c}</span><h3>${esc(m.n)}</h3><div class="meta">${meta.join("")}</div>
  <button class="fav" data-fav="${m.c}" aria-pressed="${f}" aria-label="${f?"Quitar de guardadas":"Guardar materia"}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg></button></a>`;
}

/* ---- vistas ---- */
const view=$("#view");
function carOptions(sel){
  const g={};DATA.carreras.forEach(c=>(g[c.tipo]=g[c.tipo]||[]).push(c));
  return Object.entries(g).map(([t,l])=>`<optgroup label="${esc(t)}">${l.map(c=>`<option value="${c.id}"${sel===c.id?" selected":""}>${esc(c.nombre)}</option>`).join("")}</optgroup>`).join("");
}
function viewApunteca(){
  view.innerHTML=`${back("#inicio","Inicio")}<h1>Apuntes de FAMAF</h1><p class="lead">Buscá tu materia y entrá a su carpeta de resúmenes, parciales, prácticos y libros. Todo lo arma la gente de la facu.</p>
  <div class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
  <input id="q" type="search" inputmode="search" autocomplete="off" placeholder="Materia, código o sigla" aria-label="Buscar materia" value="${esc(F.q)}"><kbd>/</kbd></div>
  <div class="filters">
    <div class="frow"><label for="fcar">Carrera</label><select id="fcar" class="grow"><option value="">Todas las carreras</option>${carOptions(F.car)}</select><select id="fplan" aria-label="Plan"></select></div>
    <div class="frow"><label>Año</label><div class="chips" id="fa"></div></div>
    <div class="frow"><label>Cuatrimestre</label><div class="chips" id="fcu"></div></div>
    <div class="frow"><label>Tus materias</label><button class="chip" id="ffav" aria-pressed="${F.fav}"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg><span>Guardadas</span><span class="cnt" id="ffavn"></span></button></div>
  </div>
  <div class="status"><span id="count" aria-live="polite"></span><button class="linkbtn" id="clear">Limpiar filtros</button></div>
  <div class="grid" id="list"></div>`;
  const chipSet=(el,items,key)=>{el.innerHTML=items.map(([v,l])=>`<button class="chip" data-v="${v}" aria-pressed="${String(F[key])===String(v)}">${l}</button>`).join("");el.onclick=e=>{const b=e.target.closest(".chip");if(!b)return;F[key]=String(F[key])===b.dataset.v?"":b.dataset.v;sync()}};
  function planSel(){
    const s=$("#fplan"),c=CAR[F.car];
    if(c&&c.planes.length>1){s.hidden=false;s.innerHTML=`<option value="">Todos los planes</option>`+c.planes.map(p=>`<option value="${p.id}"${F.plan===p.id?" selected":""}>${esc(p.nombre)} (${ESTADO[p.estado][0].toLowerCase()})</option>`).join("")}else{s.hidden=true;F.plan=c&&c.planes.length===1?"":F.plan&&c?F.plan:""}
  }
  function sync(){
    planSel();
    chipSet($("#fa"),[[0,"Nivelación"],[1,"1°"],[2,"2°"],[3,"3°"],[4,"4°"],[5,"5°"],["opt","Optativas"]],"a");
    chipSet($("#fcu"),[["1C","1C"],["2C","2C"],["A","Anual"]],"cu");
    $("#ffav").setAttribute("aria-pressed",F.fav);$("#ffavn").textContent=favs.size;
    const r=results();
    $("#count").textContent=r.length+(r.length===1?" materia":" materias");
    clearTimeout(window.__nr);if(!r.length&&F.q&&F.q.length>2){const q=F.q.toLowerCase();window.__nr=setTimeout(()=>gc("busqueda-sin-resultados/"+q,"Sin resultados: "+q,1),1500)}
    $("#list").innerHTML=r.length?r.map(cardHTML).join(""):F.fav&&!favs.size?`<div class="empty" style="grid-column:1/-1"><svg class="eill" viewBox="0 0 120 80" aria-hidden="true"><path d="M14 66h92" class="l"/><path d="M30 60V22l26-8v40z" class="p"/><path d="M90 60V22l-26-8v40z" class="p"/><path d="M60 16v44" class="l"/><circle cx="96" cy="16" r="5" class="a"/><path d="M38 30h12M38 38h12M70 30h12M70 38h8" class="l"/></svg><b>Todavía no guardaste materias.</b><p class="lead" style="margin:6px auto 0">Tocá la estrella de una materia y la vas a tener siempre a mano acá y en el inicio.</p></div>`:`<div class="empty" style="grid-column:1/-1"><svg class="eill" viewBox="0 0 120 80" aria-hidden="true"><path d="M14 66h92" class="l"/><path d="M30 60V22l26-8v40z" class="p"/><path d="M90 60V22l-26-8v40z" class="p"/><path d="M60 16v44" class="l"/><circle cx="96" cy="16" r="5" class="a"/><path d="M38 30h12M38 38h12M70 30h12M70 38h8" class="l"/></svg><b>No encontramos esa materia.</b><p class="lead" style="margin:6px auto 12px">Probá con menos palabras, sacá algún filtro, o buscá por sigla (por ejemplo “ayed”).</p><button class="btn ghost" id="clear2">Limpiar filtros</button></div>`;
    const c2=$("#clear2");if(c2)c2.onclick=clear;
  }
  const clear=()=>{Object.assign(F,{q:"",car:"",plan:"",a:"",cu:"",fav:false});viewApunteca()};
  $("#q").oninput=e=>{F.q=e.target.value;sync()};
  $("#fcar").onchange=e=>{F.car=e.target.value;F.plan="";sync()};
  $("#fplan").onchange=e=>{F.plan=e.target.value;sync()};
  $("#ffav").onclick=()=>{F.fav=!F.fav;sync()};
  $("#clear").onclick=clear;
  $("#list").addEventListener("click",e=>{const b=e.target.closest("[data-fav]");if(!b)return;e.preventDefault();e.stopPropagation();const c=b.dataset.fav;favs.has(c)?favs.delete(c):favs.add(c);store.set("favs",[...favs]);if(F.fav)sync();else{b.setAttribute("aria-pressed",favs.has(c));$("#ffavn").textContent=favs.size}});
  sync();
}
function folderHref(code,tipo){const id=CFG.FOLDERS[code+":"+tipo]||CFG.FOLDERS[code];return id?"https://drive.google.com/drive/folders/"+encodeURIComponent(id):null}
/* Archivos de cada materia, listados en la página (los arma el Apps Script desde las carpetas públicas de Drive). */
const ARCH={};let ARSEL=null;
function loadArch(code){if(ARCH[code])return ARCH[code];if(!CFG.APU_URL||window.__PRERENDER)return Promise.resolve(null);
  ARCH[code]=fetch(CFG.APU_URL+"?action=archivos&m="+encodeURIComponent(code)).then(r=>r.json()).then(j=>j&&j.ok&&j.a?j.a:null).catch(()=>null);
  ARCH[code].then(v=>{if(v===null)setTimeout(()=>{delete ARCH[code]},30000)});return ARCH[code]}
function nArch(a,t){return a&&a[t]?a[t].length:0}
function kindsHTML(code,a){return TIPOS.map(([t,i,d])=>{const h=folderHref(code,t);
  if(a===null||(!CFG.APU_URL&&!window.__PRERENDER))return h?`<a class="kind" href="${h}" target="_blank" rel="noopener"><span class="i">${ic(P[i])}</span><span><b>${t}</b><small>${d}</small></span></a>`:`<div class="kind off"><span class="i">${ic(P[i])}</span><span><b>${t}</b><small>Todavía sin carpeta</small></span></div>`;
  const n=nArch(a,t),sm=a===undefined?d:(n?`<span class="n">${n}</span> ${n===1?"archivo":"archivos"}`:"Todavía vacío");
  return `<button class="kind" type="button" data-t="${esc(t)}" aria-expanded="${ARSEL===t}" aria-controls="flist"><span class="i">${ic(P[i])}</span><span><b>${t}</b><small>${sm}</small></span></button>`}).join("")}
function fKind(f){const m=f[2]||"",n=f[0].toLowerCase();if(m==="application/pdf"||n.endsWith(".pdf"))return["pdf","PDF"];if(m.startsWith("image/"))return["img","IMG"];if(/zip|compressed|rar|7z/.test(m))return["zip","ZIP"];
  if(/document|word|presentation|powerpoint|spreadsheet|excel|text\//.test(m))return["doc",/presentation|powerpoint/.test(m)?"PPT":/sheet|excel/.test(m)?"XLS":"DOC"];return["otro",(n.split(".").pop()||"").slice(0,4).toUpperCase()||"ARCH"]}
function fSize(b){if(!b)return"";return b<1024*1024?Math.max(1,Math.round(b/1024))+" KB":(b/1048576).toFixed(b<10485760?1:0).replace(".",",")+" MB"}
function fDate(d){try{return new Date(d).toLocaleDateString("es-AR",{day:"2-digit",month:"2-digit",year:"numeric"})}catch(e){return""}}
function gurl(f,modo){const id=encodeURIComponent(f[1]),m=f[2]||"";const g=m.match(/google-apps\.(document|spreadsheet|presentation)/);
  if(g){const k={document:"document",spreadsheet:"spreadsheets",presentation:"presentation"}[g[1]];return `https://docs.google.com/${k}/d/${id}/`+(modo==="ver"?"preview":modo==="bajar"?"export?format="+(g[1]==="document"?"pdf":g[1]==="spreadsheet"?"xlsx":"pdf"):"edit")}
  return modo==="ver"?`https://drive.google.com/file/d/${id}/preview`:modo==="bajar"?`https://drive.google.com/uc?export=download&id=${id}`:`https://drive.google.com/file/d/${id}/view`}
function renderFiles(code,t,a,q){const box=$("#flist");if(!box)return;const all=(a&&a[t])||[],h=folderHref(code,t);
  const qq=(q||"").trim().toLowerCase(),list=qq?all.filter(f=>(f[0]+" "+(f[5]||"")).toLowerCase().includes(qq)):all;
  let body="",g=null;
  list.forEach((f,ix)=>{if((f[5]||"")!==g){g=f[5]||"";if(g)body+=`<div class="fgrp">${esc(g)}</div>`}
    const [cl,lb]=fKind(f),meta=[lb,fSize(f[3]),fDate(f[4])].filter(Boolean).join(" · ");
    body+=`<button class="fit" type="button" data-i="${all.indexOf(f)}"><span class="fi ${cl}">${lb}</span><span class="t"><b>${esc(f[0].replace(/\.(pdf|docx?|pptx?|png|jpe?g)$/i,""))}</b><small>${meta}</small></span>${ic(P.next,' width="18" height="18"')}</button>`});
  if(!all.length)body=`<div class="fempty">Todavía nadie compartió ${esc(t.toLowerCase())} de esta materia.<br>Si tenés algo, <a href="#subir/${code}">podés ser la primera persona en subirlo</a>: a quien viene atrás le va a servir un montón.</div>`;
  else if(!list.length)body=`<div class="fempty">Ningún archivo coincide con «${esc(q)}».</div>`;
  const head=`<div class="fhead"><b>${esc(t)} · ${all.length} ${all.length===1?"archivo":"archivos"}</b>${all.length>8?`<input id="fq" type="search" placeholder="Buscar en ${esc(t.toLowerCase())}" value="${esc(q||"")}" aria-label="Buscar archivo">`:""}</div>`;
  const foot=`<div class="ffoot"><span>¿Falta algo? <a href="#subir/${code}">Subí un apunte</a></span>${h?`<a href="${h}" target="_blank" rel="noopener">Ver la carpeta en Drive ↗</a>`:""}</div>`;
  if(q===undefined){box.innerHTML=head+`<div id="fbody">${body}</div>`+foot}else $("#fbody").innerHTML=body;
  const fq=$("#fq");if(fq&&q===undefined)fq.oninput=()=>renderFiles(code,t,a,fq.value);
  $("#fbody").onclick=e=>{const b=e.target.closest(".fit");if(b)verArchivo(all[+b.dataset.i],code)}}
function verArchivo(f,code){gc("archivo/"+code,f[0],1);
  if(matchMedia("(max-width:640px)").matches&&!/pdf|image|google-apps/.test(f[2]||"")){open(gurl(f,"abrir"),"_blank","noopener");return}
  let d=$("#fview");if(!d){d=document.createElement("dialog");d.id="fview";d.className="fview";document.body.appendChild(d);d.addEventListener("close",()=>{d.innerHTML=""});d.addEventListener("click",e=>{if(e.target===d)d.close()})}
  d.innerHTML=`<div class="vh"><b title="${esc(f[0])}">${esc(f[0])}</b><a class="btn ghost" href="${gurl(f,"bajar")}" target="_blank" rel="noopener">${ic(P.upload,' width="16" height="16" style="transform:rotate(180deg)"')}<span> Descargar</span></a><a class="btn ghost" href="${gurl(f,"abrir")}" target="_blank" rel="noopener"><span>Abrir en </span>Drive ↗</a><button class="btn" type="button" aria-label="Cerrar" id="fvx">✕</button></div><iframe src="${gurl(f,"ver")}" title="${esc(f[0])}" allow="autoplay" loading="eager"></iframe>`;
  $("#fvx").onclick=()=>d.close();d.showModal()}
function wireKinds(code){const k=$("#kinds");if(!k||!CFG.APU_URL||window.__PRERENDER)return;
  k.onclick=e=>{const b=e.target.closest("button.kind");if(!b)return;const t=b.dataset.t,box=$("#flist");
    if(ARSEL===t){ARSEL=null;box.hidden=true;k.querySelectorAll("button.kind").forEach(x=>x.setAttribute("aria-expanded","false"));return}
    ARSEL=t;k.querySelectorAll("button.kind").forEach(x=>x.setAttribute("aria-expanded",String(x.dataset.t===t)));box.hidden=false;
    box.innerHTML=`<div class="fhead"><b>${esc(t)}</b></div><div class="fskel"></div><div class="fskel"></div><div class="fskel"></div>`;
    loadArch(code).then(a=>{if(ARSEL!==t||!$("#flist"))return;if(a===null){const h=folderHref(code,t);box.innerHTML=`<div class="fempty">No pudimos cargar la lista ahora.${h?` <a href="${h}" target="_blank" rel="noopener">Abrí la carpeta en Drive ↗</a>`:""}</div>`;return}renderFiles(code,t,a)});
    if(innerWidth<760)setTimeout(()=>box.scrollIntoView({behavior:"smooth",block:"start"}),60)};
  loadArch(code).then(a=>{const kk=$("#kinds");if(!kk||kk.dataset.c!==code)return;kk.innerHTML=kindsHTML(code,a);
    const v=$("#vacio");if(v&&a&&!Object.values(a).some(x=>x&&x.length)){v.innerHTML=vacioHTML(code);wireVacio(code);const sc=$("#sincarp");if(sc)sc.remove()}})}
function vacioHTML(code){const m=MAT[code];return `<section class="vacio"><h2>Todavía no hay apuntes de esta materia 📚</h2><p class="vm">${esc(m.n)} <span>(${m.c})</span></p>
  <p>La Apunteca la hacemos entre todos: cada resumen, parcial resuelto o guía que alguien comparte le ahorra horas a quien viene atrás. Así funciona la solidaridad estudiantil.</p>
  <p>Si ya cursaste esta materia, <b>podés ser quien la abra</b>: apuntes de clase, fotos de parciales, prácticos resueltos o el resumen que armaste para el final. Todo suma, aunque esté a mano.</p>
  <p>Nosotros lo revisamos, lo ordenamos y lo dejamos disponible para todos. Gracias por pensar en quien viene después 💙</p>
  <div class="frow"><a class="btn light" href="#subir/${m.c}">${ic(P.upload,' width="18" height="18"')} Compartir mis apuntes</a><button class="btn ghostl" type="button" id="pedir">${ic(P.share,' width="18" height="18"')} Pedírselos a alguien</button></div></section>`}
function wireVacio(code){const b=$("#pedir");if(!b)return;const m=MAT[code],url=SITE+"/apunteca/"+code+"/",txt="¿Cursaste "+m.n+"? En la Apunteca de FAMAF todavía no hay apuntes de esa materia. Si tenés algo, compartilo acá y le das una mano a quien viene atrás: "+url;
  b.onclick=async()=>{gc("pedir/"+code,"Pedir apuntes "+code,1);if(navigator.share){try{await navigator.share({title:m.n+" · Apunteca FAMAF",text:txt,url})}catch(_){}}else open("https://wa.me/?text="+encodeURIComponent(txt),"_blank","noopener")}}
function viewMateria(code){
  const m=MAT[code];
  if(!m){view.innerHTML=`<div class="empty"><svg class="eill" viewBox="0 0 120 80" aria-hidden="true"><path d="M14 66h92" class="l"/><path d="M30 60V22l26-8v40z" class="p"/><path d="M90 60V22l-26-8v40z" class="p"/><path d="M60 16v44" class="l"/><circle cx="96" cy="16" r="5" class="a"/><path d="M38 30h12M38 38h12M70 30h12M70 38h8" class="l"/></svg><b>Esa materia no existe.</b><p><a href="#apunteca">Volver al buscador</a></p></div>`;return}
  const byCar={};m.uso.forEach(u=>(byCar[u.car]=byCar[u.car]||[]).push(u));
  const uses=Object.entries(byCar).map(([cid,us])=>us.map(u=>{const p=planOf(cid,u.plan);return `<li><a href="#planes/${cid}/${u.plan}"><b>${esc(CAR[cid].nombre)}</b></a><span class="tag">${esc(p.nombre)}</span><span class="tag">${u.q==="OPT"?"Optativa":esc(aYear(u.a))+(u.q==="N"?"":" · "+u.q)}</span>${p.sincorr?`<small class="crl">Correlativas de este plan: todavía no aprobadas</small>`:crHTML(p.cr&&p.cr[code])}${corrVis(p,code)}</li>`}).join("")).join("");
  const eq=m.eq.map(c=>`<a class="tag" href="#apunteca/${c}">${esc(MAT[c].n)}</a>`).join(" ");
  const f=favs.has(code);
  view.innerHTML=`${back("#apunteca","Apuntes")}
  <span class="code">${m.c}</span><h1>${esc(m.n)}</h1>
  <div class="frow" style="margin:8px 0 16px"><a class="btn" href="#subir/${m.c}">${ic(P.upload,' width="18" height="18"')} Subir un apunte</a><button class="btn ghost" id="favb" aria-pressed="${f}"><svg viewBox="0 0 24 24" width="18" height="18" fill="${f?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>${f?"Guardada":"Guardar"}</button><button class="btn ghost" id="shareb" type="button">${ic(P.share,' width="18" height="18"')} Compartir</button></div>
  ${RES&&m.c==="FAM-001"?`<a class="feat big resfeat" href="/imprimir/?p=${RES.id}"><span class="ico">${ic(P.print)}</span><div><span class="kick">Apunte impreso · Ingreso 2027</span><b>Reservá el apunte del Curso de Nivelación</b><small>Anillado y con tapas, ${pesos(RES.precio)}${RES.al_costo?" al costo":""}. Lo imprimimos en la Librería ABM.</small></div><span class="btn">Reservar</span></a>`:""}
  <div id="vacio"></div><div class="panel"><h2>Material</h2><div class="kinds" id="kinds" data-c="${m.c}">${kindsHTML(m.c)}</div><div class="flist" id="flist" hidden></div>
  ${!FOLD_OK||CFG.FOLDERS[m.c]||Object.keys(CFG.FOLDERS).some(k=>k.startsWith(m.c))?"":`<p class="hint" id="sincarp">Esta materia todavía no tiene carpeta. Si tenés algo, <a href="#subir/${m.c}">subilo</a> y lo ordenamos.</p>`}</div>
  <div class="panel"><h2>Dónde se cursa</h2><ul class="uses">${uses}</ul>${eq?`<p class="hint" style="margin-top:12px">Equivale en otro plan a: ${eq}</p>`:""}</div>`;
  ARSEL=null;wireKinds(code);
  $("#favb").onclick=e=>{favs.has(code)?favs.delete(code):favs.add(code);store.set("favs",[...favs]);viewMateria(code)};
  $("#shareb").onclick=async()=>{const url=SITE+"/apunteca/"+code+"/",title=m.n+" · Apunteca FAMAF";gc("compartir/"+code,"Compartir "+code,1);
    if(navigator.share){try{await navigator.share({title,text:"Apuntes de "+m.n+" en la Apunteca de FAMAF",url})}catch(_){}}
    else open("https://wa.me/?text="+encodeURIComponent("Apuntes de "+m.n+" en la Apunteca de FAMAF: "+url),"_blank","noopener")};
}
let FOLD_OK=false;
let PSEL={car:"lcc",plan:""};
function viewPlanes(cid,pid){
  if(cid&&CAR[cid]){PSEL.car=cid;PSEL.plan=pid||""}
  const c=CAR[PSEL.car];
  if(!c.planes.some(p=>p.id===PSEL.plan))PSEL.plan=c.planes[0].id;
  const p=planOf(c.id,PSEL.plan);
  const [elabel,ecls]=ESTADO[p.estado];
  view.innerHTML=`${back("#inicio","Inicio")}<h1>Planes de estudio</h1><p class="lead">Las materias de cada carrera por año y cuatrimestre. Tocá una para ir a sus apuntes.</p>
  <div class="frow" style="margin-bottom:14px"><select id="pcar" class="grow" aria-label="Carrera">${carOptions(c.id)}</select>${c.planes.length>1?`<select id="pplan" aria-label="Plan">${c.planes.map(x=>`<option value="${x.id}"${x.id===p.id?" selected":""}>${esc(x.nombre)}</option>`).join("")}</select>`:""}</div>
  <div class="frow" style="margin-bottom:10px"><span class="tag ${ecls}">${elabel}</span><b>${esc(c.nombre)} · ${esc(p.nombre)}</b></div>
  ${p.nota?`<div class="note${p.pendiente?" warn":""}">${esc(p.nota)}</div>`:""}
  ${p.cr&&!p.pendiente?`<div class="frow" style="margin-bottom:10px"><button class="chip" id="crt" aria-pressed="${store.get("crShow",true)}">Mostrar correlativas</button></div>`:""}
  ${p.pendiente?"":`<div class="years${p.cr&&!store.get("crShow",true)?" nocr":""}" id="yrs"></div>`}
  <p class="hint" style="margin-top:14px">Fuente: <a href="${p.fuente}" target="_blank" rel="noopener">página oficial de la carrera</a>${p.corr?` · <a href="${p.corr}" target="_blank" rel="noopener">correlatividades (PDF oficial)</a>`:""}.${p.sincorr?" Las correlatividades de este plan todavía no están aprobadas: consultá en Despacho de Alumnos de FAMAF.":p.cr?" Correlativas transcriptas de la tabla oficial de FAMAF: <b>cursar</b> pide la materia regularizada o aprobada, <b>rendir</b> pide tenerla aprobada. Ante cualquier duda, vale el PDF oficial.":" Las correlatividades las publica FAMAF en PDF aparte: consultá siempre la versión vigente."}</p>`;
  const crt=$("#crt");if(crt)crt.onclick=()=>{const v=crt.getAttribute("aria-pressed")!=="true";crt.setAttribute("aria-pressed",v);store.set("crShow",v);$("#yrs").classList.toggle("nocr",!v)};
  $("#pcar").onchange=e=>navigate("/planes/"+e.target.value+"/");
  const ps=$("#pplan");if(ps)ps.onchange=e=>navigate("/planes/"+PSEL.car+"/"+e.target.value+"/");
  if(p.pendiente)return;
  const by={};p.cursos.forEach(([a,q,code,b])=>{((by[a]=by[a]||{})[q]=by[a][q]||[]).push({code,b})});
  const order=["N","1C","2C","A","OPT"];
  $("#yrs").innerHTML=Object.keys(by).map(Number).sort((x,y)=>x-y).map(a=>`<section class="year"><h3>${aYear(a)}</h3>${order.filter(q=>by[a][q]).map(q=>`${a===0?"":`<div class="cuat">${CUATL[q]}</div>`}${by[a][q].map(({code,b})=>code?`<a class="sub" href="#apunteca/${code}">${esc(MAT[code].n)}${crHTML(p.cr&&p.cr[code])}</a>`:`<span class="sub block">${esc(b)} <small>(a elección)</small>${crHTML(p.cr&&p.cr[b])}</span>`).join("")}`).join("")}</section>`).join("");
}
let sending=false;
const SUMA_PART=["Acompañar a ingresantes","Apuntes y material","Comunicación y redes","Diseño y fotografía","Eventos y cultura","Extensión y voluntariado","Becas y bienestar estudiantil","Política universitaria y consejo"];
const SUMA_ANIO=["Ingresante 2027","1.er año","2.º año","3.er año","4.º año","5.º año o más","Ya egresé"];
const SUMA_TIEMPO=["Un rato por semana","Algunas horas por semana","Solo en eventos puntuales"];
function viewSumate(){
  view.innerHTML=`${back("#inicio","Inicio")}<h1>Sumate a la agrupación</h1><p class="lead">La agrupación la hacemos entre todos. Contanos quién sos y en qué te gustaría participar.</p>
  ${CFG.APU_URL?"":`<div class="note warn">El envío todavía no está activado en esta versión.</div>`}
  <form class="panel" id="sform" novalidate>
    <div class="f"><label for="unom">Nombre y apellido</label><input id="unom" type="text" autocomplete="name" maxlength="100" required></div>
    <div class="f"><label for="uwa">WhatsApp</label><input id="uwa" type="tel" autocomplete="tel" inputmode="tel" placeholder="351 555 0123" maxlength="30" required></div>
    <div class="f"><label for="umail">Mail</label><input id="umail" type="email" autocomplete="email" maxlength="120" required></div>
    <div class="f"><label for="uanio">¿En qué año estás?</label><select id="uanio" required><option value="">Elegí…</option>${SUMA_ANIO.map(a=>`<option>${a}</option>`).join("")}</select></div>
    <div class="f"><label for="ucar">Carrera</label><select id="ucar" required><option value="">Elegí tu carrera…</option>${carOptions("")}<option value="otra">Todavía no sé / otra</option></select></div>
    <div class="f"><label id="upl">¿En qué te gustaría participar? <span class="hint" style="display:inline">(podés elegir varias)</span></label><div class="chips" role="group" aria-labelledby="upl">${SUMA_PART.map((t,i)=>`<label class="chip"><input type="checkbox" name="upart" value="${esc(t)}"> ${esc(t)}</label>`).join("")}</div></div>
    <div class="f"><label id="utl">¿Cuánto tiempo podés darle?</label><div class="chips" role="radiogroup" aria-labelledby="utl">${SUMA_TIEMPO.map(t=>`<label class="chip"><input type="radio" name="utiempo" value="${esc(t)}"> ${esc(t)}</label>`).join("")}</div></div>
    <div class="f"><label for="umsg">¿Algo más que quieras contarnos?</label><textarea id="umsg" maxlength="600" placeholder="Ideas, experiencia, lo que se te ocurra"></textarea></div>
    <input class="hp" id="uhp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <p class="hint" style="margin:0 0 14px">Usamos tus datos solo para que la agrupación te contacte. No se publican.</p>
    <button class="btn" id="ubtn" type="submit" ${CFG.APU_URL?"":"disabled"}>Quiero sumarme</button>
    <div id="umsgbox" role="status"></div>
  </form>`;
  $("#sform").onsubmit=async e=>{
    e.preventDefault();if(sending)return;
    const box=$("#umsgbox"),say=(t,c)=>{box.className="msg "+c;box.textContent=t};
    const v=id=>$("#"+id).value.trim(),part=[...document.querySelectorAll('input[name=upart]:checked')].map(x=>x.value),ti=document.querySelector('input[name=utiempo]:checked');
    const wa=v("uwa");
    if(v("unom").length<2)return say("Falta tu nombre y apellido.","err");
    if(wa.replace(/\D/g,"").length<8)return say("Revisá el WhatsApp.","err");
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("umail")))return say("Revisá el mail.","err");
    if(!v("uanio")||!v("ucar"))return say("Elegí tu año y tu carrera.","err");
    if(!part.length)return say("Elegí al menos una opción para participar.","err");
    if($("#uhp").value)return;
    sending=true;$("#ubtn").disabled=true;say("Enviando…","ok");
    try{
      const car=$("#ucar").value;
      const payload={accion:"sumate",nombre:v("unom"),whatsapp:wa,mail:v("umail"),anio:v("uanio"),carrera:car==="otra"?"Todavía no sé / otra":CAR[car].nombre,participar:part,tiempo:ti?ti.value:"",mensaje:v("umsg")};
      const r=await fetch(CFG.APU_URL,{method:"POST",body:JSON.stringify(payload)});
      const j=await r.json();
      if(!j.ok)throw new Error(j.error||"Error");
      gc("sumate-enviado","Sumate enviado",1);$("#sform").reset();say("¡Gracias por sumarte! Recibimos tus datos y te escribimos pronto por WhatsApp.","ok");
    }catch(err){say("No pudimos enviarlo. Probá de nuevo en un rato o escribinos por Instagram (@abm_famaf).","err")}
    sending=false;$("#ubtn").disabled=!CFG.APU_URL;
  };
}
function viewSubir(code){
  const m=code&&MAT[code]?MAT[code]:null;
  const yr=new Date().getFullYear();
  const car=m?Object.keys(m.uso.reduce((o,u)=>(o[u.car]=1,o),{}))[0]:"";
  view.innerHTML=`${m?back("#apunteca/"+m.c,m.n):back("#inicio","Inicio")}<h1>Subí un apunte</h1><p class="lead">Un moderador de ABM lo revisa antes de publicarlo. Te avisamos por mail cuando esté.</p>
  ${CFG.APU_URL?"":`<div class="note warn">El envío todavía no está activado en esta versión. Podés probar el formulario, pero hay que cargar la dirección del Apps Script en <code>CFG.APU_URL</code> para que los archivos lleguen.</div>`}
  <form class="panel" id="form" novalidate>
    <div class="f"><label for="scar">Carrera</label><select id="scar" required><option value="">Elegí tu carrera…</option>${carOptions(car)}</select></div>
    <div class="f"><label for="smat">Materia</label><select id="smat" required></select></div>
    <div class="f"><label for="syear">Año en que la cursaste o rendiste</label><select id="syear">${Array.from({length:9},(_,i)=>yr-i).map(y=>`<option>${y}</option>`).join("")}</select></div>
    <div class="f"><label for="stipo">Tipo de material</label><select id="stipo">${TIPOS.map(t=>`<option>${t[0]}</option>`).join("")}</select></div>
    <div class="f"><label for="sfiles">Archivos (hasta 5, 10 MB cada uno)</label><input id="sfiles" type="file" multiple accept=".pdf,.png,.jpg,.jpeg,.docx,.pptx,.txt,.zip"><div class="hint">PDF, fotos, Word, PowerPoint, texto o ZIP.</div></div>
    <div class="f"><label for="smail">Tu mail</label><input id="smail" type="email" autocomplete="email" placeholder="para avisarte cuando se publique" required><div class="hint">Lo usamos solo para avisarte. No se publica.</div></div>
    <div class="f"><label style="font-weight:500;display:flex;gap:10px;align-items:flex-start"><input type="checkbox" id="sok" required style="margin-top:4px"> <span>Es material propio o de libre circulación, y no incluye datos personales de nadie.</span></label></div>
    <input class="hp" id="shp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn" id="sbtn" type="submit" ${CFG.APU_URL?"":"disabled"}>Enviar para revisión</button>
    <div id="smsg" role="status"></div>
  </form>`;
  const fillMat=()=>{
    const cid=$("#scar").value;
    const list=DATA.materias.filter(x=>!cid||x.uso.some(u=>u.car===cid)).sort((a,b)=>a.n.localeCompare(b.n,"es"));
    $("#smat").innerHTML=`<option value="">Elegí la materia…</option>`+list.map(x=>`<option value="${x.c}"${m&&m.c===x.c?" selected":""}>${esc(x.n)} (${x.c})</option>`).join("");
  };
  $("#scar").onchange=()=>{fillMat()};fillMat();
  $("#form").onsubmit=async e=>{
    e.preventDefault();if(sending)return;
    const msg=$("#smsg"),say=(t,c)=>{msg.className="msg "+c;msg.textContent=t};
    const files=[...$("#sfiles").files],mail=$("#smail").value.trim(),mc=$("#smat").value;
    if(!$("#scar").value||!mc)return say("Elegí carrera y materia.","err");
    if(!files.length)return say("Adjuntá al menos un archivo.","err");
    if(files.length>5)return say("Máximo 5 archivos por envío.","err");
    if(files.some(f=>f.size>10*1024*1024))return say("Un archivo pasa los 10 MB.","err");
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail))return say("Revisá el mail.","err");
    if(!$("#sok").checked)return say("Tenés que confirmar que el material es tuyo o de libre circulación.","err");
    if($("#shp").value)return;
    sending=true;$("#sbtn").disabled=true;say("Subiendo…","ok");
    try{
      const toB64=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(",")[1]);r.onerror=rej;r.readAsDataURL(f)});
      const payload={carrera:CAR[$("#scar").value].nombre,codigo:mc,materia:MAT[mc].n,anio:$("#syear").value,tipo:$("#stipo").value,mail,
        archivos:await Promise.all(files.map(async f=>({nombre:f.name,mime:f.type||"application/octet-stream",data:await toB64(f)})))};
      const r=await fetch(CFG.APU_URL,{method:"POST",body:JSON.stringify(payload)});
      const j=await r.json();
      if(!j.ok)throw new Error(j.error||"Error");
      gc("apunte-subido/"+mc,"Apunte subido · "+mc,1);$("#form").reset();fillMat();say("¡Listo! Lo recibimos y lo revisamos pronto. Gracias por sumar.","ok");
    }catch(err){say("No pudimos enviarlo. Probá de nuevo en un rato o escribinos por Instagram.","err")}
    sending=false;$("#sbtn").disabled=!CFG.APU_URL;
  };
}
/* ---- fotocopias: cotizador con la ecuación de Schulz (precios en /data/fotocopias.json) ---- */
const FOTO={
 "actualizado": "2026-12-15",
 "nota": "Precios de insumos de la hoja CALCULO COSTOS 2°SEMESTRE de la planilla de librería. Si cambia un precio, se cambia acá y la web y el Apps Script lo toman solos.",
 "insumos": {
  "copia_bn": 18,
  "hoja_a4": 13.8,
  "tapa": 170
 },
 "espirales": [
  [
   50,
   "9 mm",
   74
  ],
  [
   100,
   "17 mm",
   164
  ],
  [
   160,
   "25 mm",
   290
  ],
  [
   250,
   "29 mm",
   350
  ],
  [
   400,
   "45 mm",
   877.78
  ],
  [
   500,
   "50 mm",
   900
  ]
 ],
 "tramos": [
  [
   150,
   490,
   1.7
  ],
  [
   250,
   734.27,
   1.7
  ],
  [
   500,
   979,
   1.6
  ],
  [
   null,
   1469,
   1.5
  ]
 ],
 "redondeo": 100,
 "max_hojas_tomo": 500,
 "predefinidos": [
  {
   "id": "ingreso-2027",
   "nombre": "Apunte del Ingreso 2027",
   "detalle": "Curso de Nivelación de FAMAF, anillado y con tapas",
   "precio": 6300,
   "al_costo": true
  }
 ],
 "pago": {
  "alias": "libreria.abm",
  "titular": "German Alberto Schulz"
 },
 "retiro": "A coordinar: te escribimos por mail cuando esté listo.",
 "propio_desde": "2027-03-01"
};
const pesos=n=>"$"+Math.round(n).toLocaleString("es-AR");
/* portada: la primera página va sola, en tamaño completo (y en doble faz, con el dorso en blanco) */
function cotizar(p,faz,k,anillar,portada){
  const I=FOTO.insumos,port=!!portada&&p>1,resto=port?Math.ceil((p-1)/k):Math.ceil(p/k),c=resto+(port?1:0);
  const h=port?1+(faz===2?Math.ceil(resto/2):resto):(faz===2?Math.ceil(c/2):c);
  let costo=c*I.copia_bn+h*I.hoja_a4,tomos=1,esp=[];
  if(anillar){tomos=Math.ceil(h/FOTO.max_hojas_tomo);const b=Math.floor(h/tomos),r=h%tomos;
    for(let i=0;i<tomos;i++){const ht=b+(i<r?1:0),e=FOTO.espirales.find(x=>ht<=x[0]);costo+=e[2]+2*I.tapa;esp.push(e[1])}}
  const t=FOTO.tramos.find(x=>x[0]==null||h<=x[0]);costo+=t[1];
  return {carillas:c,hojas:h,tomos,espirales:esp,costo,precio:Math.round(costo*t[2]/FOTO.redondeo)*FOTO.redondeo};
}
const RES=FOTO.predefinidos.find(x=>x.id==="ingreso-2027");
const PDFJS_URL="https://cdn.jsdelivr.net/npm/pdfjs-dist@4.4.168/build/";
const PDFLIB_URL="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
let PDFJS=null,PDFLIBP=null;
async function pdfjs(){if(!PDFJS){PDFJS=await import(PDFJS_URL+"pdf.min.mjs");PDFJS.GlobalWorkerOptions.workerSrc=PDFJS_URL+"pdf.worker.min.mjs"}return PDFJS}
function pdflib(){if(!PDFLIBP)PDFLIBP=new Promise((res,rej)=>{if(window.PDFLib)return res(window.PDFLib);const s=document.createElement("script");s.src=PDFLIB_URL;s.onload=()=>res(window.PDFLib);s.onerror=rej;document.head.appendChild(s)});return PDFLIBP}
async function contarPaginas(buf){try{const J=await pdfjs();const doc=await J.getDocument({data:buf.slice(0)}).promise;const n=doc.numPages;doc.destroy();return n}catch(e){return 0}}
/* arma el PDF "como se imprime": k páginas por carilla en A4, portada aparte si se pide. lim = cuántas carillas armar (vista previa) */
async function imponer(buf,k,faz,portada,lim){
  const L=await pdflib(),src=await L.PDFDocument.load(buf,{ignoreEncryption:true}),out=await L.PDFDocument.create();
  const n=src.getPageCount(),A4=[595.28,841.89],M=12;
  const sheet=(kk)=>kk===2?[A4[1],A4[0]]:A4;
  const cells=(kk,W,H)=>kk===1?[[M,M,W-2*M,H-2*M]]:kk===2?[[M,M,W/2-1.5*M,H-2*M].map((v,i)=>v),[W/2+M/2,M,W/2-1.5*M,H-2*M]]
    :[[M,H/2+M/2,W/2-1.5*M,H/2-1.5*M],[W/2+M/2,H/2+M/2,W/2-1.5*M,H/2-1.5*M],[M,M,W/2-1.5*M,H/2-1.5*M],[W/2+M/2,M,W/2-1.5*M,H/2-1.5*M]];
  const put=(pg,emb,[x,y,w,h])=>{const s=Math.min(w/emb.width,h/emb.height),dw=emb.width*s,dh=emb.height*s;pg.drawPage(emb,{x:x+(w-dw)/2,y:y+(h-dh)/2,width:dw,height:dh})};
  let i=0,hechas=0;const port=portada&&n>1;
  const need=lim?Math.min(n,(port?1:0)+lim*k):n,emb=await out.embedPages(src.getPages().slice(0,need));
  if(port){const pg=out.addPage(A4);put(pg,emb[0],cells(1,...A4)[0]);i=1;hechas++;if(faz===2)out.addPage(A4)}
  while(i<need&&(!lim||hechas<lim)){const [W,H]=sheet(k),pg=out.addPage([W,H]);for(const c of cells(k,W,H)){if(i>=need)break;put(pg,emb[i++],c)}hechas++}
  return {bytes:await out.save(),total:n};
}
async function renderPaginas(bytes,max,box){
  const J=await pdfjs(),doc=await J.getDocument({data:bytes.slice(0)}).promise,n=Math.min(doc.numPages,max);
  for(let i=1;i<=n;i++){const pg=await doc.getPage(i),vp=pg.getViewport({scale:1}),sc=260/Math.max(vp.width,vp.height),v2=pg.getViewport({scale:sc*(window.devicePixelRatio||1)});
    const cv=document.createElement("canvas");cv.width=v2.width;cv.height=v2.height;cv.style.width=Math.round(vp.width*sc)+"px";cv.style.height=Math.round(vp.height*sc)+"px";
    await pg.render({canvasContext:cv.getContext("2d"),viewport:v2}).promise;const f=document.createElement("figure");f.className="pin";f.style.animationDelay=(i-1)*70+"ms";f.appendChild(cv);box.appendChild(f)}
  doc.destroy();return n;
}
let FBUF=null,FNAME="";
/* hasta FOTO.propio_desde solo se encargan los apuntes predefinidos; los archivos propios se pueden cotizar */
const diaMes=f=>{const [y,m,d]=f.split("-").map(Number);return d+" de "+["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][m-1]};
const soloCotiza=()=>!!FOTO.propio_desde&&Date.now()<Date.parse(FOTO.propio_desde+"T00:00:00-03:00");
function viewImprimir(){
  const pre=FOTO.predefinidos,SC=soloCotiza(),desde=SC?diaMes(FOTO.propio_desde):"";
  view.innerHTML=`${back("#inicio","Inicio")}<h1>Fotocopias</h1><p class="lead">Cotizá tu apunte, mandanos el archivo y lo imprimimos en la Librería ABM.</p>
  <div class="frow" style="margin:-8px 0 18px"><a class="btn ghost sm" href="#pedido">${ic(P.search,' width="16" height="16"')} Seguí tu pedido</a><a class="btn ghost sm wa" href="${wa("Hola ABM, tengo una consulta sobre la Librería ABM:")}" target="_blank" rel="noopener">${ic(P.wa,' width="16" height="16"')} Consultanos por WhatsApp</a></div>
  ${SC?`<div class="aviso"><b>Hasta el ${desde} solo tomamos pedidos del ${esc(pre.map(x=>x.nombre).join(" y del "))}.</b> La impresión por encargo de tus propios apuntes arranca el ${desde}. Mientras tanto, podés cotizar tu archivo para ver los precios estudiantiles de verdad.</div>`:""}
  ${CFG.APU_URL?"":`<div class="note warn">El envío todavía no está activado en esta versión.</div>`}
  <form id="pform" novalidate>
  <fieldset class="panel opts"><legend class="sec">¿Qué querés imprimir?</legend>
    ${pre.map((x,i)=>`<label class="opt"><input type="radio" name="prod" value="${esc(x.id)}" ${SC&&i===0?"checked":""}><span class="ob"><b>${esc(x.nombre)}</b><small>${esc(x.detalle)}</small><span class="op">${pesos(x.precio)}${x.al_costo?` <em>al costo</em>`:""}</span></span></label>`).join("")}
    <label class="opt"><input type="radio" name="prod" value="propio" ${SC&&pre.length?"":"checked"}><span class="ob"><b>Tu propio archivo</b><small>${SC?`Cotizalo ahora · pedidos desde el ${desde}`:"Subí un PDF y elegí cómo lo imprimimos"}</small><span class="op" id="opp">Cotizá abajo</span></span></label>
  </fieldset>
  <div class="panel" id="ppre" hidden><h2 class="sec" style="margin:0 0 12px">Así viene</h2><div class="pview"><figure class="cov"><img src="/img/caratula-ingreso-2027.webp" alt="Tapa del Apunte del Ingreso 2027" width="420" height="594" decoding="async"></figure></div></div>
  <div class="panel" id="ppropio">
    <div class="f"><label for="pfile">Archivo PDF (hasta 20 MB)</label><input id="pfile" type="file" accept="application/pdf,.pdf"><div class="hint" id="pfh">Contamos las páginas solos y te mostramos cómo queda. Si pesa más de 20 MB, pegá abajo un link de Drive.</div></div>
    <div class="f"><label for="plink">O un link de Google Drive</label><input id="plink" type="url" inputmode="url" placeholder="https://drive.google.com/…" maxlength="300"><div class="hint" id="plh">Compartilo como "Cualquier persona con el enlace" (no solo UNC). Sirve para PDF, Documentos y Presentaciones de Google.</div></div>
    <div class="f"><label for="ppag">Páginas del archivo</label><input id="ppag" type="number" min="1" max="5000" step="1" inputmode="numeric" required style="max-width:160px"></div>
    <div class="f"><label id="pfl">Impresión <span class="hint" style="display:inline;font-weight:500">· en blanco y negro</span></label><div class="chips" role="radiogroup" aria-labelledby="pfl">
      <label class="chip"><input type="radio" name="pfaz" value="2" checked> Doble faz</label><label class="chip"><input type="radio" name="pfaz" value="1"> Simple faz</label></div></div>
    <div class="f"><label id="pkl">Páginas por carilla</label><div class="chips" role="radiogroup" aria-labelledby="pkl">
      <label class="chip"><input type="radio" name="pk" value="1" checked> 1 (normal)</label><label class="chip"><input type="radio" name="pk" value="2"> 2 por carilla</label><label class="chip"><input type="radio" name="pk" value="4"> 4 por carilla</label></div><div class="hint">Con 2 o 4 por carilla el texto sale más chico y el apunte, más barato.</div></div>
    <div class="f" id="pportf"><label style="font-weight:500;display:flex;gap:10px;align-items:flex-start"><input type="checkbox" id="pport" style="margin-top:4px"> <span><b>Portada aparte</b>: la primera página va sola y en tamaño completo<span id="pporth"></span>.</span></label></div>
    <div class="f"><label id="pal">Terminación</label><div class="chips" role="radiogroup" aria-labelledby="pal">
      <label class="chip"><input type="radio" name="panil" value="1" checked> Anillado con tapas</label><label class="chip"><input type="radio" name="panil" value="0"> Hojas sueltas</label></div></div>
    <div id="pprev" hidden><div class="sec" style="margin:4px 0 10px">Vista previa en blanco y negro <span class="hint" style="display:inline;letter-spacing:0;text-transform:none" id="pprevh"></span></div><div class="pview" id="pprevbox"></div></div>
  </div>
  <div class="panel">
    <div class="f"><label for="pcant">Ejemplares</label><input id="pcant" type="number" min="1" max="50" value="1" inputmode="numeric" style="max-width:120px"></div>
    <div class="quote" id="pquote" aria-live="polite"></div>
  </div>
  <div class="panel aviso" id="pespera" hidden>Los pedidos de impresión de archivos propios arrancan el ${desde}. El precio que ves es el real de hoy, con los valores de la Librería ABM. Si querés, ya podés <a href="#" id="pirpre">encargar el ${esc((pre[0]||{}).nombre||"")}</a>.</div>
  <div class="panel" id="pdatos">
    <div class="f"><label for="pnom">Nombre y apellido</label><input id="pnom" type="text" autocomplete="name" maxlength="100" required></div>
    <div class="f"><label for="pmail">Mail</label><input id="pmail" type="email" autocomplete="email" maxlength="120" required><div class="hint">Te mandamos el detalle y te avisamos cuando esté listo. Si no te llega, revisá Spam o Promociones.</div></div>
    <div class="f"><label for="pwa">WhatsApp</label><input id="pwa" type="tel" required autocomplete="tel" inputmode="tel" maxlength="30" placeholder="351 555 0123"></div>
    <div class="f"><label id="ppl">¿Cómo pagás?</label><div class="chips" role="radiogroup" aria-labelledby="ppl">
      <label class="chip"><input type="radio" name="ppago" value="Transferencia" checked> Transferencia</label><label class="chip"><input type="radio" name="ppago" value="Efectivo"> Efectivo</label></div></div>
    <div id="ptrans"><div class="note pay">Transferí el total al alias <b class="mono">${esc(FOTO.pago.alias)}</b> (titular: ${esc(FOTO.pago.titular)}) y adjuntá el comprobante.</div>
      <div class="f"><label for="pcomp">Comprobante de la transferencia</label><input id="pcomp" type="file" accept="application/pdf,image/png,image/jpeg" required><div class="hint">Captura o PDF, hasta 5 MB. Con el comprobante el pedido entra directo a producción.</div></div></div>
    <div id="pefec" hidden><div class="note pay">Te mandamos el presupuesto y te escribimos para coordinar el pago en efectivo. Lo imprimimos cuando esté pagado.</div></div>
    <p class="hint" style="margin:4px 0 14px">Retiro: ${esc(FOTO.retiro)}</p>
    <input class="hp" id="php" tabindex="-1" autocomplete="off" aria-hidden="true">
    <button class="btn" id="pbtn" type="submit" ${CFG.APU_URL?"":"disabled"}>Hacer el pedido</button>
    <div id="pmsg" role="status"></div>
  </div>
  </form>
  <section class="panel faq"><h2 class="sec" style="margin:0 0 10px">Preguntas frecuentes</h2>
    <details><summary>¿Cómo pago?</summary><p>Por transferencia al alias <b class="mono">${esc(FOTO.pago.alias)}</b> (titular: ${esc(FOTO.pago.titular)}) adjuntando el comprobante, o en efectivo: en ese caso te escribimos para coordinar y lo imprimimos cuando esté pagado.</p></details>
    <details><summary>¿Dónde y cuándo lo retiro?</summary><p>${esc(FOTO.retiro)}</p></details>
    ${SC?`<details><summary>¿Desde cuándo puedo encargar mis apuntes?</summary><p>Desde el ${desde}. Hasta entonces solo tomamos pedidos del ${esc(pre.map(x=>x.nombre).join(" y del "))}, pero ya podés cotizar tus archivos: el precio que ves es el real de hoy.</p></details>`:""}
    <details><summary>¿Imprimen a color?</summary><p>No: todo se imprime en blanco y negro. El Apunte del Ingreso trae su tapa propia.</p></details>
    <details><summary>¿Qué archivos aceptan?</summary><p>PDF de hasta 20 MB, o un link de Google Drive compartido como "Cualquier persona con el enlace".</p></details>
    <details><summary>¿Puedo pedir varias copias?</summary><p>Sí, hasta 50 ejemplares por pedido. El precio por ejemplar es el mismo.</p></details>
    <details><summary>¿Cómo sé en qué está mi pedido?</summary><p>Entrá a <a href="#pedido">Seguí tu pedido</a> con el número y tu mail. Cuando esté listo te avisamos por mail o por WhatsApp.</p></details>
    <details><summary>No me llegó el mail</summary><p>Revisá Spam o Promociones. Si no está, guardá el número de pedido y <a href="${wa("Hola ABM, hice un pedido de fotocopias y no me llegó el mail. Mi número de pedido es: ")}" target="_blank" rel="noopener">escribinos por WhatsApp</a>.</p></details>
  </section>`;
  FBUF=null;FNAME="";
  const R=n=>document.querySelector(`input[name=${n}]:checked`),prod=()=>R("prod").value,propio=()=>prod()==="propio";
  const opts=()=>({faz:+R("pfaz").value,k:+R("pk").value,port:$("#pport").checked&&(+R("pk").value>1||R("pfaz").value==="2")});
  const calc=()=>{
    const n=Math.max(1,Math.min(50,parseInt($("#pcant").value)||1));
    if(!propio()){const x=pre.find(y=>y.id===prod());return {unit:x.precio,n,txt:`${esc(x.nombre)}${x.al_costo?" · al costo":""}`}}
    const p=parseInt($("#ppag").value)||0;if(p<1)return null;const o=opts();
    const q=cotizar(p,o.faz,o.k,R("panil").value==="1",o.port);
    const det=["blanco y negro",`${p} páginas`,`${q.carillas} carillas`,`${q.hojas} hojas`,o.faz===2?"doble faz":"simple faz"];
    if(o.k>1)det.push(o.k+" por carilla");if(o.port&&p>1)det.push("portada aparte");
    det.push(q.espirales.length?(q.tomos>1?`${q.tomos} tomos anillados`:"anillado "+q.espirales[0]):"hojas sueltas");
    return {unit:q.precio,n,q,txt:det.join(" · ")};
  };
  let pv=0;
  const preview=async()=>{
    const box=$("#pprevbox"),wrap=$("#pprev");if(!FBUF||!propio()){wrap.hidden=true;return}
    const id=++pv,o=opts();wrap.hidden=false;$("#pprevh").textContent="· armando…";
    try{
      const {bytes,total}=await imponer(FBUF,o.k,o.faz,o.port,4);if(id!==pv)return;
      const tmp=document.createElement("div"),n=await renderPaginas(bytes,5,tmp);if(id!==pv)return;box.replaceChildren(...tmp.children);
      const port=o.port&&total>1,off=port&&o.faz===2?1:0;
      [...box.children].forEach((f,i)=>{const c=document.createElement("figcaption");
        c.textContent=port&&i===0?"Portada":off&&i===1?"Dorso de la portada (en blanco)":`Carilla ${i+1-off}`+(o.faz===2?((i-(port?2:0))%2?" · dorso":" · frente"):"");f.appendChild(c)});
      $("#pprevh").textContent=`· así arrancan tus ${total} páginas`;
    }catch(e){if(id===pv){box.innerHTML="";$("#pprevh").textContent="· no pudimos armar la vista previa de este PDF, pero el pedido se puede hacer igual."}}
  };
  const paint=()=>{
    $("#ppropio").hidden=!propio();$("#ppre").hidden=propio()||prod()!=="ingreso-2027";
    if(SC){const b=propio();$("#pdatos").hidden=b;$("#pespera").hidden=!b}
    const o=opts();$("#pportf").hidden=!(o.k>1||o.faz===2);$("#pporth").textContent=R("pfaz").value==="2"?", con el dorso en blanco":"";
    const r=calc(),box=$("#pquote");
    if(!r){box.dataset.key="";box.innerHTML=`<p class="hint" style="margin:0">Subí el PDF o poné la cantidad de páginas para ver el precio.</p>`;$("#opp").textContent="Cotizá abajo";return}
    if(propio())$("#opp").textContent=pesos(r.unit)+" por ejemplar";
    const prevTot=+(box.dataset.tot||0),tot=r.unit*r.n,key=[r.txt,r.n,r.unit,r.q&&r.q.tomos].join("|");
    if(box.dataset.key===key)return;          /* el mismo cambio dispara "input" y "change": no repintar y cortar la animación */
    box.dataset.tot=tot;box.dataset.key=key;
    box.innerHTML=`<div class="qrow"><span>${r.txt}</span></div><div class="qtot"><span>${r.n>1?`${r.n} × ${pesos(r.unit)}`:"Total"}</span><b id="qtotv">${pesos(prevTot&&prevTot!==tot&&!RM()?prevTot:tot)}</b></div>${r.q&&r.q.tomos>1?`<p class="hint" style="margin:6px 0 0">Pasa las ${FOTO.max_hojas_tomo} hojas por tomo, así que lo dividimos en ${r.q.tomos} tomos.</p>`:""}`;
    if(prevTot&&prevTot!==tot&&!RM()){const el=$("#qtotv"),t0=performance.now();el.classList.add("bump");const st=n=>{const k=Math.min(1,(n-t0)/450),e=1-Math.pow(1-k,3);el.textContent=pesos(Math.round((prevTot+(tot-prevTot)*e)/100)*100);if(k<1)requestAnimationFrame(st);else el.textContent=pesos(tot)};requestAnimationFrame(st)}
  };
  $("#pform").addEventListener("input",e=>{paint();if(e.target.id==="ppag")return});
  $("#pform").addEventListener("change",e=>{
    if(e.target.name==="ppago"){const t=R("ppago").value==="Transferencia";$("#ptrans").hidden=!t;$("#pefec").hidden=t}
    paint();if(["pfaz","pk","prod"].includes(e.target.name)||e.target.id==="pport")preview()});
  $("#pfile").onchange=async()=>{const f=$("#pfile").files[0],h=$("#pfh");FBUF=null;FNAME="";preview();if(!f)return;$("#plink").value="";$("#plh").textContent=PLH;
    if(f.size>20*1024*1024){h.textContent="Pesa más de 20 MB: subilo a Drive y pegá el link abajo.";return}
    h.textContent="Leyendo el PDF…";const buf=new Uint8Array(await f.arrayBuffer());const n=await contarPaginas(buf);
    if(n){FBUF=buf;FNAME=f.name;$("#ppag").value=n;h.textContent=`${f.name}: ${n} páginas.`}else h.textContent="No pudimos leer el PDF: escribí la cantidad de páginas abajo.";paint();preview()};
  /* link de Drive: lo lee el Apps Script (solo archivos públicos) y acá se cuentan las páginas y se arma la vista previa */
  const PLH=$("#plh").textContent;let lv=0,lt=0;
  const leerLink=async()=>{
    const u=$("#plink").value.trim(),h=$("#plh"),id=++lv;
    if(!u){h.textContent=PLH;h.className="hint";return}
    const m=u.match(/\/d\/([\w-]{20,})/)||u.match(/[?&]id=([\w-]{20,})/);
    if(!m){h.textContent="Ese link no parece de Google Drive.";h.className="hint err";return}
    h.textContent="Leyendo el archivo de Drive…";h.className="hint";
    try{
      const r=await fetch(CFG.APU_URL+"?action=drive&id="+encodeURIComponent(m[1]));const j=await r.json();if(id!==lv)return;
      if(!j.ok){h.className="hint err";h.textContent=({privado:'No pudimos abrirlo: compartilo como "Cualquier persona con el enlace" y volvé a pegarlo.',sinacceso:'No pudimos abrirlo: compartilo como "Cualquier persona con el enlace" y volvé a pegarlo.',
        dominio:'Está compartido solo dentro de la UNC. En "Acceso general" cambiá "Universidad Nacional de Córdoba" por "Cualquier persona con el enlace".',
        formato:"Tiene que ser un PDF o un archivo de Google (Documento o Presentación).",descarga:"El archivo tiene la descarga desactivada. Subí el PDF o pedile al dueño que la habilite."})[j.error]||"No pudimos leer ese archivo. Escribí la cantidad de páginas abajo.";return}
      $("#pfile").value="";$("#pfh").textContent="Contamos las páginas solos y te mostramos cómo queda.";
      if(j.data){const bin=atob(j.data),buf=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)buf[k]=bin.charCodeAt(k);
        const n=await contarPaginas(buf);if(id!==lv)return;FBUF=buf;FNAME=j.nombre;$("#ppag").value=n||j.paginas||"";
        h.className="hint ok";h.textContent=`${j.nombre}: ${n||j.paginas} páginas.`}
      else{FBUF=null;if(j.paginas)$("#ppag").value=j.paginas;h.className="hint ok";h.textContent=`${j.nombre}: ${j.paginas?j.paginas+" páginas (aproximado). ":""}Es muy pesado para la vista previa; revisá la cantidad de páginas.`}
      paint();preview();
    }catch(e){if(id===lv){h.className="hint err";h.textContent="No pudimos leer ese archivo. Escribí la cantidad de páginas abajo."}}
  };
  $("#plink").addEventListener("input",()=>{clearTimeout(lt);lt=setTimeout(leerLink,500)});
  const qp=new URLSearchParams(location.search).get("p"),qi=qp&&document.querySelector(`input[name=prod][value="${CSS.escape(qp)}"]`);if(qi)qi.checked=true;
  paint();
  if(SC&&$("#pirpre"))$("#pirpre").onclick=e=>{e.preventDefault();const r=document.querySelector("input[name=prod]:not([value=propio])");if(r){r.checked=true;r.dispatchEvent(new Event("change",{bubbles:true}))}scrollTo({top:0,behavior:RM()?"auto":"smooth"})};
  $("#pform").onsubmit=async e=>{
    e.preventDefault();if(sending)return;
    const msg=$("#pmsg"),say=(t,c)=>{msg.className="msg "+c;msg.textContent=t};
    const v=id=>$("#"+id).value.trim(),r=calc(),f=$("#pfile").files[0],comp=$("#pcomp").files[0],link=v("plink"),o=opts();
    if(!r)return say("Falta la cantidad de páginas.","err");
    if(propio()&&!f&&!/^https:\/\/(drive|docs)\.google\.com\//.test(link))return say("Subí el PDF o pegá un link de Drive.","err");
    if(f&&f.size>20*1024*1024)return say("El PDF pasa los 20 MB: usá un link de Drive.","err");
    if(comp&&comp.size>5*1024*1024)return say("El comprobante pasa los 5 MB.","err");
    if(v("pnom").length<2)return say("Falta tu nombre y apellido.","err");
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("pmail")))return say("Revisá el mail.","err");
    if(v("pwa").replace(/\D/g,"").length<8)return say("Revisá el WhatsApp.","err");
    if(R("ppago").value==="Transferencia"&&!comp)return say("Adjuntá el comprobante de la transferencia.","err");
    if($("#php").value)return;
    sending=true;$("#pbtn").disabled=true;
    try{
      const toB64=x=>new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result).split(",")[1]);fr.onerror=rej;fr.readAsDataURL(x instanceof Blob?x:new Blob([x]))});
      let imp=null;
      if(propio()&&FBUF&&(o.k>1||o.port)){say("Armando el archivo para imprimir…","ok");
        try{const {bytes}=await imponer(FBUF,o.k,o.faz,o.port,0);imp={nombre:FNAME.replace(/\.pdf$/i,"")+` (para imprimir, ${o.k} por carilla${o.port?", portada aparte":""}).pdf`,mime:"application/pdf",data:await toB64(bytes)}}catch(_){imp=null}}
      say(f?"Subiendo los archivos…":"Enviando…","ok");
      const payload={accion:"pedido",producto:prod(),paginas:propio()?parseInt(v("ppag")):0,faz:o.faz,por_carilla:o.k,portada:o.port,anillado:R("panil").value==="1",
        ejemplares:r.n,precio_web:r.unit*r.n,nombre:v("pnom"),mail:v("pmail"),whatsapp:v("pwa"),pago:R("ppago").value,link:propio()?link:"",
        archivo:propio()&&f?{nombre:f.name,mime:"application/pdf",data:await toB64(f)}:null,impuesto:propio()?imp:null,
        comprobante:R("ppago").value==="Transferencia"&&comp?{nombre:comp.name,mime:comp.type,data:await toB64(comp)}:null};
      const res=await fetch(CFG.APU_URL,{method:"POST",body:JSON.stringify(payload)});const j=await res.json();
      if(!j.ok)throw new Error(j.error||"Error");
      gc("pedido-enviado/"+prod(),"Pedido de fotocopias",1);
      view.querySelector("#pform").outerHTML=`<div class="panel done"><svg class="okck" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg><h2>¡Pedido ${esc(j.numero)} recibido!</h2><p>Total: <b>${pesos(j.total)}</b>.${j.mail===false?` Hoy hay mucha demanda y no pudimos mandarte el mail con el detalle: <b>guardá el número de pedido</b>. Te avisamos por mail o WhatsApp cuando esté listo.</p>`:` Te mandamos el detalle a <b>${esc(payload.mail)}</b>.</p><p class="note">Si no ves el mail en unos minutos, revisá <b>Spam</b> o <b>Promociones</b> y marcalo como «No es spam»: así te llega bien el aviso de que tu pedido está listo.</p>`}
        <p>${payload.pago==="Transferencia"?"Recibimos tu comprobante y el pedido ya está iniciado.":"Te escribimos para coordinar el pago en efectivo."} ${j.mail===false?"":"Te avisamos por mail cuando esté listo para retirar."}</p>
        <div class="frow"><a class="btn" href="/pedido/?n=${encodeURIComponent(j.numero)}&m=${encodeURIComponent(payload.mail)}">Seguí tu pedido</a><a class="btn ghost" href="#imprimir">Hacer otro pedido</a></div></div>`;
    }catch(err){say(/archivo|páginas|link|mail|nombre|whatsapp|comprobante/i.test(err.message)?err.message:"No pudimos enviar el pedido. Probá de nuevo en un rato o escribinos por Instagram (@abm_famaf).","err")}
    sending=false;const b=$("#pbtn");if(b)b.disabled=!CFG.APU_URL;
  };
}
const fechaLarga=iso=>{const m=/^(\d{4})-(\d{2})/.exec(iso||"");const M=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];return m?`${M[+m[2]-1]} de ${m[1]}`:esc(iso||"")};
/* ---- seguimiento de pedidos: número + mail ---- */
const PASOS=[["Recibido","Presupuesto solicitado|Pedido iniciado"],["En producción","En producción"],["Listo para retirar","Listo para retirar"],["Entregado","Entregado"]];
function viewPedido(){
  const qs=new URLSearchParams(location.search);
  view.innerHTML=`${back("#imprimir","Fotocopias")}<h1>Seguí tu pedido</h1><p class="lead">Poné el número de pedido (te llegó por mail y lo viste al terminar) y el mail con el que lo hiciste.</p>
  <form class="panel" id="sform2" novalidate><div class="f"><label for="sn">Número de pedido</label><input id="sn" type="text" autocomplete="off" placeholder="F-261215-2" maxlength="20" required style="max-width:220px;text-transform:uppercase"></div>
  <div class="f"><label for="sm">Mail</label><input id="sm" type="email" autocomplete="email" maxlength="120" required></div>
  <button class="btn" type="submit">Ver estado</button><div id="smsg" role="status" aria-live="polite"></div></form><div id="sres"></div>
  <p class="hint">¿Dudas? <a href="${wa("Hola ABM, consulta por mi pedido de fotocopias: ")}" target="_blank" rel="noopener">Escribinos por WhatsApp</a> al ${WA_TXT}.</p>`;
  const f=$("#sform2");$("#sn").value=qs.get("n")||"";$("#sm").value=qs.get("m")||"";
  f.onsubmit=async e=>{e.preventDefault();const n=$("#sn").value.trim().toUpperCase(),m=$("#sm").value.trim(),msg=$("#smsg");
    if(!/^F-\d{6}-\d+$/.test(n))return msg.innerHTML=`<p class="err">Revisá el número: tiene la forma F-261215-2.</p>`;
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m))return msg.innerHTML=`<p class="err">Revisá el mail.</p>`;
    msg.innerHTML=`<p class="hint">Buscando…</p>`;
    try{const r=await fetch(CFG.APU_URL+"?action=pedido&n="+encodeURIComponent(n)+"&m="+encodeURIComponent(m));const j=await r.json();
      if(!j.ok){msg.innerHTML=`<p class="err">No encontramos un pedido con ese número y ese mail.</p>`;$("#sres").innerHTML="";return}
      msg.innerHTML="";gc("pedido-consultado","Pedido consultado",1);
      const can=j.estado==="Cancelado",cur=PASOS.findIndex(([,k])=>k.split("|").includes(j.estado));
      $("#sres").innerHTML=`<div class="panel trk"><div class="trkh"><span class="code">${esc(j.numero)}</span><b>${esc(j.producto)}</b><span class="hint">${esc(j.fecha)} · ${pesos(j.total)} · ${esc(j.pago)}</span></div>
        ${can?`<div class="note warn">Este pedido figura como cancelado. Si es un error, <a href="${wa("Hola ABM, mi pedido "+j.numero+" figura cancelado")}" target="_blank" rel="noopener">escribinos</a>.</div>`:
        `<ol class="steps">${PASOS.map(([l],i)=>`<li class="${i<cur?"ok":i===cur?"now":""}"><span class="dot"></span><span>${l}${i===0&&j.estado==="Presupuesto solicitado"?`<small>Esperando el pago en efectivo</small>`:""}${i===cur&&i===2?`<small>${esc(FOTO.retiro)}</small>`:""}</span></li>`).join("")}</ol>`}</div>`;
    }catch(_){msg.innerHTML=`<p class="err">No pudimos consultar ahora. Probá en un rato o escribinos por WhatsApp.</p>`}};
  if(qs.get("n")&&qs.get("m"))f.requestSubmit();
}

/* ---- guía del ingresante (datos de fuentes oficiales; revisar cada año) ---- */
function viewIngreso(){
  const it=(t,body,links)=>`<details class="gi"><summary>${t}</summary><div>${body}${links?`<p class="gl">${links.map(([u,l])=>`<a href="${u}" target="_blank" rel="noopener">${l}</a>`).join(" · ")}</p>`:""}</div></details>`;
  view.innerHTML=`${back("#inicio","Inicio")}<h1>Guía del ingresante</h1><p class="lead">Lo básico para arrancar en FAMAF, con los links oficiales. Si algo cambió, avisanos.</p>
  <div class="guia">
  ${it("1. El Curso de Nivelación",`<p>Para inscribirte como estudiante regular en las materias del primer cuatrimestre de primer año tenés que tener aprobado el Curso de Nivelación. En la Apunteca está todo su material y en la Librería ABM podés reservar el apunte impreso.</p><p><a href="#apunteca/FAM-001">Material del Curso de Nivelación</a>${RES?` · <a href="/imprimir/?p=${RES.id}">Reservar el apunte (${pesos(RES.precio)})</a>`:""}</p>`,[["https://boletin.unc.edu.ar/bitstreams/0a89041d-f22a-4f20-a1da-6eaf016595bc/download","Normativa del Curso de Nivelación (2026)"],["mailto:ingreso@famaf.unc.edu.ar","ingreso@famaf.unc.edu.ar"]])}
  ${it("2. El Guaraní",`<p>Es el sistema de la UNC donde te inscribís a materias y exámenes, ves tus notas y pedís constancias. Entrás con tu usuario de la UNC. Las fechas de inscripción las publica la facultad: mirá la <a href="#agenda">Agenda</a>.</p>`,[["https://autogestion.guarani.unc.edu.ar/","Guaraní Autogestión"]])}
  ${it("3. Tu plan de estudios y las correlativas",`<p>Cada carrera tiene su plan: qué materias van en cada año y cuáles necesitás tener para cursar otras (correlativas). En cada materia de la Apunteca te mostramos qué necesitás antes y qué te habilita después.</p><p><a href="#planes">Ver los planes de estudio</a></p>`)}
  ${it("4. Boleto educativo",`<p>El boleto gratuito para el colectivo lo da la Provincia de Córdoba. Se tramita con Ciudadano Digital (CiDi), en el Formulario Único de Postulantes, y la UNC confirma que sos estudiante desde el Guaraní (Trámites). Los pasos pueden cambiar cada año: revisalos antes de empezar.</p>`,[["https://cidi.cba.gov.ar/","Ciudadano Digital"],["https://autogestion.guarani.unc.edu.ar/","Guaraní"]])}
  ${it("5. Becas",`<p>FAMAF tiene becas propias (consultá en la Secretaría de Asuntos Estudiantiles de la facultad) y la UNC otorga, a través de la Secretaría de Bienestar Universitario, becas para ingresantes, de Fondo Único, de comedor (Nutrirse) y de residencia, entre otras. Cada una tiene su convocatoria y sus fechas.</p>`,[["mailto:becas@famaf.unc.edu.ar","becas@famaf.unc.edu.ar"],["mailto:serviciosocial@estudiantiles.unc.edu.ar","Servicio Social UNC"]])}
  ${it("6. Comedor Universitario",`<p>Está en Ciudad Universitaria. Con la beca Nutrirse tenés una ración de almuerzo diaria. Para saber cómo acceder, consultá en la Secretaría de Bienestar Universitario (Juan Filloy 289, Ciudad Universitaria).</p>`,[["mailto:serviciosocial@estudiantiles.unc.edu.ar","serviciosocial@estudiantiles.unc.edu.ar"]])}
  ${it("7. La agrupación, para lo que necesites",`<p>Sumate al grupo de WhatsApp “INGRESO FAMAF 2027 ABM”, seguinos en <a href="https://instagram.com/abm_famaf" target="_blank" rel="noopener">@abm_famaf</a> o escribinos directo: te ayudamos con el Guaraní, las inscripciones o lo que sea.</p><p><a class="btn wa" href="${wa("Hola ABM, soy ingresante y tengo una consulta: ")}" target="_blank" rel="noopener">${ic(P.wa,' width="18" height="18"')} Escribinos por WhatsApp</a></p>`)}
  </div><p class="hint">Datos revisados en diciembre de 2026 en fuentes oficiales de la FAMAF, la UNC y la Provincia. Ante la duda, siempre vale lo que publica la facultad.</p>`;
  const d=view.querySelector("details.gi");if(d)d.open=true;
}

function viewAcerca(){
  view.innerHTML=`${back("#inicio","Inicio")}<h1>Agrupación Bialet Massé</h1>
  <p class="lead">Somos la agrupación estudiantil reformista que armó la Apunteca de FAMAF.</p>
  <div class="about"><div>
  <section><h2>Somos reformistas</h2><p>Venimos de la tradición de la Reforma Universitaria de 1918, que nació en Córdoba. Creemos en la excelencia académica, asumimos la responsabilidad de representar a los estudiantes en el Centro y en los Consejos, y pensamos que la universidad tiene que devolverle a la sociedad lo que aprende: con ciencia, tecnología y extensión.</p></section>
  <section><h2>Qué es la Apunteca</h2><p>Un lugar para que los apuntes de FAMAF no se pierdan en chats y pendrives. Cada materia tiene su carpeta con resúmenes, parciales y finales, prácticos y libros.</p></section>
  <section><h2>Cómo sumar material</h2><p>Entrá a <a href="#subir">Subir un apunte</a>, elegí tu materia y mandá los archivos. Un moderador los revisa antes de publicarlos.</p></section>
  <section><h2>Si estás en el ingreso</h2><p>Sumate al grupo de WhatsApp “INGRESO FAMAF 2027 ABM” y seguinos en <a href="https://instagram.com/abm_famaf" target="_blank" rel="noopener">@abm_famaf</a>. En el <a href="#apunteca/FAM-001">Curso de Nivelación</a> tenés material para arrancar, y en la <a href="#ingreso">Guía del ingresante</a>, lo básico para moverte en FAMAF.</p></section>
  <section><h2>Material de la comunidad</h2><p>Casi todo el material lo aportan estudiantes. Lo recopilamos y lo ordenamos por materia y tipo; el mérito es de quienes lo hicieron. <small class="hint">Parte viene de <a href="https://github.com/FAMAF-resources" target="_blank" rel="noopener">FAMAF-resources</a> (licencia MIT).</small></p></section>
  <section><h2>Tipografía</h2><p>Los títulos usan <a href="https://pampatype.com/reforma" target="_blank" rel="noopener">Reforma</a>, la tipografía que la UNC encargó a PampaType (diseño de Alejandro Lo Celso) por el centenario de la Reforma Universitaria. Licencia <a href="https://creativecommons.org/licenses/by-nd/4.0/deed.es" target="_blank" rel="noopener">CC BY-ND 4.0</a>.</p></section>
  <section><h2>Sobre los datos</h2><p>Los planes de estudio salen de famaf.unc.edu.ar (relevados en ${fechaLarga(DATA.actualizado)}). Computación y Analista se cursan con el Plan 2002 (el Plan 2023 está aprobado pero todavía no se implementa) y Astronomía tiene dos planes en transición. Si ves algo mal, avisanos.</p></section>
  </div>
  <aside><div class="lg"><img src="${LOGOS.famaf}" alt="ABM FAMAF" width="737" height="261"></div>
  <a class="linea" href="${wa("Hola ABM, les escribo desde la web: ")}" target="_blank" rel="noopener"><span class="lk">La línea de la agrupación</span><span class="ln">0800-ABM</span><span class="ls">${ic(P.wa,' width="16" height="16"')} WhatsApp ${WA_TXT}</span></a><h2>Encontranos</h2>
  <a class="row" href="${SUMATE}"><span><b>Sumate a la agrupación</b><small>Dejanos tus datos y te contamos cómo participar</small></span>${ic(P.next,' class="arr"')}</a>
  <a class="row" href="https://instagram.com/abm_famaf" target="_blank" rel="noopener"><span><b>@abm_famaf</b><small>Instagram</small></span>${ic(P.next,' class="arr"')}</a>
  <a class="row" href="#subir"><span><b>Subir un apunte</b><small>Compartí tu material</small></span>${ic(P.next,' class="arr"')}</a></aside></div>`;
}

let AG=null,AGERR=false,HROT=0;
const MESES=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const DIAS=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const okUrl=u=>/^https:\/\//i.test(u||"")?u:"";
/* links de la propia web: navegación interna; los demás, en pestaña nueva */
const lnk=u=>{try{const x=new URL(u,location.href);if(x.origin===location.origin||x.origin===SITE)return `href="${esc(x.pathname+x.search+x.hash)}"`}catch(_){}return `href="${esc(u)}" target="_blank" rel="noopener"`};
function novHTML(list){return list.map(n=>`<div class="novc"><div class="em">${ic(P.bell)}</div><div><b>${esc(n.t)}</b>${n.x?`<p>${esc(n.x)}</p>`:""}${okUrl(n.u)?`<a class="btn sm" ${lnk(okUrl(n.u))}>${esc(n.b||"Ver más")}</a>`:""}</div></div>`).join("")}
function calLink(e){
  const f=e.f.replace(/-/g,"");let dates=f+"/"+f;
  if(e.ff){const [y,m,d]=e.ff.split("-").map(Number),n=new Date(Date.UTC(y,m-1,d+1));dates=f+"/"+n.toISOString().slice(0,10).replace(/-/g,"")}
  if(/^\d{1,2}:\d{2}$/.test(e.h)){const [h,m]=e.h.split(":").map(Number),p=n=>String(n).padStart(2,"0");dates=f+"T"+p(h)+p(m)+"00/"+f+"T"+p(Math.min(h+1,23))+p(m)+"00"}
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(e.t)+"&dates="+dates+"&location="+encodeURIComponent(e.l||"")+"&ctz=America/Argentina/Cordoba";
}
const rango=e=>{const a=e.f.split("-").map(Number),b=e.ff.split("-").map(Number);return `Del ${a[2]} ${a[1]===b[1]?"":MESES[a[1]-1]+" "}al ${b[2]} ${MESES[b[1]-1]}`};
const evHTML=e=>{const [y,m,d]=e.f.split("-").map(Number),dt=new Date(y,m-1,d);
  return `<div class="ev${e.p===1?" fix":""}"><div class="db"><b>${d}</b><small>${MESES[m-1]}</small></div><div><h3>${esc(e.t)}</h3><div class="meta">${e.p===1?`<span class="tag">Destacado</span>`:""}<span>${e.ff?rango(e):DIAS[dt.getDay()]}${e.h?" · "+esc(e.h)+" h":""}${e.l?" · "+esc(e.l):""}</span></div><div class="acts">${okUrl(e.u)?`<a ${lnk(okUrl(e.u))}>Más info</a>`:""}<a href="${esc(calLink(e))}" target="_blank" rel="noopener">Agregar al calendario</a></div></div></div>`};
function viewAgenda(){
  let body;
  if(AGERR||!CFG.APU_URL)body=`<div class="empty"><svg class="eill" viewBox="0 0 120 80" aria-hidden="true"><path d="M14 66h92" class="l"/><path d="M30 60V22l26-8v40z" class="p"/><path d="M90 60V22l-26-8v40z" class="p"/><path d="M60 16v44" class="l"/><circle cx="96" cy="16" r="5" class="a"/><path d="M38 30h12M38 38h12M70 30h12M70 38h8" class="l"/></svg><b>No pudimos cargar la agenda.</b><p class="lead" style="margin:6px auto">Probá de nuevo en un rato.</p></div>`;
  else if(!AG)body=`<div class="skel" style="height:132px"></div><h2>Próximos eventos</h2><div class="skel"></div><div class="skel" style="margin-top:12px"></div>`;
  else{
    const nov=AG.novedades.length?`<div class="nov">${novHTML(AG.novedades)}</div>`:"";
    const evs=AG.eventos.length?`<div class="evl">${[...AG.eventos.filter(e=>e.p===1),...AG.eventos.filter(e=>e.p!==1)].map(evHTML).join("")}</div>`
      :`<div class="empty"><svg class="eill" viewBox="0 0 120 80" aria-hidden="true"><path d="M14 66h92" class="l"/><path d="M30 60V22l26-8v40z" class="p"/><path d="M90 60V22l-26-8v40z" class="p"/><path d="M60 16v44" class="l"/><circle cx="96" cy="16" r="5" class="a"/><path d="M38 30h12M38 38h12M70 30h12M70 38h8" class="l"/></svg><b>Todavía no hay eventos cargados.</b><p class="lead" style="margin:6px auto">Cuando haya charlas, inscripciones o fechas importantes las vas a ver acá.</p></div>`;
    body=nov+`<h2>Próximos eventos</h2>`+evs;
  }
  view.innerHTML=`${back("#inicio","Inicio")}<h1>Agenda</h1><p class="lead">Charlas, inscripciones y fechas que te pueden servir.</p>${body}`;
}
async function loadAgenda(){
  if(!CFG.APU_URL)return;
  const hoy=(()=>{const n=new Date(),p=x=>String(x).padStart(2,"0");return n.getFullYear()+"-"+p(n.getMonth()+1)+"-"+p(n.getDate())})();
  let fijos=[];
  try{const r=await fetch("/data/agenda.json");if(r.ok)fijos=((await r.json()).eventos||[]).filter(e=>(e.ff||e.f)>=hoy)}catch(e){}
  /* lo último que se vio queda guardado en el navegador: se muestra al instante y después se actualiza en silencio */
  const KEY="ag-cache",mezclar=j=>{const x={eventos:(j.eventos||[]).slice(),novedades:j.novedades||[]};const ya=new Set(x.eventos.map(e=>e.t+"|"+e.f));
    x.eventos=x.eventos.concat(fijos.filter(e=>!ya.has(e.t+"|"+e.f))).sort((a,b)=>(a.f+(a.h||""))<(b.f+(b.h||""))?-1:1);return x};
  const pintar=()=>{const h=parsePath()[0]||"inicio";if(h==="agenda")viewAgenda();else if(!h||h==="inicio")fillHome()};
  let previo="";
  try{const c=JSON.parse(localStorage.getItem(KEY)||"null");if(c&&Date.now()-c.t<7*864e5){previo=JSON.stringify(c.j);AG=mezclar(c.j);window.__agPintado=1;pintar()}}catch(e){}
  try{const r=await fetch(CFG.APU_URL+"?action=agenda");const j=await r.json();const raw={eventos:j.eventos||[],novedades:j.novedades||[]};
    try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),j:raw}))}catch(e){}
    if(JSON.stringify(raw)===previo)return;AG=mezclar(raw)}
  catch(e){if(previo)return;AGERR=!fijos.length;AG={eventos:fijos,novedades:[]}}
  pintar();
}
function fillHome(){
  const nv=$("#hnov"),ev=$("#hev");if(!nv||!ev||!AG)return;
  const d=AG.novedades.filter(n=>n.d);
  const nuevo=el=>!el.childElementCount&&!window.__agPintado;
  const nvN=nuevo(nv),evN=nuevo(ev);
  nv.innerHTML=d.length?`<div class="blk${nvN?" revela":""}"><div><h2 class="sec">Novedades</h2><div class="nov">${novHTML(d)}</div></div></div>`:"";window.__agPintado=1;
  clearInterval(HROT);
  const SL=3,fx=AG.eventos.filter(e=>e.p===1).slice(0,SL),pool=AG.eventos.filter(e=>e.p!==1).sort((a,b)=>(a.p||2)-(b.p||2)||(a.f<b.f?-1:1)),n=SL-fx.length;
  if(!fx.length&&!pool.length){ev.innerHTML="";return}
  const win=i=>pool.length<=n?pool:Array.from({length:n},(_,k)=>pool[(i+k)%pool.length]);
  ev.innerHTML=`<div class="blk${evN?" revela":""}"><div><h2 class="sec">Próximos eventos</h2><div class="evl">${fx.map(evHTML).join("")}${n>0?`<div class="evl rot" id="hrot">${win(0).map(evHTML).join("")}</div>`:""}</div><p style="margin:12px 0 0"><a href="#agenda"><b>Ver toda la agenda →</b></a></p></div></div>`;
  if(pool.length>n&&n>0&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
    let i=0,pause=false;const box=$("#hrot");
    ["mouseenter","focusin","touchstart"].forEach(t=>box.addEventListener(t,()=>pause=true,{passive:true}));
    ["mouseleave","focusout"].forEach(t=>box.addEventListener(t,()=>pause=false));
    HROT=setInterval(()=>{const el=$("#hrot");if(!el){clearInterval(HROT);return}if(pause||document.hidden)return;
      el.classList.add("out");setTimeout(()=>{i=(i+1)%pool.length;el.innerHTML=win(i).map(evHTML).join("");el.classList.remove("out")},250)},7000);
  }
}
const carNames=m=>{const n=[...new Set(m.uso.map(u=>CAR[u.car].corto))];return n.slice(0,2).join(" · ")+(n.length>2?" +"+(n.length-2):"")};
function quick(q){
  const toks=norm(q).split(/\s+/).filter(Boolean);if(!toks.length)return[];
  return DATA.materias.map(m=>{const sc=qscore(m,q);return sc==null?null:{m,sc}}).filter(Boolean).sort((x,y)=>y.sc-x.sc||x.m.n.localeCompare(y.m.n,"es")).slice(0,6);
}
function viewHome(){
  const nv=MAT["FAM-001"],hv=$("#homev");
  const row=(h,i,t,d)=>`<a class="row" href="${h}"><span class="ico">${ic(P[i])}</span><span><b>${t}</b><small>${d}</small></span>${ic(P.next,' class="arr"')}</a>`;
  hv.innerHTML=`<section class="hero manto"><div class="wrap">
    <img class="geo" src="/img/geo-silla.svg" alt="" width="520" height="460">
    <img class="hero-logo" src="${LOGOS.famaf}" alt="ABM FAMAF" width="737" height="261" fetchpriority="high">
    <h1><span class="kick2">Apunteca FAMAF</span>Todos los apuntes de FAMAF, en un solo lugar</h1>
    <p>${Object.keys(MAT).length} materias de ${DATA.carreras.length} carreras, con carpetas de resúmenes, parciales, prácticos y libros que comparten los estudiantes.</p>
    <form class="hsearch" id="hform" role="search">${ic(P.search)}<input id="hq" type="search" autocomplete="off" placeholder="Buscá tu materia o su sigla" aria-label="Buscar materia"><div class="hres" id="hres" hidden></div></form>
    <div class="hero-cta"><a class="btn cta lg" href="#subir">${ic(P.upload,' width="20" height="20"')}<span>Subir un apunte</span></a><a class="btn ghostw lg" href="#apunteca">Ver todas las materias</a></div>
    ${RES?`<a class="reserva" href="/imprimir/?p=${RES.id}"><span class="rk">Ingreso 2027</span><span class="rt">Reservá tu apunte del Curso de Nivelación</span><span class="rp">${pesos(RES.precio)}${RES.al_costo?" · al costo":""}</span><span class="btn xl">${ic(P.print,' width="22" height="22"')}<span>Reservar mi apunte</span></span></a>`:""}
  </div></section>
  <div class="wrap hbody"><div id="hfav"></div><div id="hnov"></div>
    ${nv?`<div class="blk"><h2 class="sec">Para empezar</h2><a class="feat big" href="#apunteca/${nv.c}"><span class="ico">${ic(P.cap)}</span><div><span class="kick">Ingreso 2027</span><b>${esc(nv.n)}</b><small>Apuntes y parciales para todas las carreras de FAMAF</small></div>${ic(P.next,' class="go"')}</a></div>`:""}
    <div class="blk"><h2 class="sec">Explorá</h2><nav class="rows" aria-label="Secciones">
      ${row("#apunteca","book","Apuntes","Resúmenes, parciales y libros por materia")}
      ${row("#planes","layers","Planes de estudio","Materias de cada carrera, por año y cuatrimestre")}
      ${row("#agenda","cal","Agenda","Charlas, inscripciones y fechas importantes")}
      ${row("#ingreso","cap","Guía del ingresante","Guaraní, becas, boleto y todo para arrancar")}
      ${row("#imprimir","print","Fotocopias","Cotizá e imprimí tus apuntes")}
      ${row("#acerca","info","Acerca","Qué es la Apunteca y quién la arma")}
    </nav></div>
    <div id="hev"></div>
  </div>
  <section class="org"><div class="wrap"><div class="orgbox manto"><img class="geo" src="/img/geo-lissajous.svg" alt="" width="440" height="440" loading="lazy">
    <div class="orgtxt"><h2>Hecha por estudiantes, desde la Agrupación Bialet Massé</h2>
    <p>Armamos la Apunteca para que el material de cada materia deje de perderse en chats y pendrives, y esté a mano de todos en FAMAF.</p>
    <div class="acts"><a class="btn cta lg" href="${SUMATE}"><span>Sumate a la agrupación</span></a><a class="btn cta lg" href="#imprimir"><span>Fotocopiadora</span></a><a class="btn ghostw lg" href="#acerca">Conocé a la Agrupación</a><a class="btn ghostw lg" href="https://instagram.com/abm_famaf" target="_blank" rel="noopener">@abm_famaf</a></div></div>
    <img class="olog" src="${LOGOS.famaf}" alt="ABM FAMAF" width="737" height="261" loading="lazy">
  </div></div></section>`;
  const hq=$("#hq"),hr=$("#hres");
  hq.oninput=()=>{const q=hq.value.trim(),r=quick(q);hr.hidden=!q;hr.innerHTML=r.length?r.map(({m})=>`<a href="#apunteca/${m.c}"><span class="code">${m.c}</span><b>${esc(m.n)}</b><small>${esc(carNames(m))}</small></a>`).join(""):`<a href="#apunteca" style="pointer-events:none;color:var(--muted)">No encontramos esa materia</a>`};
  $("#hform").onsubmit=e=>{e.preventDefault();Object.assign(F,{q:hq.value.trim(),car:"",plan:"",a:"",cu:"",fav:false});navigate("/apunteca/")};
  fillFavs();
  fillHome();
}
function fillFavs(){
  const el=$("#hfav");if(!el)return;
  const ms=[...favs].map(c=>MAT[c]).filter(Boolean);
  if(!ms.length){el.innerHTML="";return}
  el.innerHTML=`<div class="blk"><h2 class="sec">Tus materias guardadas</h2><div class="favl">${ms.slice(0,8).map(m=>`<a class="favi" href="#apunteca/${m.c}"><span class="code">${m.c}</span><b>${esc(m.n)}</b></a>`).join("")}</div><p style="margin:12px 0 0"><a href="#apunteca" id="hfavall"><b>${ms.length>8?`Ver las ${ms.length} guardadas`:"Ver en Apuntes"} →</b></a></p></div>`;
  $("#hfavall").onclick=e=>{e.preventDefault();Object.assign(F,{q:"",car:"",plan:"",a:"",cu:"",fav:true});navigate("/apunteca/")};
}
addEventListener("click",e=>{const r=$("#hres");if(r&&!e.target.closest("#hform"))r.hidden=true});
const TABS={pedido:viewPedido,ingreso:viewIngreso,inicio:viewHome,apunteca:viewApunteca,planes:viewPlanes,agenda:viewAgenda,subir:viewSubir,sumate:viewSumate,imprimir:viewImprimir,acerca:viewAcerca};
const RM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const SITE="https://abmfamaf.github.io";
const WA_ABM="5493518637287",WA_TXT="351 863-7287",wa=t=>`https://wa.me/${WA_ABM}?text=${encodeURIComponent(t)}`;
const SUMATE="#sumate";
const U2P=h=>{h=String(h).replace(/^#\/?/,"").replace(/\/+$/,"");return !h||h==="inicio"?"/":"/"+h+"/"};
const parsePath=()=>location.pathname.replace(/^\/+|\/+$/g,"").split("/").filter(Boolean).map(decodeURIComponent);
function setMeta(o){
  const set=(sel,attr,v)=>{const el=document.head.querySelector(sel);if(el)el.setAttribute(attr,v)};
  document.title=o.title;
  set('meta[name="description"]',"content",o.desc);set('link[rel="canonical"]',"href",SITE+o.path);
  set('meta[property="og:title"]',"content",o.title);set('meta[property="og:description"]',"content",o.desc);set('meta[property="og:url"]',"content",SITE+o.path);
  set('meta[name="robots"]',"content",o.noindex?"noindex,follow":"index,follow");
  let bc=document.getElementById("ld-bc");
  if(o.crumbs&&o.crumbs.length>1){
    if(!bc){bc=document.createElement("script");bc.type="application/ld+json";bc.id="ld-bc";document.head.appendChild(bc)}
    bc.textContent=JSON.stringify({"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:o.crumbs.map((c,i)=>({"@type":"ListItem",position:i+1,name:c[0],item:SITE+c[1]}))});
  }else if(bc)bc.remove();
}
const BASE="Apunteca FAMAF · ABM";
const T70=(...c)=>{for(const t of c)if(t.length<=70)return t;const t=c[c.length-1];return t.slice(0,69).replace(/\s+\S*$/,"")+"…"};
function viewNotFound(){view.innerHTML=`<div class="empty"><svg class="eill" viewBox="0 0 120 80" aria-hidden="true"><path d="M14 66h92" class="l"/><path d="M30 60V22l26-8v40z" class="p"/><path d="M90 60V22l-26-8v40z" class="p"/><path d="M60 16v44" class="l"/><circle cx="96" cy="16" r="5" class="a"/><path d="M38 30h12M38 38h12M70 30h12M70 38h8" class="l"/></svg><b>Esa página no existe.</b><p><a href="#inicio">Volver al inicio</a> o <a href="#apunteca">buscar una materia</a>.</p></div>`}
function metaFor(tab,a,b){
  const home={title:BASE,desc:"Apuntes, parciales y material de estudio de FAMAF-UNC, ordenados por materia. Hecho por la Agrupación Bialet Massé.",path:"/"};
  if(tab==="inicio")return home;
  const crumb=[["Inicio","/"]];
  if(tab==="apunteca"){
    if(a&&MAT[a]){const m=MAT[a],cs=[...new Set(m.uso.map(u=>CAR[u.car].corto))].slice(0,4).join(", ");
      return {title:T70(`${m.n} (${m.c}) · Apuntes y parciales de FAMAF`,`${m.n} (${m.c}) · Apuntes de FAMAF`,`${m.n} · Apuntes de FAMAF`,`${m.n} · Apuntes`,m.n),desc:`Resúmenes, parciales, prácticos y libros de ${m.n} (${m.c}), materia de FAMAF-UNC${cs?" ("+cs+")":""}. Material compartido por estudiantes y ordenado por la Agrupación Bialet Massé.`,path:`/apunteca/${m.c}/`,crumbs:[...crumb,["Apuntes","/apunteca/"],[m.n,`/apunteca/${m.c}/`]]}}
    if(a)return {title:"Materia no encontrada · "+BASE,desc:home.desc,path:`/apunteca/${a}/`,noindex:1};
    return {title:"Apuntes y parciales de FAMAF por materia · "+BASE,desc:"Buscador de apuntes, resúmenes, parciales y libros de todas las materias de FAMAF-UNC. Material compartido por estudiantes y ordenado por la Agrupación Bialet Massé.",path:"/apunteca/",crumbs:[...crumb,["Apuntes","/apunteca/"]]};
  }
  if(tab==="planes"){
    if(a&&CAR[a]){const c=CAR[a],p=planOf(c.id,PSEL.plan),path=`/planes/${c.id}/${p.id}/`;
      return {title:T70(`${c.nombre} · ${p.nombre}: materias por año · FAMAF`,`${c.nombre} · ${p.nombre} · FAMAF`,`${c.corto||c.nombre} · ${p.nombre}: materias por año · FAMAF`,`${c.corto||c.nombre} · ${p.nombre} · FAMAF`),desc:`Plan de estudios de ${c.nombre} (${p.nombre}) en FAMAF-UNC: materias por año y cuatrimestre, cada una con sus apuntes.`,path,crumbs:[...crumb,["Planes de estudio","/planes/"],[c.nombre+" · "+p.nombre,path]]}}
    return {title:"Planes de estudio de FAMAF por carrera · "+BASE,desc:"Las materias de cada carrera de grado de FAMAF-UNC por año y cuatrimestre, con acceso directo a los apuntes de cada una.",path:"/planes/",crumbs:[...crumb,["Planes de estudio","/planes/"]]};
  }
  if(tab==="agenda")return {title:T70("Agenda de FAMAF: inscripciones, exámenes y charlas · "+BASE,"Agenda de FAMAF: inscripciones, exámenes y charlas · ABM"),desc:"Fechas que te sirven en FAMAF-UNC: inscripciones, mesas de examen, curso de nivelación y charlas, siempre actualizadas por la Agrupación Bialet Massé.",path:"/agenda/",crumbs:[...crumb,["Agenda","/agenda/"]]};
  if(tab==="acerca")return {title:"Agrupación Bialet Massé (ABM) en FAMAF · Quiénes somos",desc:"Qué es la Apunteca de FAMAF y quién la arma: la Agrupación Bialet Massé (ABM), consejeros y estudiantes de la UNC.",path:"/acerca/",crumbs:[...crumb,["Acerca","/acerca/"]]};
  if(tab==="imprimir")return {title:"Fotocopias de apuntes en FAMAF · "+BASE,desc:"Cotizá e imprimí tus apuntes en la Librería ABM, de la Agrupación Bialet Massé: subís el PDF, elegís cómo lo querés y lo retirás. Apunte del Ingreso 2027 al costo.",path:"/imprimir/",crumbs:[...crumb,["Fotocopias","/imprimir/"]]};
  if(tab==="pedido")return {title:"Seguí tu pedido de fotocopias · "+BASE,desc:"Consultá en qué está tu pedido de fotocopias de la Librería ABM con el número de pedido y tu mail.",path:"/pedido/",crumbs:[...crumb,["Fotocopias","/imprimir/"],["Seguí tu pedido","/pedido/"]],noindex:1};
  if(tab==="ingreso")return {title:"Guía del ingresante de FAMAF · "+BASE,desc:"Lo básico para arrancar en FAMAF-UNC: Curso de Nivelación, Guaraní, correlativas, boleto educativo, becas y comedor, con los links oficiales.",path:"/ingreso/",crumbs:[...crumb,["Guía del ingresante","/ingreso/"]]};
  if(tab==="sumate")return {title:"Sumate a la agrupación · Agrupación Bialet Massé en FAMAF",desc:"Sumate a la Agrupación Bialet Massé (ABM) de FAMAF: dejanos tus datos y contanos en qué te gustaría participar.",path:"/sumate/",crumbs:[...crumb,["Sumate","/sumate/"]]};
  return {title:"Subí un apunte · "+BASE,desc:home.desc,path:"/subir/",noindex:1};
}
function route(){
  const seg=parsePath(),t=seg[0]||"inicio",[,a,b]=seg;
  const known=!!TABS[t],tab=known?t:"inicio",home=tab==="inicio"&&(known||!seg.length)&&(!seg[1]);
  const nf=!known||(t==="inicio"&&seg.length>1);
  $("#homev").hidden=!home||nf;view.hidden=home&&!nf;if(home&&!nf)view.innerHTML="";
  document.querySelectorAll("header.top [data-tab]").forEach(l=>l.dataset.tab===tab&&known?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current"));
  if(nf)viewNotFound();
  else if(home)viewHome();
  else if(tab==="apunteca"&&a)viewMateria(a);
  else if(tab==="planes")viewPlanes(a,b);
  else if(tab==="subir")viewSubir(a);
  else TABS[tab]();
  setMeta(nf?{title:"Página no encontrada · "+BASE,desc:metaFor("inicio").desc,path:location.pathname,noindex:1}:metaFor(tab,a,b));
  const sy=POP?(SCR[location.pathname+location.search]||0):0;POP=false;
  if(sy)requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo(0,sy)));else scrollTo(0,0);
  if(window.__routed&&!RM()){const el=home?$("#homev"):view;el.classList.remove("vin");void el.offsetWidth;el.classList.add("vin")}
  if(window.__routed)gc(location.pathname,document.title);window.__routed=true;
  window.__ready=true;
}
function gc(path,title,ev){try{if(window.__PRERENDER||!window.goatcounter||!window.goatcounter.count)return;window.goatcounter.count({path:path,title:title||path,event:!!ev})}catch(e){}}
/* al volver atrás se recupera el lugar de la página donde estabas */
let POP=false;const SCR={};try{history.scrollRestoration="manual"}catch(_){}
addEventListener("scroll",()=>{SCR[location.pathname+location.search]=scrollY},{passive:true});
function navigate(p,replace){if(!replace)SCR[location.pathname+location.search]=scrollY;history[replace?"replaceState":"pushState"](null,"",p);route()}
const isRoute=p=>{const s=p.replace(/^\/+/,"").split("/")[0];return !s||!!TABS[s]};
function fixLinks(){document.querySelectorAll('a[href^="#"]').forEach(a=>{const h=a.getAttribute("href");if(h.length>1&&h!=="#main")a.setAttribute("href",U2P(h))})}
new MutationObserver(()=>fixLinks()).observe(document.body,{childList:true,subtree:true});
addEventListener("click",e=>{
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest&&e.target.closest("a[href]");if(!a||(a.target&&a.target!=="_self")||a.hasAttribute("download"))return;
  const h=a.getAttribute("href");if(h==="#main")return;
  const u=new URL(a.href,location.href);if(u.origin!==location.origin||!isRoute(u.pathname)||u.hash)return;
  e.preventDefault();navigate(u.pathname+u.search);
});
addEventListener("popstate",()=>{POP=true;route()});
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("a[href]");if(!a)return;
  if(a.classList.contains("kind")){const m=location.pathname.split("/")[2]||"",t=(a.querySelector("b")||{}).textContent||"";gc("carpeta/"+m+"/"+t,"Carpeta "+t+" · "+m,1);return}
  if(a.target==="_blank"){try{const u=new URL(a.href);gc("salida/"+u.hostname,"Salida a "+u.hostname,1)}catch(_){}}});
addEventListener("hashchange",()=>{if(location.hash&&location.hash!=="#main")navigate(U2P(location.hash),true)});

addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){const q=$("#q")||$("#hq");if(q){e.preventDefault();q.focus()}}});
(async()=>{
  if(location.hash&&location.hash!=="#main")history.replaceState(null,"",U2P(location.hash));
  fixLinks();
  if(window.__PRERENDER){route();return}
  route();
  loadAgenda();
  /* Precarga las imágenes de las otras secciones cuando la página queda libre: al cambiar de sección ya están en caché y no aparecen huecos. */
  const precarga=()=>["/img/caratula-ingreso-2027.webp","/img/logo-abm-famaf.webp","/img/logo-abm-famaf-oficial.png","/img/geo-silla.svg","/img/geo-lissajous.svg","/img/manto-unc.png"].forEach(u=>{const i=new Image();i.decoding="async";i.src=u});
  if("requestIdleCallback" in window)requestIdleCallback(precarga,{timeout:4000});else setTimeout(precarga,2500);
  if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));
  try{const r=await fetch(CFG.FOLDERS_URL);if(r.ok){const j=await r.json();Object.assign(CFG.FOLDERS,j)}}catch(e){}
  if(CFG.APU_URL){try{const r=await fetch(CFG.APU_URL+"?action=carpetas");if(r.ok){Object.assign(CFG.FOLDERS,await r.json());FOLD_OK=true}}catch(e){}}
  const q=parsePath();if(q[0]==="apunteca"&&q[1]&&MAT[q[1]])viewMateria(q[1]);
})();
