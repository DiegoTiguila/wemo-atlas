'use client';

import Link from 'next/link';
import {useState} from 'react';
import {BarChart,Bar,ResponsiveContainer,CartesianGrid,XAxis,YAxis,Tooltip,Legend,ReferenceLine} from 'recharts';
import report from '@/data/report.json';
import questions from '@/data/questions.json';
import {formatMXN} from '@/data/finance';
import Chart,{pieColor} from './Chart';
import CashflowChart from './CashflowChart';
import cashflow from '@/data/cashflow.json';
import {FilterScope,useBusinessFilter} from './BusinessFilter';

const compact=(n:number)=>Math.abs(n)>=1e6?`${(n/1e6).toLocaleString('es-MX',{maximumFractionDigits:1})} M`:Math.abs(n)>=1000?`${Math.round(n/1000)} mil`:`${n}`;
const pct=(n:number)=>`${n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2})}%`;
const totalRevenue=report.services.reduce((sum,s)=>sum+s.revenue[0]+s.revenue[1],0);
const tooltipStyle={backgroundColor:'#111',color:'#fff',border:'1px solid #777',borderRadius:8};
const sources={results:'Resumen de resultados · 27/11/2026',answers:'Reporte financiero · Diego y Regina'};

export function InvestmentReport({chart=false}:{chart?:boolean}){
 return <div className="report-investment">
  <div className="funding-total"><span className="mono">INVERSIÓN INICIAL / MXN</span><strong>{formatMXN(report.initial)}</strong><p>Equipo, licencias y espacio de trabajo, más el capital necesario para sostener el arranque.</p></div>
  <div className="funding-split">
   <div><span>Inversión preoperativa</span><strong>{formatMXN(report.preoperative)}</strong><small>74.4% del total</small></div>
   <div><span>Capital de trabajo</span><strong>{formatMXN(report.workingCapital)}</strong><small>25.6% · cobertura de flujos negativos</small></div>
  </div>
  {chart&&<div className="chart-panel"><span className="mono">DISTRIBUCIÓN PREOPERATIVA / MXN</span><Chart kind="pie" data={report.investment} format="mxn"/></div>}
  <div className="report-cost-notes investment-uses">{[['Equipo','Estaciones e infraestructura para producir VFX y atender a usuarios.'],['Software','Licencias profesionales para composición, CGI y simulación.'],['Mobiliario','Puestos de trabajo y espacios de colaboración.']].map(([name,use])=><div key={name}><h3>{name}</h3><p>{use}</p></div>)}</div>
  <ul className="report-ledger">{report.investment.map((r,i)=><li key={r.name}><i style={{background:pieColor(i)}}/><span>{r.name}</span><strong>{formatMXN(r.value)}</strong><small>{pct(r.value/report.preoperative*100)}</small></li>)}</ul>
  <p className="data-note">{sources.results}, p. 3. La inversión total incluye capital de trabajo; no es únicamente equipamiento.</p>
 </div>;
}

function DataTable({headers,rows}:{headers:string[];rows:(string|number)[][]}){
 return <div className="report-table-wrap" tabIndex={0} role="region" aria-label={headers.join(', ')}><table className="report-table"><thead><tr>{headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{row.map((v,j)=>j===0?<th scope="row" key={j}>{v}</th>:<td key={j}>{v}</td>)}</tr>)}</tbody></table></div>;
}

