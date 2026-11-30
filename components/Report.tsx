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
import {usePrintMode} from './PrintMode';
import {ServiceCosts,LaborData,AdminData,IndirectData,SourceOverview,AssetData,SectionFilter} from './SectionData';
import {FilterScope,useBusinessFilter} from './BusinessFilter';

const compact=(n:number)=>Math.abs(n)>=1e6?`${(n/1e6).toLocaleString('es-MX',{maximumFractionDigits:1})} M`:Math.abs(n)>=1000?`${Math.round(n/1000)} mil`:`${n}`;
const pct=(n:number)=>`${n.toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2})}%`;
const totalRevenue=report.services.reduce((sum,s)=>sum+s.revenue[0]+s.revenue[1],0);
const tooltipStyle={backgroundColor:'#111',color:'#fff',border:'1px solid #777',borderRadius:8};

export function InvestmentReport({chart=false}:{chart?:boolean}){
 return <div className="report-investment"><SectionSummary>Para iniciar WeMo necesitamos {formatMXN(report.initial)}. La mayor parte prepara el estudio para producir VFX. El resto sostiene la operación mientras los proyectos empiezan a generar ingresos.</SectionSummary>
  <div className="funding-total"><span className="mono">INVERSIÓN INICIAL / MXN</span><strong>{formatMXN(report.initial)}</strong><p>La inversión reúne el equipo de producción, las licencias, el mobiliario y el capital de trabajo del estudio.</p></div>
  <div className="funding-split">
   <div><span>Inversión preoperativa</span><strong>{formatMXN(report.preoperative)}</strong><small>74.4% del total</small><p>Es lo que invertimos antes de abrir WeMo en equipo, licencias y preparación del estudio.</p></div>
   <div><span>Capital de trabajo</span><strong>{formatMXN(report.workingCapital)}</strong><small>25.6% · cobertura de flujos negativos</small><p>Es el dinero disponible para pagar nómina, renta y otros gastos mientras los ingresos no alcanzan para cubrirlos.</p></div>
  </div>
  {chart&&<div className="chart-panel"><span className="mono">DISTRIBUCIÓN PREOPERATIVA / MXN</span><SectionSummary>El equipo concentra el {pct(report.investment[0].value/report.preoperative*100)} de la inversión previa a abrir. Las estaciones de trabajo son la compra principal de WeMo. El software ocupa el segundo lugar y nos permite realizar composición, animación y simulación.</SectionSummary><Chart kind="pie" data={report.investment} format="mxn"/></div>}
  <div className="report-cost-notes investment-uses">{[['Equipo','Estaciones e infraestructura para producir VFX y atender a usuarios.'],['Software','Licencias profesionales para composición, CGI y simulación.'],['Mobiliario','Puestos de trabajo y espacios de colaboración.']].map(([name,use])=><div key={name}><h3>{name}</h3><p>{use}</p></div>)}</div>
  <ul className="report-ledger">{report.investment.map((r,i)=><li key={r.name}><i style={{background:pieColor(i)}}/><span>{r.name}</span><strong>{formatMXN(r.value)}</strong><small>{pct(r.value/report.preoperative*100)}</small></li>)}</ul>
  
  {chart&&<details className="report-details"><summary>Inventario real y cantidades por activo</summary><AssetData/></details>}
 </div>;
}

