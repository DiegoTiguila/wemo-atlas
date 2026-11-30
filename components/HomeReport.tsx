'use client';
import Link from 'next/link';
import SectionSummary from './SectionSummary';
import ExportPdfButton from './ExportPdfButton';
import IncomeExpenses from './IncomeExpenses';
import {Section} from './Sections';
import {CashflowResults,ConclusionsReport,CostReport,InvestmentReport,MarginResults,QuestionsReport,ReportSection,RevenueResults,AnnualResults,CommercialReport,CostStructure} from './Report';
export default function HomeReport(){
 return <>
  <div className="report-intro" data-reveal><span className="eyebrow">ESTUDIO VFX / MÉXICO</span><h2>WeMo</h2><p>El proyecto consiste en la creación de un estudio creativo especializado en efectos visuales (VFX) para la industria cinematográfica y publicitaria. El modelo de negocio integra cuatro líneas de servicio: producción cinematográfica, producción comercial, coworking especializado y residencias creativas. El estudio busca combinar talento creativo, infraestructura tecnológica y espacios de colaboración para ofrecer servicios de producción audiovisual y fomentar el desarrollo de profesionales independientes.</p><p className="mono">REGINA MONSALVO + DIEGO TIGUILA · MODELO A 24 MESES</p></div>
  <Section index={0}/>
  <ReportSection id="inversion" n="04" title="El punto de partida" link="/capitulo/inversion/"><InvestmentReport/></ReportSection>
  <ExportPdfButton/>
  <nav className="featured-charts-nav" aria-label="Gráficas principales" data-reveal>{[['01','Curva J','Cuándo se recupera la inversión','proyeccion'],['02','Distribución de costos y gastos','En qué se utiliza el dinero','produccion'],['03','Márgenes por línea de negocio','Qué servicios dejan ganancia','rentabilidad']].map(([n,title,description,id])=><a key={id} href={'#'+id}><span className="mono">GRÁFICA {n} <b aria-hidden="true">↘</b></span><strong>{title}</strong><small>{description}</small></a>)}</nav>
  <ReportSection id="proyeccion" n="01" title="Curva J" link="/capitulo/proyeccion/" featured><CashflowResults/></ReportSection>
  <ReportSection id="produccion" n="02" title="Distribución de costos y gastos" featured><CostStructure/><details className="report-details"><summary>Recursos y operación del estudio</summary><SectionSummary>En los proyectos de WeMo trabajan especialistas en composición, animación y simulación. Usan las estaciones y licencias del estudio para entregar las piezas de cine y publicidad. Esa combinación de equipo humano e infraestructura explica nuestros costos de producción.</SectionSummary><div className="production-flow">{[['01','Talento','Supervisión VFX, composición, CGI y freelancers especializados.'],['02','Infraestructura','Estaciones de trabajo, licencias profesionales y espacio compartido.'],['03','Entrega','Producciones audiovisuales y acceso a un ecosistema creativo.']].map(([n,t,p])=><div key={n}><small>{n}</small><h3>{t}</h3><p>{p}</p></div>)}</div><CostReport/></details></ReportSection>
  <ReportSection id="rentabilidad" n="03" title="Márgenes por línea de negocio" link="/capitulo/conclusiones/" featured><MarginResults/><details className="report-details"><summary>Estado de resultados · Año 1 vs Año 2</summary><AnnualResults/></details></ReportSection>
  <ReportSection id="ingresos" n="05" title="Qué genera los ingresos" link="/capitulo/ingresos/"><h3 className="report-subheading">Ingresos vs. egresos</h3><IncomeExpenses/><details className="report-details"><summary>Explorar ingresos por línea de negocio</summary><RevenueResults/></details><h3 className="report-subheading">Cómo llegamos a cada cliente</h3><CommercialReport/></ReportSection>
  <ReportSection id="conclusiones" n="06" title="La decisión"><ConclusionsReport/></ReportSection>
  <ReportSection id="preguntas" n="07" title="Preguntas y respuestas" link="/capitulo/preguntas/"><QuestionsReport/></ReportSection>
  <div className="report-provenance"><Link href="/capitulo/preguntas/" data-route>Consultar las 18 respuestas ↗</Link></div>
 </>;
}
