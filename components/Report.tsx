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
import DataTable from './DataTable';
import SectionSummary from './SectionSummary';
import {ServiceCosts,LaborData,AdminData,IndirectData,SourceOverview,AssetData,SectionFilter} from './SectionData';
import {FilterScope,useBusinessFilter} from './BusinessFilter';

const compact=(n:number)=>Math.abs(n)>=1e6?`${(n/1e6).toLocaleString('es-MX',{maximumFractionDigits:1})} M`:Math.abs(n)>=1000?`${Math.round(n/1000)} mil`:`${n}`;
const pct=(n:number)=>`${n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2})}%`;
const totalRevenue=report.services.reduce((sum,s)=>sum+s.revenue[0]+s.revenue[1],0);
const tooltipStyle={backgroundColor:'#111',color:'#fff',border:'1px solid #777',borderRadius:8};

export function InvestmentReport({chart=false}:{chart?:boolean}){
 return <div className="report-investment"><SectionSummary>Es el dinero que necesitamos para abrir. Incluye las compras iniciales y un colchón para pagar gastos mientras llegan los ingresos.</SectionSummary>
  <div className="funding-total"><span className="mono">INVERSIÓN INICIAL / MXN</span><strong>{formatMXN(report.initial)}</strong><p>Equipo, licencias y espacio de trabajo, más el capital necesario para sostener el arranque.</p></div>
  <div className="funding-split">
   <div><span>Inversión preoperativa</span><strong>{formatMXN(report.preoperative)}</strong><small>74.4% del total</small></div>
   <div><span>Capital de trabajo</span><strong>{formatMXN(report.workingCapital)}</strong><small>25.6% · cobertura de flujos negativos</small></div>
  </div>
  {chart&&<div className="chart-panel"><span className="mono">DISTRIBUCIÓN PREOPERATIVA / MXN</span><SectionSummary>Los colores muestran cómo se reparten las compras antes de abrir: equipo, software, mobiliario y otros recursos.</SectionSummary><Chart kind="pie" data={report.investment} format="mxn"/></div>}
  <div className="report-cost-notes investment-uses">{[['Equipo','Estaciones e infraestructura para producir VFX y atender a usuarios.'],['Software','Licencias profesionales para composición, CGI y simulación.'],['Mobiliario','Puestos de trabajo y espacios de colaboración.']].map(([name,use])=><div key={name}><h3>{name}</h3><p>{use}</p></div>)}</div>
  <ul className="report-ledger">{report.investment.map((r,i)=><li key={r.name}><i style={{background:pieColor(i)}}/><span>{r.name}</span><strong>{formatMXN(r.value)}</strong><small>{pct(r.value/report.preoperative*100)}</small></li>)}</ul>
  
  {chart&&<details className="report-details"><summary>Inventario real y cantidades por activo</summary><AssetData/></details>}
 </div>;
}

export function RevenueResults(){
 const {selected}=useBusinessFilter();
 const [year,setYear]=useState<'total'|0|1>('total');
 const data=report.services.map((s,i)=>({...s,id:i,value:year==='total'?s.revenue[0]+s.revenue[1]:s.revenue[year]})).filter(s=>selected===null||s.id===selected);
 const sum=data.reduce((a,b)=>a+b.value,0);
 return <div className="operation-data"><SectionSummary>Comparamos cuánto esperamos vender en cada servicio. Las barras muestran ingresos antes de restar costos; puedes ver los 24 meses juntos o elegir un año.</SectionSummary>
  <FilterScope/>
  <div className="metrics">{[0,1].map(y=><div key={y}><span>Ventas esperadas · Año {y+1}</span><strong>{formatMXN(data.reduce((sum,r)=>sum+r.revenue[y],0))}</strong></div>)}</div>
  <div className="report-chart-head"><p className="report-number">{formatMXN(sum)}<small>{year==='total'?'Ingresos proyectados · 24 meses':`Ingresos proyectados · Año ${year+1}`}</small></p><div className="tabs" aria-label="Periodo de ingresos">{(['total',0,1] as const).map(v=><button type="button" key={v} className={year===v?'active':''} aria-pressed={year===v} onClick={()=>setYear(v)}>{v==='total'?'24 meses':`Año ${v+1}`}</button>)}</div></div>
  <div className="report-chart" aria-label="Ingresos por línea de negocio">
   <ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{top:15,right:15,bottom:15,left:0}}>
    <CartesianGrid stroke="#ffffff18" horizontal={false}/><XAxis type="number" tickFormatter={compact} stroke="#aaa" fontSize={11}/><YAxis type="category" dataKey="short" width={130} stroke="#ccc" fontSize={12} tickLine={false}/>
    <Tooltip cursor={{fill:'#ffffff08'}} contentStyle={tooltipStyle} itemStyle={{color:'#fff'}} labelStyle={{color:'#fff'}} formatter={v=>typeof v==='number'?formatMXN(v):v}/>
    <Bar dataKey="value" name="Ingresos (MXN)" fill="#d4ff44" radius={[0,4,4,0]}/>
   </BarChart></ResponsiveContainer>
  </div>
  <p className="report-takeaway">Cine & VFX concentra el <strong>{pct(12750000/totalRevenue*100)}</strong> de los ingresos de los 24 meses. El coworking crece entre años, pero ingresos y rentabilidad no son lo mismo.</p>
  <details className="report-details"><summary>Ver precios y cifras por servicio</summary><DataTable headers={['Servicio','Precio (MXN)','Año 1','Año 2']} rows={report.services.filter((_,i)=>selected===null||i===selected).map(s=>[s.name,formatMXN(s.price),formatMXN(s.revenue[0]),formatMXN(s.revenue[1])])}/></details>
  <details className="report-details"><summary>Unidades proyectadas · meses 1, 12 y 24</summary><DataTable headers={['Servicio','Mes 1','Mes 12','Mes 24']} rows={report.services.filter((_,i)=>selected===null||i===selected).map(s=>[s.name,...s.sales])}/><p>Las producciones cinematográficas se concentran en otros meses. Estos tres cortes no representan todo el volumen anual.</p></details>
  
 </div>;
}