export function RevenueResults(){
 const printing=usePrintMode();
 const {selected}=useBusinessFilter();
 const [year,setYear]=useState<'total'|0|1>('total');
 const data=report.services.map((s,i)=>({...s,id:i,value:year==='total'?s.revenue[0]+s.revenue[1]:s.revenue[year]})).filter(s=>selected===null||s.id===selected);
 const sum=data.reduce((a,b)=>a+b.value,0);
 return <div className="operation-data"><SectionSummary>{selected===null?<>WeMo proyecta {formatMXN(sum)} de ingresos en {year==='total'?'los 24 meses del modelo':`el año ${year+1}`}. Las barras muestran cuánto aportan cine, publicidad, coworking y residencias antes de pagar los costos del estudio.</>:<>En {report.services[selected].name}, proyectamos {formatMXN(sum)} de ingresos en {year==='total'?'los 24 meses del modelo':`el año ${year+1}`}. Esta vista muestra las ventas de esa línea antes de descontar su producción y sus gastos.</>}</SectionSummary>
  <FilterScope/>
  <div className="metrics">{[0,1].map(y=><div key={y}><span>Ventas esperadas · Año {y+1}</span><strong>{formatMXN(data.reduce((sum,r)=>sum+r.revenue[y],0))}</strong></div>)}</div>
  <div className="report-chart-head"><p className="report-number">{formatMXN(sum)}<small>{year==='total'?'Ingresos proyectados · 24 meses':`Ingresos proyectados · Año ${year+1}`}</small></p><div className="tabs" aria-label="Periodo de ingresos">{(['total',0,1] as const).map(v=><button type="button" key={v} className={year===v?'active':''} aria-pressed={year===v} onClick={()=>setYear(v)}>{v==='total'?'24 meses':`Año ${v+1}`}</button>)}</div></div>
  <div className="report-chart" aria-label="Ingresos por línea de negocio">
   <ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{top:15,right:15,bottom:15,left:0}}>
    <CartesianGrid stroke="#ffffff18" horizontal={false}/><XAxis type="number" tickFormatter={compact} stroke="#aaa" fontSize={11}/><YAxis type="category" dataKey="short" width={130} stroke="#ccc" fontSize={12} tickLine={false}/>
    <Tooltip cursor={{fill:'#ffffff08'}} contentStyle={tooltipStyle} itemStyle={{color:'#fff'}} labelStyle={{color:'#fff'}} formatter={v=>typeof v==='number'?formatMXN(v):v}/>
    <Bar isAnimationActive={!printing} dataKey="value" name="Ingresos (MXN)" fill="#d4ff44" radius={[0,4,4,0]}/>
   </BarChart></ResponsiveContainer>
  </div>
  <p className="report-takeaway">{selected===null?<>Cine y VFX comercial generan la mayor parte de las ventas de WeMo. En los 24 meses, cine aporta el <strong>{pct(12750000/totalRevenue*100)}</strong> de los ingresos. Nuestra proyección depende principalmente de conseguir y entregar esos proyectos.</>:<>{['Los proyectos de cine pasan de $6,000,000 en el primer año a $6,750,000 en el segundo. Esta línea concentra el mayor ingreso por producción de WeMo.','El VFX comercial pasa de $3,960,000 a $4,680,000 entre ambos años. Las campañas y piezas para marcas complementan los proyectos de cine del estudio.','El coworking pasa de $237,500 a $514,500 entre ambos años. La proyección contempla un uso creciente de las estaciones del estudio.','Las residencias proyectan $708,000 en el primer año y $696,000 en el segundo. Su aportación se mantiene cercana entre años y combina ingresos con el apoyo a proyectos artísticos.'][selected]}</>}</p>
  <details className="report-details"><summary>Ver precios y cifras por servicio</summary><DataTable headers={['Servicio','Precio (MXN)','Año 1','Año 2']} rows={report.services.filter((_,i)=>selected===null||i===selected).map(s=>[s.name,formatMXN(s.price),formatMXN(s.revenue[0]),formatMXN(s.revenue[1])])}/></details>
  <details className="report-details"><summary>Unidades proyectadas · meses 1, 12 y 24</summary><DataTable headers={['Servicio','Mes 1','Mes 12','Mes 24']} rows={report.services.filter((_,i)=>selected===null||i===selected).map(s=>[s.name,...s.sales])}/><p>En los meses 1, 12 y 24 no proyectamos entregas de cine. Los ingresos de esa línea se concentran en otros momentos del calendario de producción de WeMo.</p></details>
  
 </div>;
}

export function AnnualResults(){
 return <div className="operation-data"><SectionSummary>WeMo proyecta más ventas en el segundo año y un crecimiento menor de sus costos de producción. La utilidad neta pasa de {formatMXN(report.annual[10].year1)} a {formatMXN(report.annual[10].year2)}. La tabla muestra cómo llegamos a esos resultados después de cubrir los gastos e impuestos.</SectionSummary>
  <div className="metrics">{[0,1].map(i=><div key={i}><span>Margen operativo · Año {i+1}</span><strong>{pct(report.annual[5][i===0?'year1':'year2']/report.annual[0][i===0?'year1':'year2']*100)}</strong></div>)}<div><span>Utilidad neta · 24 meses</span><strong>{formatMXN(report.annual[10].year1+report.annual[10].year2)}</strong></div></div>
  <DataTable headers={['Concepto','Año 1 (MXN)','Año 2 (MXN)']} rows={report.annual.filter(r=>r.year1!==0||r.year2!==0).map(r=>[r.name,formatMXN(r.year1),formatMXN(r.year2)])}/>
  
 </div>;
}

