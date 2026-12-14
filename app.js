"use strict";
/* ============ CONFIG (lo único que hay que completar al publicar) ============ */
const CFG = {
  APU_URL: "https://script.google.com/macros/s/AKfycbxCao1a5zVK8lttNweJUXinTX9ClNRnTW9yypGDAGKAtfEidlOrTDg97VCVG2HMBZbXmg/exec",        // URL /exec del Apps Script de la Apunteca (ver apps-script/Code.gs)
  FOLDERS: {},        // { "FAM-012": "<idCarpetaDrive>", "FAM-012:Resúmenes": "<idSubcarpeta>" }
  FOLDERS_URL: "/data/carpetas.json" // opcional: mismo mapa en un JSON del repo
};
const DATA = {"actualizado":"2026-12-09","carreras":[{"id":"lm","nombre":"Licenciatura en Matemática","corto":"Mat.","tipo":"Licenciaturas","planes":[{"id":"2013","nombre":"Plan 2013","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-matem%C3%A1tica/","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-002"],[1,"1C","FAM-003"],[1,"1C","FAM-004"],[1,"2C","FAM-005"],[1,"2C","FAM-006"],[1,"2C","FAM-007"],[2,"1C","FAM-008"],[2,"1C","FAM-009"],[2,"1C","FAM-010"],[2,"2C","FAM-011"],[2,"2C","FAM-012"],[2,"2C","FAM-013"],[3,"1C","FAM-014"],[3,"1C","FAM-015"],[3,"2C","FAM-016"],[3,"2C","FAM-017"],[4,"1C","FAM-018"],[4,"1C","FAM-019"],[4,"2C","FAM-020"],[4,"2C","FAM-021"],[5,"A","FAM-022"],[5,"1C",null,"Especialidad I"],[5,"1C","FAM-023"],[5,"2C",null,"Optativa"],[5,"2C",null,"Especialidad II"],[5,"OPT","FAM-024"],[5,"OPT","FAM-025"]]}]},{"id":"lf","nombre":"Licenciatura en Física","corto":"Física","tipo":"Licenciaturas","planes":[{"id":"2010","nombre":"Plan 2010","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-f%C3%ADsica/","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-004"],[1,"1C","FAM-002"],[1,"1C","FAM-003"],[1,"2C","FAM-026"],[1,"2C","FAM-007"],[1,"2C","FAM-006"],[2,"1C","FAM-027"],[2,"1C","FAM-028"],[2,"1C","FAM-029"],[2,"1C","FAM-009"],[2,"2C","FAM-030"],[2,"2C","FAM-031"],[2,"2C","FAM-032"],[3,"1C","FAM-033"],[3,"1C","FAM-034"],[3,"1C","FAM-035"],[3,"1C","FAM-036"],[3,"2C","FAM-037"],[3,"2C","FAM-038"],[3,"2C","FAM-039"],[4,"1C","FAM-040"],[4,"1C","FAM-041"],[4,"1C","FAM-042"],[4,"2C","FAM-043"],[4,"2C","FAM-044"],[4,"2C",null,"Especialidad I"],[5,"A","FAM-022"],[5,"1C","FAM-045"],[5,"1C",null,"Especialidad II"],[5,"2C","FAM-046"]]}]},{"id":"la","nombre":"Licenciatura en Astronomía","corto":"Astro.","tipo":"Licenciaturas","planes":[{"id":"2023","nombre":"Plan 2023","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-astronom%C3%ADa/","nota":"Rige para todos desde 2027. Título intermedio a los 3 años: Técnico/a Universitario/a en Astronomía.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-004"],[1,"1C","FAM-003"],[1,"1C","FAM-002"],[1,"1C","FAM-047"],[1,"2C","FAM-026"],[1,"2C","FAM-007"],[1,"2C","FAM-006"],[2,"1C","FAM-009"],[2,"1C","FAM-028"],[2,"1C","FAM-029"],[2,"1C","FAM-048"],[2,"2C","FAM-031"],[2,"2C","FAM-030"],[2,"2C","FAM-049"],[2,"2C","FAM-050"],[3,"1C","FAM-035"],[3,"1C","FAM-051"],[3,"1C","FAM-052"],[3,"1C","FAM-036"],[3,"2C","FAM-038"],[3,"2C","FAM-037"],[3,"2C","FAM-053"],[4,"1C","FAM-054"],[4,"1C","FAM-055"],[4,"1C","FAM-056"],[4,"2C","FAM-057"],[4,"2C","FAM-058"],[4,"2C","FAM-059"],[5,"A","FAM-022"],[5,"1C",null,"Especialidad I"],[5,"1C","FAM-060"],[5,"2C",null,"Especialidad II"],[5,"2C","FAM-061"]]},{"id":"2013","nombre":"Plan 2013","estado":"en extinción","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-astronom%C3%ADa/","nota":"El plan se fue reemplazando año a año y 2026 es el último en que se dicta 5° año. FaMAF no publica el listado de materias de este plan en la web, por eso está pendiente de cargar.","pendiente":true,"cursos":[]}]},{"id":"lcc","nombre":"Licenciatura en Ciencias de la Computación","corto":"Computación","tipo":"Licenciaturas","planes":[{"id":"2026","nombre":"Plan 2026","estado":"nuevo","sincorr":true,"fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-ciencias-de-la-computaci%C3%B3n/","nota":"Plan nuevo, vigente desde 2026 (aprobado por RHCD-2024-196 y RHCS-2025-1673). Quien no haya cursado materias de 4° o 5° año pasa a este plan.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-062"],[1,"1C","FAM-063"],[1,"1C","FAM-064"],[1,"2C","FAM-065"],[1,"2C","FAM-066"],[1,"2C","FAM-067"],[2,"1C","FAM-068"],[2,"1C","FAM-069"],[2,"1C","FAM-070"],[2,"2C","FAM-071"],[2,"2C","FAM-072"],[2,"2C","FAM-073"],[3,"1C","FAM-074"],[3,"1C","FAM-075"],[3,"1C","FAM-076"],[3,"2C","FAM-077"],[3,"2C","FAM-078"],[3,"2C","FAM-079"],[4,"1C","FAM-080"],[4,"1C","FAM-081"],[4,"1C","FAM-082"],[4,"2C","FAM-025"],[4,"2C","FAM-083"],[5,"A","FAM-022"],[5,"1C","FAM-084"],[5,"1C",null,"Optativa I"],[5,"2C","FAM-085"],[5,"2C",null,"Optativa II"]]},{"id":"2002","nombre":"Plan 2002","estado":"transición","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-ciencias-de-la-computaci%C3%B3n/","corr":"https://famaf.unc.edu.ar/documents/6056/LCC_638.pdf","nota":"Sigue vigente durante 3 años desde que empezó el plan nuevo, para quienes ya cursaban 4° o 5° año. No es el plan de ingresantes. Física, Modelos y Simulación y la optativa de 120 h equivalen a Optativa I u Optativa II del plan nuevo.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-064"],[1,"1C","FAM-003"],[1,"1C","FAM-062"],[1,"2C","FAM-067"],[1,"2C","FAM-086"],[1,"2C","FAM-007"],[2,"1C","FAM-070"],[2,"1C","FAM-069"],[2,"1C","FAM-068"],[2,"2C","FAM-072"],[2,"2C","FAM-071"],[2,"2C","FAM-073"],[3,"1C","FAM-076"],[3,"1C","FAM-074"],[3,"1C","FAM-075"],[3,"2C","FAM-079"],[3,"2C","FAM-077"],[3,"2C","FAM-083"],[4,"1C","FAM-080"],[4,"1C","FAM-087"],[4,"2C","FAM-088"],[4,"2C","FAM-025"],[5,"A","FAM-022"],[5,"1C","FAM-085"],[5,"1C","FAM-084"],[5,"2C",null,"Optativa"],[5,"OPT","FAM-089"]]}]},{"id":"lma","nombre":"Licenciatura en Matemática Aplicada","corto":"Mat. Aplicada","tipo":"Licenciaturas","planes":[{"id":"2020","nombre":"Plan 2020","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-matem%C3%A1tica-aplicada/","corr":"https://famaf.unc.edu.ar/documents/6057/LMA_602.pdf","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-090"],[1,"1C","FAM-063"],[1,"1C","FAM-062"],[1,"2C","FAM-065"],[1,"2C","FAM-066"],[1,"2C","FAM-091"],[2,"1C","FAM-010"],[2,"1C","FAM-092"],[2,"1C","FAM-093"],[2,"2C","FAM-013"],[2,"2C","FAM-072"],[2,"2C","FAM-094"],[3,"1C","FAM-095"],[3,"1C","FAM-018"],[3,"1C","FAM-087"],[3,"2C","FAM-021"],[3,"2C","FAM-096"],[3,"2C","FAM-097"],[4,"1C","FAM-098"],[4,"1C","FAM-099"],[4,"1C","FAM-075"],[4,"2C","FAM-100"],[4,"2C",null,"Optativa I"],[4,"2C","FAM-024"],[5,"A","FAM-022"],[5,"1C","FAM-101"],[5,"1C",null,"Optativa II"],[5,"2C","FAM-102"],[5,"2C",null,"Optativa III"]]}]},{"id":"lhm","nombre":"Licenciatura en Hidrometeorología","corto":"Hidromet.","tipo":"Licenciaturas","planes":[{"id":"unico","nombre":"Plan vigente","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/licenciatura-en-hidrometeorolog%C3%ADa/","nota":"La web de FaMAF no indica el año del plan. Varias materias se dictan en FCEFyN y en el Instituto Gulich.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-103"],[1,"1C","FAM-104"],[1,"1C","FAM-003"],[1,"2C","FAM-065"],[1,"2C","FAM-007"],[1,"2C","FAM-105"],[1,"2C","FAM-091"],[2,"1C","FAM-072"],[2,"1C","FAM-093"],[2,"1C","FAM-106"],[2,"1C","FAM-009"],[2,"2C","FAM-107"],[2,"2C","FAM-082"],[2,"2C","FAM-058"],[2,"2C","FAM-027"],[3,"1C","FAM-108"],[3,"1C","FAM-109"],[3,"1C","FAM-110"],[3,"2C","FAM-111"],[3,"2C","FAM-112"],[3,"2C","FAM-113"],[3,"2C","FAM-114"],[4,"1C","FAM-115"],[4,"1C","FAM-116"],[4,"1C","FAM-117"],[4,"1C","FAM-118"],[4,"2C","FAM-119"],[4,"2C","FAM-120"],[4,"2C","FAM-121"],[4,"2C","FAM-122"],[5,"1C","FAM-123"],[5,"1C","FAM-124"],[5,"2C","FAM-022"],[5,"OPT",null,"Optativa I"],[5,"OPT",null,"Optativa II"]]}]},{"id":"pm","nombre":"Profesorado en Matemática","corto":"Prof. Mat.","tipo":"Profesorados","planes":[{"id":"1998","nombre":"Plan 1998","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/profesorado-en-matem%C3%A1tica/","nota":"Las materias del profesorado se agrupan como optativas cuando FaMAF no les asigna cuatrimestre.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-002"],[1,"1C","FAM-003"],[1,"2C","FAM-007"],[1,"2C","FAM-006"],[2,"1C","FAM-125"],[2,"1C","FAM-009"],[2,"1C","FAM-126"],[2,"2C","FAM-127"],[2,"2C","FAM-128"],[2,"2C","FAM-129"],[3,"A","FAM-130"],[3,"1C","FAM-131"],[3,"1C","FAM-132"],[3,"2C","FAM-133"],[3,"2C","FAM-134"],[4,"A","FAM-135"],[4,"A","FAM-136"],[4,"1C","FAM-137"],[4,"1C","FAM-138"],[4,"OPT","FAM-139"],[4,"OPT","FAM-097"],[4,"OPT","FAM-071"],[4,"OPT","FAM-140"],[4,"OPT","FAM-012"],[4,"OPT","FAM-141"]]}]},{"id":"pf","nombre":"Profesorado en Física","corto":"Prof. Física","tipo":"Profesorados","planes":[{"id":"1998","nombre":"Plan 1998","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/profesorado-en-f%C3%ADsica/","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-003"],[1,"1C","FAM-004"],[1,"1C","FAM-002"],[1,"2C","FAM-007"],[1,"2C","FAM-006"],[1,"2C","FAM-026"],[2,"1C","FAM-028"],[2,"1C","FAM-142"],[2,"1C","FAM-126"],[2,"2C","FAM-030"],[2,"2C","FAM-128"],[3,"A","FAM-143"],[3,"1C","FAM-132"],[3,"1C","FAM-033"],[3,"2C","FAM-139"],[3,"2C","FAM-133"],[4,"A","FAM-144"],[4,"A","FAM-136"],[4,"1C","FAM-145"]]}]},{"id":"an","nombre":"Analista en Computación","corto":"Analista","tipo":"Títulos intermedios y tecnicaturas","planes":[{"id":"2026","nombre":"Plan 2026","estado":"nuevo","sincorr":true,"fuente":"https://famaf.unc.edu.ar/academica/grado/analista-en-computaci%C3%B3n/","nota":"Primeros 3 años de la Licenciatura en Ciencias de la Computación (Plan 2026).","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-062"],[1,"1C","FAM-063"],[1,"1C","FAM-064"],[1,"2C","FAM-065"],[1,"2C","FAM-066"],[1,"2C","FAM-067"],[2,"1C","FAM-068"],[2,"1C","FAM-069"],[2,"1C","FAM-070"],[2,"2C","FAM-071"],[2,"2C","FAM-072"],[2,"2C","FAM-073"],[3,"1C","FAM-074"],[3,"1C","FAM-075"],[3,"1C","FAM-076"],[3,"2C","FAM-077"],[3,"2C","FAM-078"],[3,"2C","FAM-079"]]},{"id":"2002","nombre":"Plan 2002","estado":"transición","fuente":"https://famaf.unc.edu.ar/academica/grado/analista-en-computaci%C3%B3n/","corr":"https://famaf.unc.edu.ar/documents/6056/LCC_638.pdf","nota":"Primeros 3 años de la Licenciatura en Ciencias de la Computación (Plan 2002), vigente durante la transición. No es el plan de ingresantes.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-064"],[1,"1C","FAM-003"],[1,"1C","FAM-062"],[1,"2C","FAM-067"],[1,"2C","FAM-086"],[1,"2C","FAM-007"],[2,"1C","FAM-070"],[2,"1C","FAM-069"],[2,"1C","FAM-068"],[2,"2C","FAM-072"],[2,"2C","FAM-071"],[2,"2C","FAM-073"],[3,"1C","FAM-076"],[3,"1C","FAM-074"],[3,"1C","FAM-075"],[3,"2C","FAM-079"],[3,"2C","FAM-077"],[3,"2C","FAM-083"]]}]},{"id":"tma","nombre":"Tecnicatura Universitaria en Matemática Aplicada","corto":"Tec. Mat. Aplicada","tipo":"Títulos intermedios y tecnicaturas","planes":[{"id":"2020","nombre":"Plan 2020","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/tecnicatura-universitaria-en-matem%C3%A1tica-aplicada/","nota":"Primeros 3 años de la Licenciatura en Matemática Aplicada.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-090"],[1,"1C","FAM-063"],[1,"1C","FAM-062"],[1,"2C","FAM-065"],[1,"2C","FAM-066"],[1,"2C","FAM-091"],[2,"1C","FAM-010"],[2,"1C","FAM-092"],[2,"1C","FAM-093"],[2,"2C","FAM-013"],[2,"2C","FAM-072"],[2,"2C","FAM-094"],[3,"1C","FAM-095"],[3,"1C","FAM-018"],[3,"1C","FAM-087"],[3,"2C","FAM-021"],[3,"2C","FAM-096"],[3,"2C","FAM-097"]]}]},{"id":"tas","nombre":"Tecnicatura Universitaria en Astronomía","corto":"Tec. Astronomía","tipo":"Títulos intermedios y tecnicaturas","planes":[{"id":"2023","nombre":"Plan 2023","estado":"vigente","fuente":"https://famaf.unc.edu.ar/academica/grado/tecnicatura-universitaria-en-astronom%C3%ADa/","nota":"Primeros 3 años de la Licenciatura en Astronomía.","cursos":[[0,"N","FAM-001"],[1,"1C","FAM-004"],[1,"1C","FAM-003"],[1,"1C","FAM-002"],[1,"1C","FAM-047"],[1,"2C","FAM-026"],[1,"2C","FAM-007"],[1,"2C","FAM-006"],[2,"1C","FAM-009"],[2,"1C","FAM-028"],[2,"1C","FAM-029"],[2,"1C","FAM-048"],[2,"2C","FAM-031"],[2,"2C","FAM-030"],[2,"2C","FAM-049"],[2,"2C","FAM-050"],[3,"1C","FAM-035"],[3,"1C","FAM-051"],[3,"1C","FAM-052"],[3,"1C","FAM-036"],[3,"2C","FAM-038"],[3,"2C","FAM-037"],[3,"2C","FAM-053"]]},{"id":"2013","nombre":"Plan 2013","estado":"en extinción","fuente":"https://famaf.unc.edu.ar/academica/grado/tecnicatura-universitaria-en-astronom%C3%ADa/","pendiente":true,"nota":"Listado de materias no publicado en la web.","cursos":[]}]}],"materias":[{"c":"FAM-001","n":"Curso de Nivelación"},{"c":"FAM-002","n":"Álgebra I"},{"c":"FAM-003","n":"Análisis Matemático I"},{"c":"FAM-004","n":"Introducción a la Física"},{"c":"FAM-005","n":"Física General"},{"c":"FAM-006","n":"Álgebra II"},{"c":"FAM-007","n":"Análisis Matemático II"},{"c":"FAM-008","n":"Álgebra III"},{"c":"FAM-009","n":"Análisis Matemático III"},{"c":"FAM-010","n":"Análisis Numérico I"},{"c":"FAM-011","n":"Probabilidad"},{"c":"FAM-012","n":"Geometría Diferencial"},{"c":"FAM-013","n":"Análisis Numérico II"},{"c":"FAM-014","n":"Topología General"},{"c":"FAM-015","n":"Funciones Reales"},{"c":"FAM-016","n":"Estructuras Algebraicas"},{"c":"FAM-017","n":"Funciones Analíticas"},{"c":"FAM-018","n":"Ecuaciones Diferenciales I"},{"c":"FAM-019","n":"Geometría Superior"},{"c":"FAM-020","n":"Análisis Funcional"},{"c":"FAM-021","n":"Ecuaciones Diferenciales II"},{"c":"FAM-022","n":"Trabajo Especial"},{"c":"FAM-023","n":"Inferencia Estadística"},{"c":"FAM-024","n":"Optimización"},{"c":"FAM-025","n":"Lógica"},{"c":"FAM-026","n":"Física General I"},{"c":"FAM-027","n":"Métodos Numéricos"},{"c":"FAM-028","n":"Física General II"},{"c":"FAM-029","n":"Física Experimental I"},{"c":"FAM-030","n":"Física General III"},{"c":"FAM-031","n":"Métodos Matemáticos de la Física I"},{"c":"FAM-032","n":"Física Experimental II"},{"c":"FAM-033","n":"Física General IV"},{"c":"FAM-034","n":"Física Experimental III"},{"c":"FAM-035","n":"Electromagnetismo I"},{"c":"FAM-036","n":"Métodos Matemáticos de la Física II"},{"c":"FAM-037","n":"Mecánica"},{"c":"FAM-038","n":"Electromagnetismo II"},{"c":"FAM-039","n":"Física Experimental IV"},{"c":"FAM-040","n":"Mecánica Cuántica I"},{"c":"FAM-041","n":"Termodinámica y Mecánica Estadística I"},{"c":"FAM-042","n":"Física Experimental V"},{"c":"FAM-043","n":"Termodinámica y Mecánica Estadística II"},{"c":"FAM-044","n":"Mecánica Cuántica II"},{"c":"FAM-045","n":"Física del Estado Sólido"},{"c":"FAM-046","n":"Física Contemporánea"},{"c":"FAM-047","n":"Seminarios Astronómicos"},{"c":"FAM-048","n":"Astronomía de Posición y Métodos Numéricos"},{"c":"FAM-049","n":"Laboratorio de Termodinámica y Electromagnetismo"},{"c":"FAM-050","n":"Introducción a la Astrofísica"},{"c":"FAM-051","n":"Óptica Astronómica"},{"c":"FAM-052","n":"Laboratorio de Óptica Astronómica"},{"c":"FAM-053","n":"Astronomía Observacional y Reducción de Datos"},{"c":"FAM-054","n":"Elementos de Relatividad General"},{"c":"FAM-055","n":"Astrofísica General"},{"c":"FAM-056","n":"Mecánica Celeste"},{"c":"FAM-057","n":"Elementos de Mecánica Cuántica"},{"c":"FAM-058","n":"Mecánica de Fluidos"},{"c":"FAM-059","n":"Introducción a la Astronomía Galáctica y Extragaláctica"},{"c":"FAM-060","n":"Seminario I"},{"c":"FAM-061","n":"Seminario II"},{"c":"FAM-062","n":"Matemática Discreta I"},{"c":"FAM-063","n":"Cálculo I"},{"c":"FAM-064","n":"Introducción a los Algoritmos"},{"c":"FAM-065","n":"Álgebra Lineal"},{"c":"FAM-066","n":"Cálculo II"},{"c":"FAM-067","n":"Algoritmos y Estructuras de Datos I"},{"c":"FAM-068","n":"Análisis Numérico"},{"c":"FAM-069","n":"Algoritmos y Estructuras de Datos II"},{"c":"FAM-070","n":"Organización del Computador"},{"c":"FAM-071","n":"Introducción a la Lógica y la Computación"},{"c":"FAM-072","n":"Probabilidad y Estadística"},{"c":"FAM-073","n":"Sistemas Operativos"},{"c":"FAM-074","n":"Paradigmas de Programación"},{"c":"FAM-075","n":"Matemática Discreta II"},{"c":"FAM-076","n":"Redes y Sistemas Distribuidos"},{"c":"FAM-077","n":"Bases de Datos"},{"c":"FAM-078","n":"Computación y Sociedad"},{"c":"FAM-079","n":"Ingeniería del Software I"},{"c":"FAM-080","n":"Lenguajes Formales y Computabilidad"},{"c":"FAM-081","n":"Inteligencia Artificial"},{"c":"FAM-082","n":"Inglés"},{"c":"FAM-083","n":"Arquitectura de Computadoras"},{"c":"FAM-084","n":"Ingeniería del Software II"},{"c":"FAM-085","n":"Lenguajes y Compiladores"},{"c":"FAM-086","n":"Álgebra"},{"c":"FAM-087","n":"Modelos y Simulación"},{"c":"FAM-088","n":"Física"},{"c":"FAM-089","n":"Álgebra Lineal Numérica"},{"c":"FAM-090","n":"Algoritmos y Programación"},{"c":"FAM-091","n":"Física I"},{"c":"FAM-092","n":"Cálculo Vectorial"},{"c":"FAM-093","n":"Física II"},{"c":"FAM-094","n":"Funciones Complejas"},{"c":"FAM-095","n":"Algoritmos y Estructura de Datos"},{"c":"FAM-096","n":"Análisis Numérico III"},{"c":"FAM-097","n":"Matemática Financiera"},{"c":"FAM-098","n":"Investigación de Operaciones"},{"c":"FAM-099","n":"Ciencia de Datos"},{"c":"FAM-100","n":"Sistemas de Control"},{"c":"FAM-101","n":"Modelos de Programación"},{"c":"FAM-102","n":"Gestión de Proyectos"},{"c":"FAM-103","n":"Introducción a la Atmósfera"},{"c":"FAM-104","n":"Química General"},{"c":"FAM-105","n":"Instrumental y Prácticas de Laboratorio I"},{"c":"FAM-106","n":"Hidrometeorología I"},{"c":"FAM-107","n":"Física III"},{"c":"FAM-108","n":"Hidrología y Procesos Hidráulicos"},{"c":"FAM-109","n":"Termodinámica de la Atmósfera"},{"c":"FAM-110","n":"Informática"},{"c":"FAM-111","n":"Hidrometeorología II"},{"c":"FAM-112","n":"Instrumental y Prácticas de Laboratorio II"},{"c":"FAM-113","n":"Dinámica de la Atmósfera I"},{"c":"FAM-114","n":"Análisis de Series Temporales"},{"c":"FAM-115","n":"Sistemas de Alerta Hidrometeorológicos"},{"c":"FAM-116","n":"Meteorología Sinóptica"},{"c":"FAM-117","n":"Introducción al Sensado Remoto"},{"c":"FAM-118","n":"Modelos Hidrológicos"},{"c":"FAM-119","n":"Química de la Atmósfera"},{"c":"FAM-120","n":"Climatología"},{"c":"FAM-121","n":"Modelado Numérico de Procesos Hidrometeorológicos"},{"c":"FAM-122","n":"Sensores Remotos y SIG"},{"c":"FAM-123","n":"Variabilidad y Cambio Climático"},{"c":"FAM-124","n":"Dinámica de la Atmósfera II"},{"c":"FAM-125","n":"Complementos de Álgebra Lineal"},{"c":"FAM-126","n":"Psicología del Aprendizaje"},{"c":"FAM-127","n":"Elementos de Física"},{"c":"FAM-128","n":"Pedagogía"},{"c":"FAM-129","n":"Geometría I"},{"c":"FAM-130","n":"Didáctica Especial y Taller de Matemática"},{"c":"FAM-131","n":"Geometría II"},{"c":"FAM-132","n":"Computación"},{"c":"FAM-133","n":"Introducción a Probabilidad y Estadística"},{"c":"FAM-134","n":"Elementos de Funciones Complejas"},{"c":"FAM-135","n":"Metodología y Práctica de la Enseñanza (Matemática)"},{"c":"FAM-136","n":"Seminario Formador de Formadores"},{"c":"FAM-137","n":"Elementos de Topología"},{"c":"FAM-138","n":"Elementos de Funciones Reales"},{"c":"FAM-139","n":"Mecánica Clásica"},{"c":"FAM-140","n":"Historia de la Matemática"},{"c":"FAM-141","n":"Abordaje STEAM y Modelización Matemática en Educación"},{"c":"FAM-142","n":"Complementos de Análisis Matemático"},{"c":"FAM-143","n":"Didáctica Especial y Taller de Física"},{"c":"FAM-144","n":"Metodología y Práctica de la Enseñanza (Física)"},{"c":"FAM-145","n":"Física Moderna"}],"equiv":[["FAM-003","FAM-063"],["FAM-086","FAM-065"],["FAM-007","FAM-066"]]};
const LOGOS={unc:"/img/logo-abm-famaf-oficial.png",famaf:"/img/logo-abm-famaf.png"};
/* =============================================================================== */
const TIPOS=[["Resúmenes","doc","Resúmenes y apuntes de clase"],["Parciales y finales","exam","Exámenes de años anteriores"],["Prácticos y guías","pen","Guías resueltas y prácticos"],["Libros y teóricos","book","Libros, teóricos y bibliografía"]];
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const CUATL={"1C":"1° cuatrimestre","2C":"2° cuatrimestre","A":"Anual","OPT":"Optativas y sin cuatrimestre","N":"Nivelación"};
const ESTADO={vigente:["Vigente","ok"],nuevo:["Plan nuevo","ok"],"transición":["Vigente en transición","warn"],"en extinción":["En extinción","warn"]};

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
  m.eq=[];
});
DATA.equiv.forEach(([a,b])=>{MAT[a].eq.push(b);MAT[b].eq.push(a)});
const aYear=a=>a===0?"Nivelación":a+"° año";
const planOf=(cid,pid)=>CAR[cid].planes.find(p=>p.id===pid);
let favs=new Set(store.get("favs",[]));
const F={q:"",car:"",plan:"",a:"",cu:"",fav:false};