export function AnnualResults(){
 return <div className="operation-data"><SectionSummary>Seguimos el dinero desde las ventas hasta la ganancia final. Restamos los costos, gastos e impuestos para comparar los resultados del primer y segundo año.</SectionSummary>
  <div className="metrics">{[0,1].map(i=><div key={i}><span>Margen operativo · Año {i+1}</span><strong>{pct(report.annual[5][i===0?'year1':'year2']/report.annual[0][i===0?'year1':'year2']*100)}</strong></div>)}<div><span>Utilidad neta · 24 meses</span><strong>{formatMXN(report.annual[10].year1+report.annual[10].year2)}</strong></div></div>
  <DataTable headers={['Concepto','Año 1 (MXN)','Año 2 (MXN)']} rows={report.annual.filter(r=>r.year1!==0||r.year2!==0).map(r=>[r.name,formatMXN(r.year1),formatMXN(r.year2)])}/>
  
 </div>;
}

export function MarginResults(){
 const {selected}=useBusinessFilter();
 const data=report.services.filter((_,i)=>selected===null||i===selected);
 return <div className="operation-data"><SectionSummary>De cada $100 vendidos, el margen bruto muestra lo que queda después de producir. El operativo también descuenta administración y venta; una barra negativa indica pérdida.</SectionSummary>
  <SectionFilter/>
  <div className="report-chart" aria-label="Márgenes brutos y operativos por línea de negocio">
   <ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{top:10,right:16,left:0,bottom:10}}>
    <CartesianGrid stroke="#ffffff18" horizontal={false}/><XAxis type="number" tickFormatter={v=>`${v}%`} stroke="#aaa" fontSize={11}/><YAxis type="category" dataKey="short" width={130} stroke="#ccc" tickLine={false} fontSize={12}/><ReferenceLine x={0} stroke="#eee"/>
    <Tooltip cursor={{fill:'#ffffff08'}} contentStyle={tooltipStyle} itemStyle={{color:'#fff'}} labelStyle={{color:'#fff'}} formatter={v=>typeof v==='number'?pct(v):v}/><Legend wrapperStyle={{fontSize:12}}/>
    <Bar dataKey="gross" name="Margen bruto" fill="#a5a0ff"/><Bar dataKey="operating" name="Margen operativo" fill="#d4ff44"/>
   </BarChart></ResponsiveContainer>
  </div>
  <p className="report-takeaway"><strong>Cine sostiene la rentabilidad.</strong> Coworking y residencias tienen margen bruto positivo, pero no cubren sus gastos operativos asignados. Requieren replantear precio, ocupación o estructura de costos.</p>
  <details className="report-details"><summary>Ver márgenes exactos</summary><DataTable headers={['Servicio','Margen bruto','Margen operativo']} rows={data.map(s=>[s.name,pct(s.gross),pct(s.operating)])}/></details>
  
 </div>;
}

export function CashflowResults(){
 return <div className="operation-data">
  <SectionSummary>La Curva J ayuda a entender el punto de equilibrio y la recuperación de la inversión. El equilibrio mensual llega cuando los ingresos del mes cubren sus costos y gastos; la recuperación ocurre cuando el dinero acumulado compensa la inversión inicial. En la línea sin financiamiento, el paso de negativo a positivo señala esa recuperación.</SectionSummary>
  
  <CashflowChart/>
  <div className="metrics">{[['2','Primer equilibrio operativo mensual'],['18','Primer cruce de recuperación'],['20','Recuperación sostenida']].map(([n,label])=><div key={n}><span>{label}</span><strong>≈ Mes {n}</strong></div>)}</div>
  
  <details className="report-details"><summary>Flujo acumulado por periodo</summary><DataTable headers={['Periodo','Sin financiamiento ≈ MXN','Con financiamiento ≈ MXN']} rows={cashflow.rows.map(r=>[r.period,formatMXN(r.without),formatMXN(r.with)])}/></details>
 </div>;
}