export function RevenueResults(){
 const {selected}=useBusinessFilter();
 const [year,setYear]=useState<'total'|0|1>('total');
 const data=report.services.map((s,i)=>({...s,id:i,value:year==='total'?s.revenue[0]+s.revenue[1]:s.revenue[year]})).filter(s=>selected===null||s.id===selected);
 const sum=data.reduce((a,b)=>a+b.value,0);
 return <div className="operation-data">
  <FilterScope/>
  <div className="metrics">{[0,1].map(y=><div key={y}><span>Ventas esperadas · Año {y+1}</span><strong>{formatMXN(data.reduce((sum,r)=>sum+r.revenue[y],0))}</strong></div>)}</div>
  <div className="report-chart-head"><p className="report-number">{formatMXN(sum)}<small>{year==='total'?'Ingresos proyectados · 24 meses':`Ingresos proyectados · Año ${year+1}`}</small></p><div className="tabs" aria-label="Periodo de ingresos">{(['total',0,1] as const).map(v=><button type="button" key={v} className={year===v?'active':''} aria-pressed={year===v} onClick={()=>setYear(v)}>{v==='total'?'24 meses':`Año ${v+1}`}</button>)}</div></div>
  <div className="report-chart" aria-label="Gráfica 1: ingresos por línea de negocio">
   <ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{top:15,right:15,bottom:15,left:0}}>
    <CartesianGrid stroke="#ffffff18" horizontal={false}/><XAxis type="number" tickFormatter={compact} stroke="#aaa" fontSize={11}/><YAxis type="category" dataKey="short" width={130} stroke="#ccc" fontSize={12} tickLine={false}/>
    <Tooltip cursor={{fill:'#ffffff08'}} contentStyle={tooltipStyle} itemStyle={{color:'#fff'}} labelStyle={{color:'#fff'}} formatter={v=>typeof v==='number'?formatMXN(v):v}/>
    <Bar dataKey="value" name="Ingresos (MXN)" fill="#d4ff44" radius={[0,4,4,0]}/>
   </BarChart></ResponsiveContainer>
  </div>
  <p className="report-takeaway">Cine & VFX concentra el <strong>{pct(12750000/totalRevenue*100)}</strong> de los ingresos de los 24 meses. El coworking crece entre años, pero ingresos y rentabilidad no son lo mismo.</p>
  <details className="report-details"><summary>Ver precios y cifras por servicio</summary><DataTable headers={['Servicio','Precio (MXN)','Año 1','Año 2']} rows={report.services.filter((_,i)=>selected===null||i===selected).map(s=>[s.name,formatMXN(s.price),formatMXN(s.revenue[0]),formatMXN(s.revenue[1])])}/><p className="data-note">Precios por servicio según el reporte, p. 2. La unidad temporal de coworking no se especifica en esa tabla.</p></details>
  <details className="report-details"><summary>Unidades proyectadas · meses 1, 12 y 24</summary><DataTable headers={['Servicio','Mes 1','Mes 12','Mes 24']} rows={report.services.filter((_,i)=>selected===null||i===selected).map(s=>[s.name,...s.sales])}/><p>Las producciones cinematográficas se concentran en otros meses. Estos tres cortes no representan todo el volumen anual.</p></details>
  <p className="data-note">{sources.results}, pp. 2 y 7. Las cifras son proyecciones del modelo.</p>
 </div>;
}

export function AnnualResults(){
 return <div className="operation-data">
  <div className="metrics">{[0,1].map(i=><div key={i}><span>Margen operativo · Año {i+1}</span><strong>{pct(report.annual[5][i===0?'year1':'year2']/report.annual[0][i===0?'year1':'year2']*100)}</strong></div>)}<div><span>Utilidad neta · 24 meses</span><strong>{formatMXN(report.annual[10].year1+report.annual[10].year2)}</strong></div></div>
  <DataTable headers={['Concepto','Año 1 (MXN)','Año 2 (MXN)']} rows={report.annual.map(r=>[r.name,formatMXN(r.year1),formatMXN(r.year2)])}/>
  <p className="data-note">{sources.results}, p. 6. Estado de resultados consolidado; no cambia al filtrar una línea.</p>
 </div>;
}