/* ---- iconos, navegación y estructura ---- */
const P={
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
const NAV=[["inicio","Inicio","home"],["apunteca","Apuntes","book"],["planes","Planes de estudio","layers"],["agenda","Agenda","cal"],["subir","Subir un apunte","upload"],["acerca","Acerca","info"]];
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
function matches(m){
  const toks=norm(F.q).split(/\s+/).filter(Boolean);
  let score=0;
  for(const t of toks){
    if(m.h.startsWith(t)||m.h.includes(" "+t)){score+=3}else if(m.h.includes(t)){score+=2}else if(m.hc.includes(t)){score+=1}else return null;
  }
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
  view.innerHTML=`${back("#inicio","Inicio")}<h1>Apuntes de FaMAF</h1><p class="lead">Buscá tu materia y entrá a su carpeta de resúmenes, parciales, prácticos y libros. Todo lo arma la gente de la facu.</p>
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
    $("#list").innerHTML=r.length?r.map(cardHTML).join(""):F.fav&&!favs.size?`<div class="empty" style="grid-column:1/-1"><b>Todavía no guardaste materias.</b><p class="lead" style="margin:6px auto 0">Tocá la estrella de una materia y la vas a tener siempre a mano acá y en el inicio.</p></div>`:`<div class="empty" style="grid-column:1/-1"><b>No encontramos esa materia.</b><p class="lead" style="margin:6px auto 12px">Probá con menos palabras, sacá algún filtro, o buscá por sigla (por ejemplo “ayed”).</p><button class="btn ghost" id="clear2">Limpiar filtros</button></div>`;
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
function viewMateria(code){
  const m=MAT[code];
  if(!m){view.innerHTML=`<div class="empty"><b>Esa materia no existe.</b><p><a href="#apunteca">Volver al buscador</a></p></div>`;return}
  const byCar={};m.uso.forEach(u=>(byCar[u.car]=byCar[u.car]||[]).push(u));
  const uses=Object.entries(byCar).map(([cid,us])=>us.map(u=>{const p=planOf(cid,u.plan);return `<li><a href="#planes/${cid}/${u.plan}"><b>${esc(CAR[cid].nombre)}</b></a><span class="tag">${esc(p.nombre)}</span><span class="tag">${u.q==="OPT"?"Optativa":esc(aYear(u.a))+(u.q==="N"?"":" · "+u.q)}</span></li>`}).join("")).join("");
  const eq=m.eq.map(c=>`<a class="tag" href="#apunteca/${c}">${esc(MAT[c].n)}</a>`).join(" ");
  const f=favs.has(code);
  view.innerHTML=`${back("#apunteca","Apuntes")}
  <span class="code">${m.c}</span><h1>${esc(m.n)}</h1>
  <div class="frow" style="margin:8px 0 16px"><a class="btn" href="#subir/${m.c}">${ic(P.upload,' width="18" height="18"')} Subir un apunte</a><button class="btn ghost" id="favb" aria-pressed="${f}"><svg viewBox="0 0 24 24" width="18" height="18" fill="${f?"currentColor":"none"}" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>${f?"Guardada":"Guardar"}</button></div>
  <div class="panel"><h2>Material</h2><div class="kinds">${TIPOS.map(([t,i,d])=>{const h=folderHref(m.c,t);return h?`<a class="kind" href="${h}" target="_blank" rel="noopener"><span class="i">${ic(P[i])}</span><span><b>${t}</b><small>${d}</small></span></a>`:`<div class="kind off"><span class="i">${ic(P[i])}</span><span><b>${t}</b><small>Todavía sin carpeta</small></span></div>`}).join("")}</div>
  ${!FOLD_OK||CFG.FOLDERS[m.c]||Object.keys(CFG.FOLDERS).some(k=>k.startsWith(m.c))?"":`<p class="hint">Esta materia todavía no tiene carpeta. Si tenés algo, <a href="#subir/${m.c}">subilo</a> y lo ordenamos.</p>`}</div>
  <div class="panel"><h2>Dónde se cursa</h2><ul class="uses">${uses}</ul>${eq?`<p class="hint" style="margin-top:12px">Equivale en otro plan a: ${eq}</p>`:""}</div>`;
  $("#favb").onclick=e=>{favs.has(code)?favs.delete(code):favs.add(code);store.set("favs",[...favs]);viewMateria(code)};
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
  ${p.pendiente?"":`<div class="years" id="yrs"></div>`}
  <p class="hint" style="margin-top:14px">Fuente: <a href="${p.fuente}" target="_blank" rel="noopener">página oficial de la carrera</a>${p.corr?` · <a href="${p.corr}" target="_blank" rel="noopener">correlatividades (PDF oficial)</a>`:""}.${p.sincorr?" Las correlatividades de este plan todavía no están publicadas: consultá en Despacho de Alumnos de FaMAF.":" Las correlatividades las publica FaMAF en PDF aparte: consultá siempre la versión vigente."}</p>`;
  $("#pcar").onchange=e=>navigate("/planes/"+e.target.value+"/");
  const ps=$("#pplan");if(ps)ps.onchange=e=>navigate("/planes/"+PSEL.car+"/"+e.target.value+"/");
  if(p.pendiente)return;
  const by={};p.cursos.forEach(([a,q,code,b])=>{((by[a]=by[a]||{})[q]=by[a][q]||[]).push({code,b})});
  const order=["N","1C","2C","A","OPT"];
  $("#yrs").innerHTML=Object.keys(by).map(Number).sort((x,y)=>x-y).map(a=>`<section class="year"><h3>${aYear(a)}</h3>${order.filter(q=>by[a][q]).map(q=>`${a===0?"":`<div class="cuat">${CUATL[q]}</div>`}${by[a][q].map(({code,b})=>code?`<a class="sub" href="#apunteca/${code}">${esc(MAT[code].n)}</a>`:`<span class="sub block">${esc(b)} <small>(a elección)</small></span>`).join("")}`).join("")}</section>`).join("");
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
      $("#sform").reset();say("¡Gracias por sumarte! Recibimos tus datos y te escribimos pronto por WhatsApp.","ok");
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
      $("#form").reset();fillMat();say("¡Listo! Lo recibimos y lo revisamos pronto. Gracias por sumar.","ok");
    }catch(err){say("No pudimos enviarlo. Probá de nuevo en un rato o escribinos por Instagram.","err")}
    sending=false;$("#sbtn").disabled=!CFG.APU_URL;
  };
}
const fechaLarga=iso=>{const m=/^(\d{4})-(\d{2})/.exec(iso||"");const M=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];return m?`${M[+m[2]-1]} de ${m[1]}`:esc(iso||"")};
function viewAcerca(){
  view.innerHTML=`${back("#inicio","Inicio")}<h1>Agrupación Bialet Massé</h1>
  <p class="lead">Somos la agrupación estudiantil reformista que armó la Apunteca de FaMAF.</p>
  <div class="about"><div>
  <section><h2>Somos reformistas</h2><p>Venimos de la tradición de la Reforma Universitaria de 1918, que nació en Córdoba. Creemos en la excelencia académica, asumimos la responsabilidad de representar a los estudiantes en el Centro y en los Consejos, y pensamos que la universidad tiene que devolverle a la sociedad lo que aprende: con ciencia, tecnología y extensión.</p></section>
  <section><h2>Qué es la Apunteca</h2><p>Un lugar para que los apuntes de FaMAF no se pierdan en chats y pendrives. Cada materia tiene su carpeta con resúmenes, parciales y finales, prácticos y libros.</p></section>
  <section><h2>Cómo sumar material</h2><p>Entrá a <a href="#subir">Subir un apunte</a>, elegí tu materia y mandá los archivos. Un moderador los revisa antes de publicarlos.</p></section>
  <section><h2>Si estás en el ingreso</h2><p>Sumate al grupo de WhatsApp “INGRESO FAMAF 2027 ABM” y seguinos en <a href="https://instagram.com/abm_famaf" target="_blank" rel="noopener">@abm_famaf</a>. En el <a href="#apunteca/FAM-001">Curso de Nivelación</a> tenés material para arrancar.</p></section>
  <section><h2>Material de la comunidad</h2><p>Casi todo el material lo aportan estudiantes. Lo recopilamos y lo ordenamos por materia y tipo; el mérito es de quienes lo hicieron. <small class="hint">Parte viene de <a href="https://github.com/FAMAF-resources" target="_blank" rel="noopener">FAMAF-resources</a> (licencia MIT).</small></p></section>
  <section><h2>Tipografía</h2><p>Los títulos usan <a href="https://pampatype.com/reforma" target="_blank" rel="noopener">Reforma</a>, la tipografía que la UNC encargó a PampaType (diseño de Alejandro Lo Celso) por el centenario de la Reforma Universitaria. Licencia <a href="https://creativecommons.org/licenses/by-nd/4.0/deed.es" target="_blank" rel="noopener">CC BY-ND 4.0</a>.</p></section>
  <section><h2>Sobre los datos</h2><p>Los planes de estudio salen de famaf.unc.edu.ar (relevados en ${fechaLarga(DATA.actualizado)}). Computación tiene dos planes en transición y Astronomía también. Si ves algo mal, avisanos.</p></section>
  </div>
  <aside><div class="lg"><img src="${LOGOS.famaf}" alt="ABM FaMAF" width="737" height="261"></div><h2>Encontranos</h2>
  <a class="row" href="${SUMATE}"><span><b>Sumate a la agrupación</b><small>Dejanos tus datos y te contamos cómo participar</small></span>${ic(P.next,' class="arr"')}</a>
  <a class="row" href="https://instagram.com/abm_famaf" target="_blank" rel="noopener"><span><b>@abm_famaf</b><small>Instagram</small></span>${ic(P.next,' class="arr"')}</a>
  <a class="row" href="#subir"><span><b>Subir un apunte</b><small>Compartí tu material</small></span>${ic(P.next,' class="arr"')}</a></aside></div>`;
}

