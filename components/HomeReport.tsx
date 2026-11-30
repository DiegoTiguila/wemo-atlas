'use client';
import Link from 'next/link';
import {Section} from './Sections';
import {CashflowResults,ConclusionsReport,CostReport,InvestmentReport,MarginResults,QuestionsReport,ReportSection,RevenueResults,AnnualResults,CommercialReport,CostStructure,RubricGuide} from './Report';
export default function HomeReport(){
 return <>
  <div className="report-intro" data-reveal><span className="eyebrow">ESTUDIO VFX / MÉXICO</span><h2>Talento creativo.<br/><span>Una estructura que lo sostiene.</span></h2><p>Producimos efectos visuales para cine y publicidad, y compartimos infraestructura con artistas a través de coworking y residencias creativas.</p><p className="mono">REGINA MONSALVO + DIEGO TIGUILA · MODELO A 24 MESES</p></div>
  <Section index={0}/>
  <ReportSection id="produccion" n="02" title="Cómo lo producimos"><div className="production-flow">{[['01','Talento','Supervisión VFX, composición, CGI y freelancers especializados.'],['02','Infraestructura','Estaciones de trabajo, licencias profesionales y espacio compartido.'],['03','Entrega','Producciones audiovisuales y acceso a un ecosistema creativo.']].map(([n,t,p])=><div key={n}><small>{n}</small><h3>{t}</h3><p>{p}</p></div>)}</div><CostStructure/><CostReport/></ReportSection>
  <ReportSection id="inversion" n="03" title="El punto de partida" link="/capitulo/inversion/"><InvestmentReport/></ReportSection>
  <ReportSection id="ingresos" n="04" title="Qué genera los ingresos" link="/capitulo/ingresos/"><RevenueResults/><h3 className="report-subheading">Cómo llegamos a cada cliente</h3><CommercialReport/></ReportSection>
  <ReportSection id="rentabilidad" n="05" title="Ingresar no es ganar" link="/capitulo/conclusiones/"><MarginResults/><details className="report-details"><summary>Estado de resultados · Año 1 vs Año 2</summary><AnnualResults/></details></ReportSection>
  <ReportSection id="proyeccion" n="06" title="Cuándo se recupera" link="/capitulo/proyeccion/"><CashflowResults/></ReportSection>
  <ReportSection id="conclusiones" n="07" title="La decisión"><ConclusionsReport/></ReportSection>
  <ReportSection id="preguntas" n="08" title="Preguntas y respuestas" link="/capitulo/preguntas/"><QuestionsReport/></ReportSection>
  <div className="report-provenance"><RubricGuide/><strong>Fuentes y alcance</strong><p>Resumen de resultados 3549-5 (30/11/2026) y Reporte financiero de Diego y Regina. Montos en MXN; proyecciones académicas, no resultados históricos. Los cuatro Excel de resúmenes por sección aportan insumos, costos unitarios, personal, oficina e inventario. Los datos corresponden al modelo proyectado, no a gastos ejecutados. Las diferencias de las cédulas se muestran por sección y no sustituyen automáticamente el estado de resultados.</p><p>Los criterios del transcript (4:13–4:22, 6:25–7:42 y 8:19–8:30) guían la portada: qué vendemos, a quién y cómo; tres gráficas principales y detalle consultable para acompañar una presentación de hasta 15 minutos.</p><Link href="/capitulo/preguntas/" data-route>Consultar las 18 respuestas ↗</Link></div>
 </>;
}