export function MarginResults(){
 const {selected}=useBusinessFilter();
 const data=report.services.filter((_,i)=>selected===null||i===selected);
 return <div className="operation-data">
  <FilterScope/>
  <div className="report-chart" aria-label="Gráfica 2: margen bruto y operativo por línea">
   <ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{top:10,right:16,left:0,bottom:10}}>
    <CartesianGrid stroke="#ffffff18" horizontal={false}/><XAxis type="number" tickFormatter={v=>`${v}%`} stroke="#aaa" fontSize={11}/><YAxis type="category" dataKey="short" width={130} stroke="#ccc" tickLine={false} fontSize={12}/><ReferenceLine x={0} stroke="#eee"/>
    <Tooltip cursor={{fill:'#ffffff08'}} contentStyle={tooltipStyle} itemStyle={{color:'#fff'}} labelStyle={{color:'#fff'}} formatter={v=>typeof v==='number'?pct(v):v}/><Legend wrapperStyle={{fontSize:12}}/>
    <Bar dataKey="gross" name="Margen bruto" fill="#a5a0ff"/><Bar dataKey="operating" name="Margen operativo" fill="#d4ff44"/>
   </BarChart></ResponsiveContainer>
  </div>
  <p className="report-takeaway"><strong>Cine sostiene la rentabilidad.</strong> Coworking y residencias tienen margen bruto positivo, pero no cubren sus gastos operativos asignados. Requieren replantear precio, ocupación o estructura de costos.</p>
  <details className="report-details"><summary>Ver márgenes exactos</summary><DataTable headers={['Servicio','Margen bruto','Margen operativo']} rows={data.map(s=>[s.name,pct(s.gross),pct(s.operating)])}/></details>
  <p className="data-note">{sources.answers}, p. 2. Márgenes publicados por línea; se conservan tal como aparecen en el documento.</p>
 </div>;
}

export function CashflowResults(){
 return <div className="operation-data">
  <p className="report-takeaway">La utilidad no equivale al efectivo disponible: el arranque exige financiar equipo y pérdidas iniciales antes de recuperar la inversión.</p>
  <p className="data-note">GRÁFICA 3 · CURVA J / RECONSTRUCCIÓN APROXIMADA</p>
  <CashflowChart/>
  <div className="metrics">{[['2','Primer equilibrio operativo mensual'],['18','Primer cruce de recuperación'],['20','Recuperación sostenida']].map(([n,label])=><div key={n}><span>{label}</span><strong>Mes {n}*</strong></div>)}</div>
  <p className="data-note">*Periodos estimados en el PDF de respuestas, p. 3. Los montos de la gráfica se leyeron visualmente del resumen, p. 10, y se redondearon a $50,000 MXN. No son la tabla mensual original. El equilibrio mensual y la recuperación acumulada son indicadores distintos; el primero no se deduce de esta curva acumulada. El flujo es consolidado y no cambia con el filtro de negocio.</p>
  <details className="report-details"><summary>Consultar datos aproximados y método</summary><p className="data-note">{cashflow.method} Los valores con financiamiento reproducen la serie del reporte; no implican que se haya contratado deuda.</p><DataTable headers={['Periodo','Sin financiamiento ≈ MXN','Con financiamiento ≈ MXN']} rows={cashflow.rows.map(r=>[r.period,formatMXN(r.without),formatMXN(r.with)])}/></details>
 </div>;
}