export function MarginResults(){
 const printing=usePrintMode();
 const {selected}=useBusinessFilter();
 const data=report.services.filter((_,i)=>selected===null||i===selected);
 return <div className="operation-data"><SectionSummary>{selected===null?<>Las cuatro líneas de WeMo tienen margen bruto positivo. Después de cubrir administración y venta, cine y VFX comercial conservan ganancias. Coworking y residencias tienen margen operativo negativo porque sus ingresos proyectados no alcanzan para cubrir los gastos de administración y venta que tienen asignados. Ambos servicios buscan aprovechar el espacio disponible del estudio. Las residencias también priorizan el apoyo a artistas y la promoción cultural.</>:<>En {report.services[selected].name}, el margen bruto es {pct(report.services[selected].gross)} y el operativo es {pct(report.services[selected].operating)}. {report.services[selected].operating>0?'La línea conserva una ganancia después de producir y cubrir los gastos que tiene asignados.':'Las ventas proyectadas cubren la producción, pero no alcanzan para cubrir los gastos operativos que tiene asignados.'}</>}</SectionSummary>
  <SectionFilter/>
  <div className="report-chart" aria-label="Márgenes brutos y operativos por línea de negocio">
   <ResponsiveContainer width="100%" height="100%"><BarChart data={data} layout="vertical" margin={{top:10,right:16,left:0,bottom:10}}>
    <CartesianGrid stroke="#ffffff18" horizontal={false}/><XAxis type="number" tickFormatter={v=>`${v}%`} stroke="#aaa" fontSize={11}/><YAxis type="category" dataKey="short" width={130} stroke="#ccc" tickLine={false} fontSize={12}/><ReferenceLine x={0} stroke="#eee"/>
    <Tooltip cursor={{fill:'#ffffff08'}} contentStyle={tooltipStyle} itemStyle={{color:'#fff'}} labelStyle={{color:'#fff'}} formatter={v=>typeof v==='number'?pct(v):v}/><Legend wrapperStyle={{fontSize:12}}/>
    <Bar isAnimationActive={!printing} dataKey="gross" name="Margen bruto" fill="#a5a0ff"/><Bar isAnimationActive={!printing} dataKey="operating" name="Margen operativo" fill="#d4ff44"/>
   </BarChart></ResponsiveContainer>
  </div>
  <p className="report-takeaway">{selected===null?<>Cine tiene el mayor margen operativo, con <strong>{pct(report.services[0].operating)}</strong>. VFX comercial alcanza {pct(report.services[1].operating)}. Esta diferencia explica por qué los proyectos cinematográficos son centrales para la rentabilidad de WeMo.</>:<>{['La especialización en CGI, composición y simulación permite a WeMo cobrar $750,000 por producción cinematográfica. En nuestro modelo, ese precio sostiene el margen operativo más alto de las cuatro líneas.','La producción comercial deja una ganancia operativa menor que cine. Mantener el control del equipo y de los recursos por proyecto es importante para conservar ese margen.','El coworking aprovecha las estaciones del estudio, pero su ocupación y sus ingresos proyectados todavía no cubren todos los gastos asignados. Necesitamos revisar esa relación para que el servicio sea rentable.','Las residencias apoyan el desarrollo de proyectos artísticos. En la proyección actual, sus ingresos no cubren todos los gastos asignados y necesitamos revisar cómo sostener ese apoyo.'][selected]}</>}</p>
  <p className="report-takeaway">Como lección aprendida, necesitamos evaluar la viabilidad del coworking y las residencias y replantear sus costos, precios y ocupación. Aprovechar el espacio de WeMo y apoyar a artistas requiere una estructura que también pueda sostenerse económicamente.</p>
  <details className="report-details"><summary>Ver márgenes exactos</summary><DataTable headers={['Servicio','Margen bruto','Margen operativo']} rows={data.map(s=>[s.name,pct(s.gross),pct(s.operating)])}/></details>
  
 </div>;
}

export function CashflowResults(){
 return <div className="operation-data">
  <SectionSummary>La Curva J muestra cómo WeMo recupera los {formatMXN(report.initial)} necesarios para abrir el estudio. El modelo sitúa el equilibrio mensual cerca del mes {report.milestones.firstMonthly}, cuando los ingresos cubren los costos y gastos del mes. La línea sin financiamiento cruza a positivo alrededor del mes {report.milestones.firstRecovery}, vuelve a bajar en el mes 19 y mantiene la recuperación desde cerca del mes {report.milestones.sustainedRecovery}.</SectionSummary>
  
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
 return <div className="operation-data"><SectionSummary>Para los proyectos de cine y publicidad de WeMo, buscamos contacto con productoras y agencias en LinkedIn. Para coworking y residencias, usamos Facebook e Instagram para acercarnos a artistas y estudiantes.</SectionSummary><div className="report-cost-notes"><div><span className="mono">CINE / COMERCIAL · B2B</span><h3>LinkedIn → proyectos</h3><p>Presentamos nuestro portafolio de VFX a productoras, agencias y marcas que necesitan resolver proyectos de cine o publicidad. El objetivo es convertir ese contacto en proyectos para el estudio.</p></div><div><span className="mono">COWORKING / RESIDENCIAS</span><h3>Redes → comunidad</h3><p>Estos canales nos acercan a artistas y estudiantes que pueden usar las estaciones de WeMo o desarrollar un proyecto con el acompañamiento de una residencia.</p></div></div></div>;
}

