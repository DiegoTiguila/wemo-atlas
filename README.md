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

## Cédulas de sección · 30/11/2026

`data/section-summaries.json` conserva los valores publicados en los cuatro avances: gastos administrativos, mobiliario, personal y servicios/productos. Cada fila guarda su rango y cada grupo su archivo y hoja. `scripts/import-section-summaries.py [directorio_fuente]` regenera el JSON y verifica cantidades, subtotales, componentes unitarios y repartos. Los Excel de origen se leen sin modificarse y contienen valores estáticos, sin fórmulas.

Los filtros conservan el orden cine, comercial, coworking, residencias. Se aplican a costos unitarios, asignaciones explícitas de personal y el reparto de oficina 20/20/30/30. El personal administrativo no tiene reparto publicado. Para activos se filtra uso documentado, sin dividir su costo: solo la impresora 3D identifica coworking y residencias; el resto se mantiene en un inventario sin asignación. Mantenimiento se muestra consolidado, porque no publica porcentajes por línea.

Validación: inversión física 1,486,500 MXN, consistente con cuatro categorías del reporte. Oficina 107,200/mes + personal administrativo 135,000/mes = 242,200/mes; anualizado coincide con administración del año 2 (2,906,400), pero supera el año 1 en 24,000. `Otros Gastos` repite el subtotal sin detalle y no se duplica. Personal operativo registra 584,200 de referencia mensual, frente a 352,200 de asignaciones explícitas; quedan 232,000 sin conciliar. Se preservan los subtotales por grupo y las asignaciones tal como están, sin multiplicarlas por personas de nuevo. Composición digital no tiene asignación publicada. Hay días/semana superiores a siete. Render de cine publica 81,000, mientras 30 × 45 / 1 da 1,350; falta confirmar unidad o factor. Coworking registra 4,023.17 de costo por servicio frente al precio de 500 del PDF sin unidad temporal; se solicita confirmar duración y unidad antes de compararlos. Los costos unitarios de materia prima y mano de obra suman sus totales publicados, pero no se usan para recalcular márgenes sin resolver unidades, periodo y repartos.

Las proyecciones consolidadas, la Curva J aproximada y los márgenes del PDF siguen identificados por su fuente. Estos cuatro resúmenes no incluyen tabla mensual de caja ni utilidad por canal. No se reconstruyen resultados consolidados mezclando cédulas no conciliadas.

### Referencia consolidada vigente

Se usa `Resumen_resultados 3549-5.pdf` (generado el 30/11/2026 a las 14:59). Se compararon las 13 páginas con la versión 3549-4: el texto coincide al excluir la fecha y todas las imágenes embebidas coinciden por SHA-256. No cambiaron cifras ni gráficas. Las referencias de la página y los metadatos apuntan a 3549-5.

## Versión de presentación

La introducción muestra «WeMo» y el objetivo íntegro de la página 1 de `Resumen_resultados 3549-5.pdf`. Se retiraron de la interfaz las observaciones de auditoría, guías de evaluación, métodos de importación y mensajes de pendientes. La evidencia de conciliación anterior permanece en esta documentación y en los datos de origen. No se alteraron los salarios ni las asignaciones publicadas. Las cantidades aproximadas de Curva J conservan su símbolo y unidad en gráficas y tablas.

La diferencia de personal (232,000) se concentra en cinco filas de `Avance RH`: E20 vs F5 (70,000), E23 vs F8 (50,000), E27 vs F12 (30,000), E40 vs F35 (12,000) y E25 vs F10 (70,000 sin asignación). Para conciliar el costo del grupo, E20 sería 105,000; E23 75,000; E27 60,000; E40 12,000 por línea si se mantiene el reparto 50/50. Los 70,000 de composición digital deben distribuirse según su dedicación real. Son propuestas de corrección de las cédulas, no cambios aplicados a los datos publicados ni a los archivos fuente.

Las secciones y gráficas incluyen resúmenes breves en lenguaje sencillo con la base de cada cálculo. Se mantienen fuera de la presentación la guía de evaluación y las observaciones de auditoría. La publicación usa un nombre de artefacto único por ejecución e intento y comprueba su disponibilidad antes del despliegue para evitar metadatos ausentes o duplicados.
