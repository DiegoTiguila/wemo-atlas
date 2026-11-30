export const chapters = [
 {slug:'modelo',title:'Modelo de negocio',tag:'VFX para cine y publicidad. Coworking y residencias para artistas.'},
 {slug:'costos',title:'Costos directos',tag:'Insumos y trabajo del equipo por servicio de WeMo.'},
 {slug:'mano-de-obra',title:'Mano de obra operativa',tag:'El equipo de VFX y la atención del espacio compartido.'},
 {slug:'costos-indirectos',title:'Costos indirectos',tag:'Mantenimiento técnico y refacciones del estudio.'},
 {slug:'gastos-administrativos',title:'Gastos administrativos',tag:'La oficina y el personal que sostienen la operación de WeMo.'},
 {slug:'infraestructura',title:'Maquinaria, mobiliario y equipo',tag:'Las estaciones de trabajo y los activos del estudio.'},
 {slug:'estrategias-comerciales',title:'Estrategias comerciales',tag:'LinkedIn para las producciones. Facebook e Instagram para la comunidad creativa.'},
 {slug:'inversion',title:'Inversión inicial',tag:'El equipo y el capital de trabajo para abrir WeMo.'},
 {slug:'ingresos',title:'Modelo de ingresos',tag:'Ventas previstas de cine, publicidad, coworking y residencias.'},
 {slug:'proyeccion',title:'Curva J',tag:'El equilibrio y la recuperación de la inversión inicial de WeMo.'},
 {slug:'conclusiones',title:'Conclusiones',tag:'La decisión de invertir en WeMo a partir de sus proyecciones.'},
 {slug:'preguntas',title:'Preguntas y respuestas',tag:'Las decisiones del modelo financiero de WeMo.'},
] as const;
export const chapterNumber = (index:number) => String(index+1).padStart(2,'0');
export const businesses=['Cine & VFX','Comercial & digital','Coworking creativo','Residencias creativas'];
export type Datum={name:string;value:number|null;expenses?:number|null;cash?:number|null};