export function CostReport({kind='all',chart=false}:{kind?:'all'|'direct'|'indirect'|'labor'|'administration';chart?:boolean}){
 if(kind==='direct')return <ServiceCosts/>;
 if(kind==='labor')return <LaborData/>;
 if(kind==='administration')return <AdminData chart={chart}/>;
 if(kind==='indirect')return <IndirectData/>;
 return <SourceOverview/>;
}

export function CommercialReport(){
 return <div className="operation-data"><SectionSummary>Cada servicio busca clientes en canales distintos. Aquí mostramos cómo llegar a productoras y marcas, y cómo conectar con artistas y estudiantes.</SectionSummary><div className="report-cost-notes"><div><span className="mono">CINE / COMERCIAL · B2B</span><h3>LinkedIn → proyectos</h3><p>Portafolio y contacto con productoras, agencias y marcas. El reporte identifica LinkedIn como el canal que capta proyectos más profesionales; Instagram ofrece menor utilidad para estas líneas.</p></div><div><span className="mono">COWORKING / RESIDENCIAS</span><h3>Redes → comunidad</h3><p>Facebook e Instagram conectan con artistas, estudiantes y freelancers que buscan infraestructura y acompañamiento.</p></div></div></div>;
}

export function CostStructure(){
 const revenue=report.annual[0].year1+report.annual[0].year2;
 const rows=[report.annual[1],report.annual[3],report.annual[4],report.annual[5]].map((r,i)=>({name:['Producción','Administración','Venta y cobro','Utilidad operativa'][i],value:r.year1+r.year2,color:pieColor(i)}));
 return <div className="cost-structure"><h3>De cada $100 de ingresos</h3><SectionSummary>Así se reparte el dinero que entra durante los 24 meses: producción, administración, venta y ganancia operativa. Reúne las cuatro líneas de negocio; la ganancia operativa es lo que queda antes de depreciación e impuestos.</SectionSummary><div className="cost-strip" role="img" aria-label={rows.map(r=>`${r.name}: ${pct(r.value/revenue*100)}`).join(', ')}>{rows.map(r=><span key={r.name} title={`${r.name}: ${pct(r.value/revenue*100)} · ${formatMXN(r.value)}`} style={{width:`${r.value/revenue*100}%`,background:r.color}}/>)}</div><ul className="cost-cards">{rows.map(r=><li key={r.name}><span><i style={{background:r.color}}/>{r.name}</span><strong>{pct(r.value/revenue*100)}</strong><small>{formatMXN(r.value)} · 24 meses</small></li>)}</ul></div>;
}

export function ConclusionsReport(){
 return <div className="operation-data"><SectionSummary>Reunimos ventas, costos y tiempo de recuperación para decidir si conviene invertir. También revisamos cuánto pueden bajar las ventas o los precios antes de que la ganancia se acerque a cero.</SectionSummary>
  <div className="report-decision"><h3>Invertir, con condiciones.</h3><p>El modelo proyecta {formatMXN(1793131.27)} de utilidad neta acumulada, pero la recuperación sostenida se estima cerca del mes 20. Antes de operar: cartera de clientes, proyectos confirmados y control de los costos fijos.</p></div>
  <div className="report-cost-notes"><div><h3>−12% en ventas</h3><p>Una caída aproximada de este tamaño acerca la utilidad antes de impuestos a cero.</p></div><div><h3>−11% en precios</h3><p>Reducir precios con costos casi constantes elimina rápidamente la rentabilidad.</p></div></div>
  
  <p className="report-takeaway">Una buena idea creativa necesita costos reales, precios adecuados y una estrategia comercial que la vuelva viable.</p>
 </div>;
}

export function QuestionsReport(){
 const [query,setQuery]=useState('');
 const filtered=questions.map((item,index)=>({...item,index})).filter(item=>`${item.question} ${item.answer}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(query.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()));
 return <div className="operation-data"><SectionSummary>Estas preguntas reúnen las ideas principales del proyecto: inversión, ventas, costos y resultados. Abre una respuesta o busca un tema para entenderlo con más detalle.</SectionSummary>
  <label className="report-search">Buscar en las preguntas<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Inversión, costos, recuperación…"/></label>
  <p className="data-note" role="status">{filtered.length} de {questions.length} preguntas.</p>
  <div className="qa-list">{filtered.map(item=><details key={item.index}><summary><span>{String(item.index+1).padStart(2,'0')}</span>{item.question}<b aria-hidden="true">+</b></summary><div className="qa-answer">{item.table&&<DataTable headers={item.table.headers} rows={item.table.rows}/>}<p>{item.answer}</p></div></details>)}</div>
  
 </div>;
}

export function ReportSection({id,n,title,children,link,featured=false}:{id:string;n:string;title:string;children:React.ReactNode;link?:string;featured?:boolean}){
 return <section id={id} className={'section report-section'+(featured?' featured-chart':'')} data-reveal><div className="eyebrow"><span>{featured?`GRÁFICA ${n}`:`/${n}`}</span>{featured?'ANÁLISIS FINANCIERO':'WE AND MOTION'}<span>↘</span></div><div className="section-heading"><h2>{title}<span>↗</span></h2>{link&&<Link data-route href={link} className="pill">Ver capítulo ↗</Link>}</div>{children}</section>;
}