export function CostReport({kind='all',chart=false}:{kind?:'all'|'direct'|'indirect'|'labor'|'administration';chart?:boolean}){
 const names=kind==='administration'?['Gastos de administración','Gastos de venta']:['Costos de ventas'];
 const rows=report.annual.filter(r=>names.includes(r.name));
 const adminRows=[{name:'Año 1',value:report.annual[3].year1},{name:'Año 2',value:report.annual[3].year2}];
 const labels={all:'La estructura fija pesa en los meses con pocas ventas.',direct:'Render externo, insumos por proyecto y comisiones varían con la actividad.',indirect:'Renta, licencias y servicios compartidos sostienen la infraestructura del estudio.',labor:'La mano de obra operativa es el recurso predominante: VFX exige perfiles especializados.',administration:'La administración cambia poco; los gastos de venta crecen con el volumen comercial.'};
 return <div className="operation-data"><p className="report-takeaway">{labels[kind]}</p><DataTable headers={['Concepto consolidado','Año 1','Año 2']} rows={rows.map(r=>[r.name,formatMXN(r.year1),formatMXN(r.year2)])}/>
  {chart&&kind==='administration'&&<div className="chart-panel"><span className="mono">GASTOS ADMINISTRATIVOS / DISTRIBUCIÓN ENTRE AÑOS</span><Chart kind="pie" data={adminRows} format="mxn"/><ul className="pie-legend">{adminRows.map((r,i)=><li key={r.name} className="ledger-row"><i style={{background:pieColor(i)}}/>{r.name}<span>{formatMXN(r.value)}</span></li>)}</ul></div>}
  <div className="report-cost-notes"><div><h3>Fijos</h3><p>Nómina permanente, renta, licencias recurrentes y gran parte de la administración.</p></div><div><h3>Variables y temporales</h3><p>Render externo, requerimientos por proyecto, comisiones y contratación temporal de freelancers.</p></div></div>
  <p className="data-note">El resumen actualizado no separa importes de materia prima, nómina operativa e indirectos. No se atribuye el costo de ventas completo a un solo rubro ni se mezclan los presupuestos del Excel anterior con estos resultados.</p>
 </div>;
}

export function CommercialReport(){
 return <div className="report-cost-notes"><div><span className="mono">CINE / COMERCIAL · B2B</span><h3>LinkedIn → proyectos</h3><p>Portafolio y contacto con productoras, agencias y marcas. El reporte identifica LinkedIn como el canal que capta proyectos más profesionales; Instagram ofrece menor utilidad para estas líneas.</p></div><div><span className="mono">COWORKING / RESIDENCIAS</span><h3>Redes → comunidad</h3><p>Facebook e Instagram conectan con artistas, estudiantes y freelancers que buscan infraestructura y acompañamiento.</p></div><p className="data-note commercial-note">Orientación comercial del PDF de respuestas, pregunta 10. No se cuantifica la utilidad operativa por canal: la comparación económica entre estrategias sigue pendiente. CAC, LTV y su relación continúan sin valores.</p></div>;
}

export function CostStructure(){
 const revenue=report.annual[0].year1+report.annual[0].year2;
 const rows=[report.annual[1],report.annual[3],report.annual[4],report.annual[5]].map((r,i)=>({name:['Producción','Administración','Venta y cobro','Utilidad operativa'][i],value:r.year1+r.year2,color:pieColor(i)}));
 return <div className="cost-structure"><h3>De cada $100 de ingresos</h3><p className="data-note">Distribución consolidada de los 24 meses. La utilidad operativa es el remanente antes de depreciación, financiamiento e impuestos.</p><div className="cost-strip" aria-hidden="true">{rows.map(r=><span key={r.name} style={{width:`${r.value/revenue*100}%`,background:r.color}}/>)}</div><ul className="cost-cards">{rows.map(r=><li key={r.name}><span><i style={{background:r.color}}/>{r.name}</span><strong>{pct(r.value/revenue*100)}</strong><small>{formatMXN(r.value)} · 24 meses</small></li>)}</ul><p className="data-note">Resumen, pp. 6 y 8. Costo de ventas reúne costos directos, mano de obra e indirectos; el reporte actualizado no desglosa sus importes por separado.</p></div>;
}

