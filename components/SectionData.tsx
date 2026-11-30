'use client';
import {useState} from 'react';
import {BarChart,Bar,ResponsiveContainer,CartesianGrid,XAxis,YAxis,Tooltip} from 'recharts';
import data from '@/data/section-summaries.json';
import {businesses} from '@/data/content';
import {useBusinessFilter,FilterScope} from './BusinessFilter';
import DataTable from './DataTable';
import SectionSummary from './SectionSummary';
import Chart,{pieColor} from './Chart';
const money=(n:number)=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
const sum=(ns:number[])=>ns.reduce((a,b)=>a+b,0);
const unit=(s:string)=>s==='monthly'?'Mensual':'Por hora';
export function SectionFilter(){
 const {selected,toggle,clear}=useBusinessFilter();
 return <div className="section-data-filter"><label>Modelo de negocio<select value={selected??'all'} onChange={e=>{if(e.target.value==='all')clear();else if(Number(e.target.value)!==selected)toggle(Number(e.target.value));}}><option value="all">Todos los modelos</option>{businesses.map((b,i)=><option key={b} value={i}>{b}</option>)}</select></label><FilterScope/></div>;
}
function Bars({rows,label}:{rows:{name:string;value:number}[];label:string}){
 rows=rows.filter(r=>r.name.trim()&&Number.isFinite(r.value)&&r.value!==0);
 if(!rows.length)return null;
 return <div className="source-bars" style={{height:Math.max(250,rows.length*42)}} role="img" aria-label={label}><ResponsiveContainer width="100%" height="100%"><BarChart data={rows} layout="vertical" margin={{left:0,right:16,top:10,bottom:10}}><CartesianGrid stroke="#ffffff18" horizontal={false}/><XAxis type="number" tickFormatter={v=>`${Number(v)/1000} mil`} stroke="#aaa" fontSize={11}/><YAxis type="category" dataKey="name" width={145} tickFormatter={v=>String(v).length>24?String(v).slice(0,23)+'…':String(v)} stroke="#ccc" tickLine={false} fontSize={11}/><Tooltip cursor={{fill:'#ffffff08'}} contentStyle={{background:'#111',border:'1px solid #777',color:'#fff'}} itemStyle={{color:'#fff'}} labelStyle={{color:'#fff'}} formatter={v=>typeof v==='number'?money(v):v}/><Bar dataKey="value" name="MXN" fill="#d4ff44" radius={[0,4,4,0]}/></BarChart></ResponsiveContainer></div>;
}

export function ServiceCosts(){
 const {selected}=useBusinessFilter();
 const rows=data.services.filter((s,i)=>(selected===null||i===selected)&&Number.isFinite(s.total)&&s.total>0);
 const hasMaterials=rows.some(s=>s.materials>0);
 const requirements=rows.map(s=>({...s,requirements:s.requirements.filter(r=>r.name.trim()&&r.cost>0&&r.unitsRequired>0)})).filter(s=>s.requirements.length>0);
 if(!rows.length)return null;
 return <div className="operation-data source-services"><SectionFilter/><h3 className="report-subheading">Costo unitario por servicio</h3><SectionSummary>Para cada servicio sumamos los insumos y el trabajo del equipo. Son importes por unidad de servicio; los gastos de oficina se muestran por separado.</SectionSummary><Bars rows={rows.map(s=>({name:s.name,value:s.total}))} label="Costo unitario registrado por servicio, en MXN"/><DataTable headers={['Servicio',...(hasMaterials?['Materia prima / unidad']:[]),'Mano de obra / unidad','Total / unidad']} rows={rows.map(s=>[s.name,...(hasMaterials?[s.materials>0?money(s.materials):'']:[]),s.labor>0?money(s.labor):'',money(s.total)])}/>{requirements.map(s=><details className="report-details" key={s.name}><summary>Requerimientos · {s.name}</summary><DataTable headers={['Insumo','Unidades por presentación','Precio / presentación','Unidades requeridas','Costo registrado']} rows={s.requirements.map(r=>[r.name,r.unitsPerPack,money(r.packPrice),r.unitsRequired,money(r.cost)])}/></details>)}</div>;
}

export function LaborData(){
 const {selected}=useBusinessFilter();
 const rows=data.labor.filter(r=>r.name.trim()&&r.people>0&&(selected===null?r.subtotal>0:(r.allocations[selected]??0)>0));
 const assigned=sum(rows.map(r=>selected===null?r.subtotal:r.allocations[selected]??0));
 if(!rows.length)return null;
 return <div className="operation-data source-labor"><SectionFilter/><h3 className="report-subheading">Mano de obra operativa</h3><SectionSummary>Mostramos cuánto cuesta el equipo operativo al mes, contando las personas y la remuneración de cada rol. Al elegir un servicio, ves la asignación registrada para esa línea.</SectionSummary><div className="metrics"><div><span>{selected===null?'Personal operativo · mensual':'Personal asignado · mensual'}</span><strong>{money(assigned)}</strong></div><div><span>Personas en el equipo{selected!==null?' vinculado':''}</span><strong>{sum(rows.map(r=>r.people))}</strong></div></div><Bars rows={rows.map(r=>({name:r.name,value:selected===null?r.subtotal:r.allocations[selected]??0}))} label={selected===null?'Personal operativo por rol, MXN mensuales':'Asignación registrada de personal por rol, MXN mensuales'}/><DataTable headers={['Rol','Modalidad','Personas',selected===null?'Subtotal mensual':'Asignación mensual']} rows={rows.map(r=>[r.name,unit(r.type),r.people,money(selected===null?r.subtotal:r.allocations[selected]??0)])}/></div>;
}