export function CostStructure(){
 const revenue=report.annual[0].year1+report.annual[0].year2;
 const rows=[report.annual[1],report.annual[3],report.annual[4],report.annual[5]].map((r,i)=>({name:['Producción','Administración','Venta y cobro','Utilidad operativa'][i],value:r.year1+r.year2,color:pieColor(i)}));
 return <div className="cost-structure"><h3>Cómo se distribuyen los ingresos</h3><SectionSummary>Producción representa el 57.39% de los ingresos de WeMo, administración el 24.59% y venta y cobro el 1.94%. El 16.08% restante es utilidad operativa. En la gráfica vemos que producir los proyectos concentra la mayor parte de los ingresos del estudio. Los porcentajes reúnen las cuatro líneas de negocio durante los 24 meses.</SectionSummary><div className="cost-strip" role="img" aria-label={rows.map(r=>`${r.name}: ${pct(r.value/revenue*100)}`).join(', ')}>{rows.map(r=><span key={r.name} title={`${r.name}: ${pct(r.value/revenue*100)} · ${formatMXN(r.value)}`} style={{width:`${r.value/revenue*100}%`,background:r.color}}/>)}</div><ul className="cost-cards">{rows.map(r=><li key={r.name}><span><i style={{background:r.color}}/>{r.name}</span><strong>{pct(r.value/revenue*100)}</strong><small>{formatMXN(r.value)} · 24 meses</small></li>)}</ul></div>;
}

export function ConclusionsReport(){
 return <div className="operation-data"><SectionSummary>La rentabilidad de WeMo depende principalmente de los proyectos de cine y publicidad. La proyección muestra una recuperación sostenida cerca del mes 20. Para llegar a ese punto necesitamos mantener proyectos suficientes y controlar los gastos del estudio.</SectionSummary>
  <div className="report-decision"><h3>Invertir, con condiciones.</h3><p>WeMo proyecta {formatMXN(report.annual[10].year1+report.annual[10].year2)} de utilidad neta en 24 meses. Consideraríamos invertir con una cartera de clientes y proyectos confirmados que ayuden a cubrir la nómina, la renta y las licencias desde el arranque.</p></div>
  <div className="report-cost-notes"><div><h3>Caída del 12% en ventas</h3><p>En el análisis de WeMo, una caída aproximada del 12% en las ventas acerca la utilidad antes de impuestos a cero. La nómina, la renta y las licencias siguen pesando aunque tengamos menos proyectos.</p></div><div><h3>Reducción del 11% en precios</h3><p>Una reducción aproximada del 11% en los precios también acerca esa utilidad a cero. Cobrar menos por nuestros servicios deja menos dinero para cubrir la estructura del estudio.</p></div></div>
  
  <p className="report-takeaway">Nuestro reto es sostener la demanda de VFX y encontrar una forma de operar el coworking y las residencias que sus ingresos puedan mantener.</p>
 </div>;
}

export function QuestionsReport(){
 const [query,setQuery]=useState('');
 const filtered=questions.map((item,index)=>({...item,index})).filter(item=>`${item.question} ${item.answer}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(query.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()));
 return <div className="operation-data"><SectionSummary>Las respuestas explican cómo se financia WeMo, qué esperamos vender y qué resultados proyectamos. También reúnen las decisiones que debemos tomar sobre los servicios, el equipo y la recuperación de la inversión.</SectionSummary>
  <label className="report-search">Buscar en las preguntas<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Inversión, costos, recuperación…"/></label>
  <p className="data-note" role="status">{filtered.length} de {questions.length} preguntas.</p>
  <div className="qa-list">{filtered.map(item=><details key={item.index}><summary><span>{String(item.index+1).padStart(2,'0')}</span>{item.question}<b aria-hidden="true">+</b></summary><div className="qa-answer">{item.table&&<DataTable headers={item.table.headers} rows={item.table.rows}/>}<p>{item.answer}</p></div></details>)}</div>
  
 </div>;
}

export function ReportSection({id,n,title,children,link,featured=false}:{id:string;n:string;title:string;children:React.ReactNode;link?:string;featured?:boolean}){
 return <section id={id} className={'section report-section'+(featured?' featured-chart':'')} data-reveal><div className="eyebrow"><span>{featured?`GRÁFICA ${n}`:`/${n}`}</span>{featured?'ANÁLISIS FINANCIERO':'WE AND MOTION'}<span>↘</span></div><div className="section-heading"><h2>{title}<span>↗</span></h2>{link&&<Link data-route href={link} className="pill">Ver capítulo ↗</Link>}</div>{children}</section>;
}
