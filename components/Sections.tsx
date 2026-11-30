'use client';
import Link from 'next/link';
import SectionSummary from './SectionSummary';
import IncomeExpenses from './IncomeExpenses';
import report from '@/data/report.json';
import {AssetData} from './SectionData';
import {AnnualResults,CashflowResults,CommercialReport,ConclusionsReport,CostReport,InvestmentReport,MarginResults,QuestionsReport,RevenueResults} from './Report';
import {FilterScope,useBusinessFilter} from './BusinessFilter';
import {businesses,chapterNumber,chapters} from '@/data/content';
function Label({n,children}:{n:string;children:React.ReactNode}){return <div className="eyebrow"><span>/{n}</span>{children}<span>↘</span></div>}
export function Section({index,detail=false}:{index:number;detail?:boolean}){
 const {selected,toggle}=useBusinessFilter();const c=chapters[index];
 return <section id={c.slug} className={'section section-'+index} data-reveal><Label n={chapterNumber(index)}>{c.title}</Label><div className="section-heading"><h2>{c.title}<span>↗</span></h2>{!detail&&<Link className="pill" data-route href={'/capitulo/'+c.slug+'/'}>Explorar capítulo <span>↗</span></Link>}</div>
 {c.slug==='modelo'&&<><SectionSummary>WeMo produce VFX para cine y publicidad. También ofrece estaciones de trabajo y residencias para artistas. Las tarjetas muestran el precio y el público de cada servicio, y permiten explorar sus números.</SectionSummary><div className="business-grid">{businesses.map((name,i)=><button className={'business '+(selected===i?'selected':'')} key={name} type="button" onClick={()=>toggle(i)} aria-pressed={selected===i}><span className="mono">0{i+1} / UNIDAD</span><div className={'abstract shape-'+i} aria-hidden="true">{['✳','◉','▦','✺'][i]}</div><h3>{name}</h3><span className="business-facts"><strong>{new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',maximumFractionDigits:0}).format(report.services[i].price)}</strong><small><b>Para</b> {report.services[i].audience}</small><small><b>Necesidad</b> {report.services[i].need}</small></span><span className="business-bottom">{selected===i?'Quitar filtro':'Filtrar gráficas'} <b aria-hidden="true">{selected===i?'−':'+'}</b></span></button>)}</div><div className="business-filter-info"><FilterScope status/><p>Selecciona una línea para filtrar ingresos, márgenes, costos unitarios y asignaciones publicadas de personal y oficina. Pulsa de nuevo para ver todas.</p>{selected!==null&&<div className="business-description"><h3>{report.services[selected].name}</h3><p>{report.services[selected].unit} · Servicio</p><p>{report.services[selected].process}</p></div>}</div></>}
 {c.slug==='infraestructura'&&<AssetData/>}
 {c.slug==='inversion'&&<InvestmentReport chart/>}
 {c.slug==='mano-de-obra'&&<CostReport kind="labor"/>}
 {c.slug==='costos-indirectos'&&<CostReport kind="indirect"/>}
 {c.slug==='costos'&&<CostReport kind="direct"/>}
 {c.slug==='gastos-administrativos'&&<CostReport kind="administration" chart/>}
 {c.slug==='estrategias-comerciales'&&<CommercialReport/>}
 {c.slug==='ingresos'&&<><h3 className="report-subheading">Ingresos vs. egresos</h3><IncomeExpenses/><RevenueResults/></>}
 {c.slug==='proyeccion'&&<CashflowResults/>}
 {c.slug==='preguntas'&&<QuestionsReport/>}
 {c.slug==='conclusiones'&&<><MarginResults/><AnnualResults/><ConclusionsReport/></>}
 </section>
}
export default function Sections(){return <>{chapters.map((c,i)=><Section index={i} key={c.slug}/>)}</>}