export function AdminData({chart=true}:{chart?:boolean}){
 const {selected}=useBusinessFilter();const [year,setYear]=useState(0);const share=selected===null?1:data.officeShares[year][selected]/100;
 const office=data.office.filter(r=>r.name.trim()&&r.monthly>0);
 const rows=office.map(r=>({name:r.name,value:r.monthly*share})).filter(r=>r.value>0);
 const staff=data.adminStaff.filter(r=>r.name.trim()&&r.people>0&&r.subtotal>0);
 const total=sum(rows.map(r=>r.value));
 const pie=(selected===null?[...rows,{name:'Personal administrativo',value:data.totals.adminPersonnelMonthly}]:rows).filter(r=>r.value>0);
 if(!rows.length&&!staff.length)return null;
 return <div className="operation-data source-admin"><SectionFilter/><SectionSummary>Incluye renta, servicios, suministros y personal administrativo. La gráfica muestra el total del estudio; al elegir un servicio, muestra la parte de los gastos de oficina que le corresponde.</SectionSummary><div className="tabs" aria-label="Año de asignación administrativa">{[0,1].map(y=><button key={y} type="button" className={y===year?'active':''} aria-pressed={y===year} onClick={()=>setYear(y)}>Año {y+1}</button>)}</div><div className="metrics"><div><span>Gastos de oficina · mes {selected===null?'':`· ${share*100}% asignado`}</span><strong>{money(total)}</strong></div><div><span>{selected===null?'Oficina + personal administrativo · mes':'Oficina asignada · 12 meses a la misma base'}</span><strong>{money(selected===null?data.totals.adminMonthly:total*12)}</strong></div></div>{chart&&pie.length>0&&<div className="chart-panel"><span className="mono">{selected===null?'COMPOSICIÓN ADMINISTRATIVA MENSUAL':'GASTOS DE OFICINA ASIGNADOS / MES'}</span><Chart kind="pie" data={pie} format="mxn"/><ul className="pie-legend">{pie.map((r,i)=><li key={r.name} className="ledger-row"><i style={{background:pieColor(i)}}/>{r.name}<span>{money(r.value)}</span></li>)}</ul></div>}<DataTable headers={['Gasto de oficina','Base mensual','Asignación seleccionada / mes']} rows={office.map(r=>[r.name,money(r.monthly),money(r.monthly*share)])}/>{staff.length>0&&<details className="report-details"><summary>Personal administrativo · estudio completo</summary><DataTable headers={['Rol','Personas','Salario / persona','Subtotal mensual']} rows={staff.map(r=>[r.name,r.people,money(r.salary),money(r.subtotal)])}/></details>}</div>;
}

export function AssetData(){
 const {selected}=useBusinessFilter();const assets=data.assets.filter(r=>r.name.trim()&&r.quantity>0&&r.total>0);const known=assets.filter(r=>r.businesses!==null&&(selected===null||r.businesses.includes(selected)));const shared=assets.filter(r=>r.businesses===null);const rows=selected===null?assets:known;
 const table=(rs:typeof data.assets)=><DataTable headers={['Activo','Categoría','Costo unitario','Cantidad','Total']} rows={rs.map(r=>[r.name,r.category,money(r.unitCost),r.quantity,money(r.total)])}/>;
 return <div className="operation-data source-assets"><SectionFilter/><h3 className="report-subheading">Activos y capacidad instalada</h3><SectionSummary>Son las herramientas y el espacio de trabajo que necesita el estudio: computadoras, monitores, mobiliario, red y maquinaria. La tabla multiplica el precio de cada activo por la cantidad de unidades que compramos.</SectionSummary><div className="metrics"><div><span>Inversión física · estudio completo</span><strong>{money(data.totals.physicalInvestment)}</strong></div><div><span>Estaciones de alto rendimiento · estudio completo</span><strong>15</strong></div></div>{rows.length>0&&table(rows)}{selected!==null&&shared.length>0&&<details className="report-details" open><summary>Infraestructura del estudio</summary>{table(shared)}</details>}</div>;
}

export function IndirectData(){
 const rows=data.indirect.filter(r=>r.name.trim()&&r.monthly>0);
 if(!rows.length)return null;
 return <div className="operation-data source-indirect"><h3 className="report-subheading">Mantenimiento e infraestructura</h3><SectionSummary>Sumamos el mantenimiento técnico y las refacciones de maquinaria. Puedes ver cuánto se paga al mes y cuánto representa durante los 24 meses del proyecto.</SectionSummary><div className="metrics"><div><span>Base mensual · mantenimiento</span><strong>{money(sum(rows.map(r=>r.monthly)))}</strong></div><div><span>Periodos 1–24 · a la misma base</span><strong>{money(sum(rows.map(r=>r.monthly*(r.end-r.start+1))))}</strong></div></div><DataTable headers={['Concepto','Mensual','Inicio','Final','Total del periodo']} rows={rows.map(r=>[r.name,money(r.monthly),r.start,r.end,money(r.monthly*(r.end-r.start+1))])}/></div>;
}

export function SourceOverview(){
 return <div className="source-overview"><SectionFilter/><h3 className="report-subheading">Costos y recursos por sección</h3><SectionSummary>Aquí detallamos lo que usamos para producir y lo que pagamos para operar: insumos, personal, oficina y mantenimiento. El filtro se aplica a los datos asignados a cada servicio.</SectionSummary><details className="report-details"><summary>Insumos y costos unitarios por modelo</summary><ServiceCosts/></details><details className="report-details"><summary>Personal operativo y asignación por servicio</summary><LaborData/></details><details className="report-details"><summary>Gastos administrativos y distribución</summary><AdminData/></details><details className="report-details"><summary>Mantenimiento e infraestructura recurrente</summary><IndirectData/></details></div>;
}
