'use client';
import Link from 'next/link';
import SectionSummary from './SectionSummary';
import {Section} from './Sections';
import {CashflowResults,ConclusionsReport,CostReport,InvestmentReport,MarginResults,QuestionsReport,ReportSection,RevenueResults,AnnualResults,CommercialReport,CostStructure} from './Report';
export default function HomeReport(){
 return <>
  <div className="report-intro" data-reveal><span className="eyebrow">ESTUDIO VFX / MÉXICO</span><h2>WeMo</h2><p>El proyecto consiste en la creación de un estudio creativo especializado en efectos visuales (VFX) para la industria cinematográfica y publicitaria. El modelo de negocio integra cuatro líneas de servicio: producción cinematográfica, producción comercial, coworking especializado y residencias creativas. El estudio busca combinar talento creativo, infraestructura tecnológica y espacios de colaboración para ofrecer servicios de producción audiovisual y fomentar el desarrollo de profesionales independientes.</p><p className="mono">REGINA MONSALVO + DIEGO TIGUILA · MODELO A 24 MESES</p></div>
  <Section index={0}/>
  <ReportSection id="produccion" n="02" title="Cómo lo producimos"><SectionSummary>Para entregar cada proyecto combinamos personas, tecnología y un lugar de trabajo. Estas tres partes explican los recursos que después aparecen en los costos.</SectionSummary><div className="production-flow">{[['01','Talento','Supervisión VFX, composición, CGI y freelancers especializados.'],['02','Infraestructura','Estaciones de trabajo, licencias profesionales y espacio compartido.'],['03','Entrega','Producciones audiovisuales y acceso a un ecosistema creativo.']].map(([n,t,p])=><div key={n}><small>{n}</small><h3>{t}</h3><p>{p}</p></div>)}</div><CostStructure/><CostReport/></ReportSection>
  <ReportSection id="inversion" n="03" title="El punto de partida" link="/capitulo/inversion/"><InvestmentReport/></ReportSection>
  <ReportSection id="ingresos" n="04" title="Qué genera los ingresos" link="/capitulo/ingresos/"><RevenueResults/><h3 className="report-subheading">Cómo llegamos a cada cliente</h3><CommercialReport/></ReportSection>
  <ReportSection id="rentabilidad" n="05" title="Ingresar no es ganar" link="/capitulo/conclusiones/"><MarginResults/><details className="report-details"><summary>Estado de resultados · Año 1 vs Año 2</summary><AnnualResults/></details></ReportSection>
  <ReportSection id="proyeccion" n="06" title="Cuándo se recupera" link="/capitulo/proyeccion/"><CashflowResults/></ReportSection>
  <ReportSection id="conclusiones" n="07" title="La decisión"><ConclusionsReport/></ReportSection>
  <ReportSection id="preguntas" n="08" title="Preguntas y respuestas" link="/capitulo/preguntas/"><QuestionsReport/></ReportSection>
  <div className="report-provenance"><p>Fuente: Reporte financiero WeMo · 30 de noviembre de 2026. Proyección a 24 meses · MXN.</p><Link href="/capitulo/preguntas/" data-route>Consultar las 18 respuestas ↗</Link></div>
 </>;
}