export function RubricGuide(){
 const criteria=[['Productos y precios','Cuatro tarjetas con servicios y precios; inversión y recursos de cada servicio.','#modelo'],['Cliente objetivo','Perfil y necesidad satisfecha visibles en cada tarjeta.','#modelo'],['Costos y gastos','Cadena de producción, distribución proporcional de ingresos, egresos anuales y conceptos fijos y variables.','#produccion'],['Estructura comercial','Canales por público, ingresos esperados del año 1 y año 2 y filtros por negocio.','#ingresos'],['Resultados financieros','Márgenes por línea, utilidad consolidada, sensibilidad y Curva J nativa. Los periodos de equilibrio y recuperación requieren validar la tabla mensual.','#rentabilidad']];
 return <details className="report-details rubric-guide"><summary>Guía de evaluación · rúbrica final</summary><ol>{criteria.map(([name,text,href])=><li key={name}><a href={href}>{name} ↗</a><p>{text}</p></li>)}</ol><h3>Plataforma EDC · 18 preguntas / 9 temas</h3><p>Inversión (1–2), ventas (3–4), ingresos y egresos (5–6), ingresos y márgenes (7–8), eficiencia y estrategias (9–10), conceptos (11–12), Curva J (13–14), sensibilidad (15–16) y conclusiones (17–18).</p><p><strong>Pendiente de validar:</strong> tabla mensual de Curva J y puntos de equilibrio; utilidad operativa por estrategia; desglose actualizado de costos directos, mano de obra e indirectos. La explicación conceptual está incluida, pero no sustituye esos datos.</p><p className="data-note">La página cubre los temas de la rúbrica; esta guía no asigna ni garantiza una calificación. La evaluación también incluye entregables y actividades fuera de esta infografía.</p></details>;
}

export function ConclusionsReport(){
 return <div className="operation-data">
  <div className="report-decision"><h3>Invertir, con condiciones.</h3><p>El modelo proyecta {formatMXN(1793131.27)} de utilidad neta acumulada, pero la recuperación sostenida se estima cerca del mes 20. Antes de operar: cartera de clientes, proyectos confirmados y control de los costos fijos.</p></div>
  <div className="report-cost-notes"><div><h3>−12% en ventas</h3><p>Una caída aproximada de este tamaño acerca la utilidad antes de impuestos a cero.</p></div><div><h3>−11% en precios</h3><p>Reducir precios con costos casi constantes elimina rápidamente la rentabilidad.</p></div></div>
  <p className="data-note">Umbrales aproximados del análisis de sensibilidad del PDF de respuestas, p. 3; no son una simulación interactiva ni una garantía de resultados.</p>
  <p className="report-takeaway">Una buena idea creativa necesita costos reales, precios adecuados y una estrategia comercial que la vuelva viable.</p>
 </div>;
}

export function QuestionsReport(){
 const [query,setQuery]=useState('');
 const filtered=questions.map((item,index)=>({...item,index})).filter(item=>`${item.question} ${item.answer}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(query.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()));
 return <div className="operation-data">
  <label className="report-search">Buscar en las preguntas<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Inversión, costos, recuperación…"/></label>
  <p className="data-note" role="status">{filtered.length} de {questions.length} preguntas · transcripción del PDF de Diego y Regina.</p>
  <div className="qa-list">{filtered.map(item=><details key={item.index}><summary><span>{String(item.index+1).padStart(2,'0')}</span>{item.question}<b aria-hidden="true">+</b></summary><div className="qa-answer">{item.table&&<DataTable headers={item.table.headers} rows={item.table.rows}/>}<p>{item.answer}</p></div></details>)}</div>
  <p className="data-note">Las respuestas conservan el contenido del documento. La cifra narrativa «aproximadamente $1.7 millones» se mantiene en esta transcripción; la suma exacta de las utilidades netas de ambos años es $1,793,131.27. Los periodos de equilibrio y recuperación siguen pendientes de validación numérica.</p>
 </div>;
}

export function ReportSection({id,n,title,children,link}:{id:string;n:string;title:string;children:React.ReactNode;link?:string}){
 return <section id={id} className="section report-section" data-reveal><div className="eyebrow"><span>/{n}</span>WE AND MOTION<span>↘</span></div><div className="section-heading"><h2>{title}<span>↗</span></h2>{link&&<Link data-route href={link} className="pill">Ver capítulo ↗</Link>}</div>{children}</section>;
}