let AG=null,AGERR=false,HROT=0;
const MESES=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const DIAS=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const okUrl=u=>/^https:\/\//i.test(u||"")?u:"";
function novHTML(list){return list.map(n=>`<div class="novc"><div class="em">${ic(P.bell)}</div><div><b>${esc(n.t)}</b>${n.x?`<p>${esc(n.x)}</p>`:""}${okUrl(n.u)?`<a class="btn sm" href="${esc(okUrl(n.u))}" target="_blank" rel="noopener">${esc(n.b||"Ver más")}</a>`:""}</div></div>`).join("")}
function calLink(e){
  const f=e.f.replace(/-/g,"");let dates=f+"/"+f;
  if(e.ff){const [y,m,d]=e.ff.split("-").map(Number),n=new Date(Date.UTC(y,m-1,d+1));dates=f+"/"+n.toISOString().slice(0,10).replace(/-/g,"")}
  if(/^\d{1,2}:\d{2}$/.test(e.h)){const [h,m]=e.h.split(":").map(Number),p=n=>String(n).padStart(2,"0");dates=f+"T"+p(h)+p(m)+"00/"+f+"T"+p(Math.min(h+1,23))+p(m)+"00"}
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(e.t)+"&dates="+dates+"&location="+encodeURIComponent(e.l||"")+"&ctz=America/Argentina/Cordoba";
}
const rango=e=>{const a=e.f.split("-").map(Number),b=e.ff.split("-").map(Number);return `Del ${a[2]} ${a[1]===b[1]?"":MESES[a[1]-1]+" "}al ${b[2]} ${MESES[b[1]-1]}`};
const evHTML=e=>{const [y,m,d]=e.f.split("-").map(Number),dt=new Date(y,m-1,d);
  return `<div class="ev${e.p===1?" fix":""}"><div class="db"><b>${d}</b><small>${MESES[m-1]}</small></div><div><h3>${esc(e.t)}</h3><div class="meta">${e.p===1?`<span class="tag">Destacado</span>`:""}<span>${e.ff?rango(e):DIAS[dt.getDay()]}${e.h?" · "+esc(e.h)+" h":""}${e.l?" · "+esc(e.l):""}</span></div><div class="acts">${okUrl(e.u)?`<a href="${esc(okUrl(e.u))}" target="_blank" rel="noopener">Más info</a>`:""}<a href="${esc(calLink(e))}" target="_blank" rel="noopener">Agregar al calendario</a></div></div></div>`};
