# WeMo — Atlas financiero

Next.js + React + TypeScript, GSAP/ScrollTrigger y Recharts. Template editorial en español con once capítulos con rutas propias.

## Desarrollo

```sh
npm install
npm run dev
```

## Validación y exportación

```sh
npm run build
```

La exportación estática se genera en `out/`.

## Contenido y datos

El sitio usa `data/workbook.json`, una extracción de la hoja integradora entregada. El Excel original no se publica.

- Líneas de negocio: hoja 1, filas 6 y 7. Los textos vacíos siguen pendientes.
- Costos directos: hoja 2, bloques por línea; cada registro conserva su rango de origen. Se calcula el consumo solo con unidades compatibles.
- Mano de obra y costos indirectos: hojas 3 y 4. La etiqueta y modalidad del último rol de la hoja 3 (B16 y C16) se conservan de la captura previa, pues el Excel las deja vacías.
- Equipamiento: hoja 5, filas 6 y 17–23. La maquinaria se calcula por unidad; los importes de mobiliario y equipo se toman como totales por partida.
- Administración: hoja 6, filas 7–11 y 23–29; I7:L8 contiene los porcentajes por año de los gastos recurrentes.
Ingresos, proyección e indicadores unitarios se mantienen pendientes. El filtro de línea se conserva al navegar entre capítulos durante la sesión.

## Animación

`Shell` centraliza las transiciones de rutas, entradas, ScrollTrigger y hover con GSAP. Respeta `prefers-reduced-motion`, limpia animaciones al cambiar de ruta y conserva navegación con teclado y enlaces con modificadores. Las transiciones entre secciones usan anclas; cada capítulo cuenta además con una página independiente.


## Actualización del reporte · 27/11/2026

La portada usa `data/report.json` y `data/questions.json`, transcritos y conciliados con los dos PDF proporcionados. El reporte más reciente reemplaza la inversión y los agregados del Excel inicial. `workbook.json` conserva aquel presupuesto como referencia de origen; no alimenta los resultados actuales.

La portada muestra exactamente tres gráficas principales: ingresos por línea, márgenes por línea y la Curva J nativa dibujada con Chart.js. La imagen del PDF se retiró. Sus puntos son lecturas aproximadas del gráfico fuente, redondeadas a $50,000 MXN; `data/cashflow.json` registra el método y el indicador `approximate`. Se unen con segmentos rectos y los tooltips y tabla muestran la aproximación, sin presentar estos valores como una tabla original del modelo. Los hitos de los meses 2, 18 y 20 se muestran como aproximados y pendientes de validación, tal como indica el documento de respuestas. Los ingresos anuales se suman por servicio y se concilian con el estado de resultados. La utilidad neta acumulada exacta es 1,793,131.27 MXN; la transcripción de preguntas conserva la expresión original «aproximadamente 1.7 millones».

Las 18 preguntas conservan las respuestas del último PDF, incluidas las tablas y los pendientes de confirmación. No se publican el transcript ni los PDF completos. Las fuentes se identifican dentro de cada bloque.

Criterios de la profesora aplicados: qué vendemos, a quién y cómo se produce (4:13–4:22); priorizar comunicación visual (6:25–7:42); no más de tres gráficas principales (6:58–7:05); exposición de hasta 15 minutos (8:19–8:30). Los capítulos ofrecen el detalle fuera del recorrido principal.

## GitHub Pages

El flujo `.github/workflows/pages.yml` exporta `out/`. `NEXT_PUBLIC_BASE_PATH` se configura con la ruta suministrada por Pages; las imágenes y la navegación GSAP respetan esa base.

## Revisión de la rúbrica final · 30/11/2026

Las cinco dimensiones de la infografía están vinculadas en la guía desplegable de la portada. Se hacen visibles perfil y necesidad del cliente, canales por público, ventas de ambos años y la distribución de ingresos entre producción, administración, venta y utilidad operativa. Las 18 preguntas corresponden a los nueve temas EDC. Faltan validar la tabla mensual de Curva J, el desglose actualizado de directos/mano de obra/indirectos y la utilidad por estrategia comercial; no se asigna una calificación automática.

La Curva J permite alternar series, consultar un periodo con teclado, leer datos aproximados en tabla y respetar movimiento reducido. El resto de las gráficas se sigue dibujando nativamente en SVG con Recharts. No se usan imágenes de gráficas.