function viewAgenda(){
  let body;
  if(AGERR||!CFG.APU_URL)body=`<div class="empty"><b>No pudimos cargar la agenda.</b><p class="lead" style="margin:6px auto">Probá de nuevo en un rato.</p></div>`;
  else if(!AG)body=`<div class="skel"></div>`;
  else{
    const nov=AG.novedades.length?`<div class="nov">${novHTML(AG.novedades)}</div>`:"";
    const evs=AG.eventos.length?`<div class="evl">${[...AG.eventos.filter(e=>e.p===1),...AG.eventos.filter(e=>e.p!==1)].map(evHTML).join("")}</div>`
      :`<div class="empty"><b>Todavía no hay eventos cargados.</b><p class="lead" style="margin:6px auto">Cuando haya charlas, inscripciones o fechas importantes las vas a ver acá.</p></div>`;
    body=nov+`<h2>Próximos eventos</h2>`+evs;
  }
  view.innerHTML=`${back("#inicio","Inicio")}<h1>Agenda</h1><p class="lead">Charlas, inscripciones y fechas que te pueden servir.</p>${body}`;
}
async function loadAgenda(){
  if(!CFG.APU_URL)return;
  const hoy=(()=>{const n=new Date(),p=x=>String(x).padStart(2,"0");return n.getFullYear()+"-"+p(n.getMonth()+1)+"-"+p(n.getDate())})();
  let fijos=[];
  try{const r=await fetch("/data/agenda.json");if(r.ok)fijos=((await r.json()).eventos||[]).filter(e=>(e.ff||e.f)>=hoy)}catch(e){}
  try{const r=await fetch(CFG.APU_URL+"?action=agenda");const j=await r.json();AG={eventos:j.eventos||[],novedades:j.novedades||[]}}catch(e){AGERR=!fijos.length;AG={eventos:[],novedades:[]}}
  if(AG){const ya=new Set(AG.eventos.map(e=>e.t+"|"+e.f));AG.eventos=AG.eventos.concat(fijos.filter(e=>!ya.has(e.t+"|"+e.f))).sort((a,b)=>(a.f+(a.h||""))<(b.f+(b.h||""))?-1:1)}
  const h=parsePath()[0]||"inicio";
  if(h==="agenda")viewAgenda();
  else if(!h||h==="inicio")fillHome();
}
function fillHome(){
  const nv=$("#hnov"),ev=$("#hev");if(!nv||!ev||!AG)return;
  const d=AG.novedades.filter(n=>n.d);
  nv.innerHTML=d.length?`<div class="blk"><h2 class="sec">Novedades</h2><div class="nov">${novHTML(d)}</div></div>`:"";
  clearInterval(HROT);
  const SL=3,fx=AG.eventos.filter(e=>e.p===1).slice(0,SL),pool=AG.eventos.filter(e=>e.p!==1).sort((a,b)=>(a.p||2)-(b.p||2)||(a.f<b.f?-1:1)),n=SL-fx.length;
  if(!fx.length&&!pool.length){ev.innerHTML="";return}
  const win=i=>pool.length<=n?pool:Array.from({length:n},(_,k)=>pool[(i+k)%pool.length]);
  ev.innerHTML=`<div class="blk"><h2 class="sec">Próximos eventos</h2><div class="evl">${fx.map(evHTML).join("")}${n>0?`<div class="evl rot" id="hrot">${win(0).map(evHTML).join("")}</div>`:""}</div><p style="margin:12px 0 0"><a href="#agenda"><b>Ver toda la agenda →</b></a></p></div>`;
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
  return DATA.materias.map(m=>{let sc=0;for(const t of toks){if(m.h.startsWith(t)||m.h.includes(" "+t))sc+=3;else if(m.h.includes(t))sc+=2;else if(m.hc.includes(t))sc+=1;else return null}return{m,sc}}).filter(Boolean).sort((x,y)=>y.sc-x.sc||x.m.n.localeCompare(y.m.n,"es")).slice(0,6);
}
function viewHome(){
  const nv=MAT["FAM-001"],hv=$("#homev");
  const row=(h,i,t,d)=>`<a class="row" href="${h}"><span class="ico">${ic(P[i])}</span><span><b>${t}</b><small>${d}</small></span>${ic(P.next,' class="arr"')}</a>`;
  hv.innerHTML=`<section class="hero manto"><div class="wrap">
    <img class="geo" src="/img/geo-silla.svg" alt="" width="520" height="460">
    <img class="hero-logo" src="${LOGOS.famaf}" alt="ABM FaMAF" width="737" height="261">
    <h1><span class="kick2">Apunteca FaMAF</span>Todos los apuntes de FaMAF, en un solo lugar</h1>
    <p>${Object.keys(MAT).length} materias de ${DATA.carreras.length} carreras, con carpetas de resúmenes, parciales, prácticos y libros que comparten los estudiantes.</p>
    <form class="hsearch" id="hform" role="search">${ic(P.search)}<input id="hq" type="search" autocomplete="off" placeholder="Buscá tu materia o su sigla" aria-label="Buscar materia"><div class="hres" id="hres" hidden></div></form>
    <div class="hero-cta"><a class="btn cta lg" href="#subir">${ic(P.upload,' width="20" height="20"')}<span>Subir un apunte</span></a><a class="btn ghostw lg" href="#apunteca">Ver todas las materias</a></div>
  </div></section>
  <div class="wrap hbody"><div id="hfav"></div><div id="hnov"></div>
    ${nv?`<div class="blk"><h2 class="sec">Para empezar</h2><a class="feat big" href="#apunteca/${nv.c}"><span class="ico">${ic(P.cap)}</span><div><span class="kick">Ingreso 2027</span><b>${esc(nv.n)}</b><small>Apuntes y parciales para todas las carreras de FaMAF</small></div>${ic(P.next,' class="go"')}</a></div>`:""}
    <div class="blk"><h2 class="sec">Explorá</h2><nav class="rows" aria-label="Secciones">
      ${row("#apunteca","book","Apuntes","Resúmenes, parciales y libros por materia")}
      ${row("#planes","layers","Planes de estudio","Materias de cada carrera, por año y cuatrimestre")}
      ${row("#agenda","cal","Agenda","Charlas, inscripciones y fechas importantes")}
      ${row("#acerca","info","Acerca","Qué es la Apunteca y quién la arma")}
    </nav></div>
    <div id="hev"></div>
  </div>
  <section class="org"><div class="wrap"><div class="orgbox manto"><img class="geo" src="/img/geo-lissajous.svg" alt="" width="440" height="440" loading="lazy">
    <div class="orgtxt"><h2>Hecha por estudiantes, desde la Agrupación Bialet Massé</h2>
    <p>Armamos la Apunteca para que el material de cada materia deje de perderse en chats y pendrives, y esté a mano de todos en FaMAF.</p>
    <div class="acts"><a class="btn cta lg" href="${SUMATE}"><span>Sumate a la agrupación</span></a><a class="btn ghostw lg" href="#acerca">Conocé a la Agrupación</a><a class="btn ghostw lg" href="https://instagram.com/abm_famaf" target="_blank" rel="noopener">@abm_famaf</a></div></div>
    <img class="olog" src="${LOGOS.famaf}" alt="ABM FaMAF" width="737" height="261" loading="lazy">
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
const TABS={inicio:viewHome,apunteca:viewApunteca,planes:viewPlanes,agenda:viewAgenda,subir:viewSubir,sumate:viewSumate,acerca:viewAcerca};
const SITE="https://abmfamaf.github.io";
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
const BASE="Apunteca FaMAF · ABM";
function viewNotFound(){view.innerHTML=`<div class="empty"><b>Esa página no existe.</b><p><a href="#inicio">Volver al inicio</a> o <a href="#apunteca">buscar una materia</a>.</p></div>`}
function metaFor(tab,a,b){
  const home={title:BASE,desc:"Apuntes, parciales y material de estudio de FaMAF-UNC, ordenados por materia. Hecho por la Agrupación Bialet Massé.",path:"/"};
  if(tab==="inicio")return home;
  const crumb=[["Inicio","/"]];
  if(tab==="apunteca"){
    if(a&&MAT[a]){const m=MAT[a],cs=[...new Set(m.uso.map(u=>CAR[u.car].corto))].slice(0,4).join(", ");
      return {title:`${m.n} (${m.c}) · Apuntes y parciales de FaMAF`,desc:`Resúmenes, parciales, prácticos y libros de ${m.n} (${m.c}), materia de FaMAF-UNC${cs?" ("+cs+")":""}. Material compartido por estudiantes y ordenado por la Agrupación Bialet Massé.`,path:`/apunteca/${m.c}/`,crumbs:[...crumb,["Apuntes","/apunteca/"],[m.n,`/apunteca/${m.c}/`]]}}
    if(a)return {title:"Materia no encontrada · "+BASE,desc:home.desc,path:`/apunteca/${a}/`,noindex:1};
    return {title:"Apuntes y parciales de FaMAF por materia · "+BASE,desc:"Buscador de apuntes, resúmenes, parciales y libros de todas las materias de FaMAF-UNC. Material compartido por estudiantes y ordenado por la Agrupación Bialet Massé.",path:"/apunteca/",crumbs:[...crumb,["Apuntes","/apunteca/"]]};
  }
  if(tab==="planes"){
    if(a&&CAR[a]){const c=CAR[a],p=planOf(c.id,PSEL.plan),path=`/planes/${c.id}/${p.id}/`;
      return {title:`${c.nombre} · ${p.nombre}: materias por año · FaMAF`,desc:`Plan de estudios de ${c.nombre} (${p.nombre}) en FaMAF-UNC: materias por año y cuatrimestre, cada una con sus apuntes.`,path,crumbs:[...crumb,["Planes de estudio","/planes/"],[c.nombre+" · "+p.nombre,path]]}}
    return {title:"Planes de estudio de FaMAF por carrera · "+BASE,desc:"Las materias de cada carrera de grado de FaMAF-UNC por año y cuatrimestre, con acceso directo a los apuntes de cada una.",path:"/planes/",crumbs:[...crumb,["Planes de estudio","/planes/"]]};
  }
  if(tab==="agenda")return {title:"Agenda de FaMAF: inscripciones, exámenes y charlas · "+BASE,desc:"Fechas que te sirven en FaMAF-UNC: inscripciones, mesas de examen, curso de nivelación y charlas, siempre actualizadas por la Agrupación Bialet Massé.",path:"/agenda/",crumbs:[...crumb,["Agenda","/agenda/"]]};
  if(tab==="acerca")return {title:"Agrupación Bialet Massé (ABM) en FaMAF · Quiénes somos",desc:"Qué es la Apunteca de FaMAF y quién la arma: la Agrupación Bialet Massé (ABM), consejeros y estudiantes de la UNC.",path:"/acerca/",crumbs:[...crumb,["Acerca","/acerca/"]]};
  if(tab==="sumate")return {title:"Sumate a la agrupación · Agrupación Bialet Massé en FaMAF",desc:"Sumate a la Agrupación Bialet Massé (ABM) de FaMAF: dejanos tus datos y contanos en qué te gustaría participar.",path:"/sumate/",crumbs:[...crumb,["Sumate","/sumate/"]]};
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
  scrollTo(0,0);
  window.__ready=true;
}
function navigate(p,replace){history[replace?"replaceState":"pushState"](null,"",p);route()}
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
addEventListener("popstate",route);
addEventListener("hashchange",()=>{if(location.hash&&location.hash!=="#main")navigate(U2P(location.hash),true)});

addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){const q=$("#q")||$("#hq");if(q){e.preventDefault();q.focus()}}});
(async()=>{
  if(location.hash&&location.hash!=="#main")history.replaceState(null,"",U2P(location.hash));
  fixLinks();
  if(window.__PRERENDER){route();return}
  route();
  loadAgenda();
  try{const r=await fetch(CFG.FOLDERS_URL);if(r.ok){const j=await r.json();Object.assign(CFG.FOLDERS,j)}}catch(e){}
  if(CFG.APU_URL){try{const r=await fetch(CFG.APU_URL+"?action=carpetas");if(r.ok){Object.assign(CFG.FOLDERS,await r.json());FOLD_OK=true}}catch(e){}}
  const q=parsePath();if(q[0]==="apunteca"&&q[1]&&MAT[q[1]])viewMateria(q[1]);
})();
