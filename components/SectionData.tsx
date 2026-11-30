'use client';
import {useState} from 'react';
import {BarChart,Bar,ResponsiveContainer,CartesianGrid,XAxis,YAxis,Tooltip} from 'recharts';
import data from '@/data/section-summaries.json';
import {businesses} from '@/data/content';
import {useBusinessFilter,FilterScope} from './BusinessFilter';
import DataTable from './DataTable';
import SectionSummary from './SectionSummary';
import {usePrintMode} from './PrintMode';
import Chart,{pieColor} from './Chart';
const money=(n:number)=>new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',minimumFractionDigits:2,maximumFractionDigits:2}).format(n);
const sum=(ns:number[])=>ns.reduce((a,b)=>a+b,0);
const displayNames:Record<string,string>={'Amenities - Café':'Café para el estudio','No-break y reguladores por estación':'Respaldo eléctrico y reguladores por estación'};
const displayName=(name:string)=>displayNames[name]??name;
const unit=(s:string)=>s==='monthly'?'Mensual':'Por hora';
export function SectionFilter(){
 const {selected,toggle,clear}=useBusinessFilter();
 return <div className="section-data-filter"><label>Modelo de negocio<select value={selected??'all'} onChange={e=>{if(e.target.value==='all')clear();else if(Number(e.target.value)!==selected)toggle(Number(e.target.value));}}><option value="all">Todos los modelos</option>{businesses.map((b,i)=><option key={b} value={i}>{b}</option>)}</select></label><FilterScope/></div>;
}
function Bars({rows,label}:{rows:{name:string;value:number}[];label:string}){
 const printing=usePrintMode();
 rows=rows.filter(r=>r.name.trim()&&Number.isFinite(r.value)&&r.value!==0);
 if(!rows.length)return null;
 return <div className="source-bars" style={{height:Math.max(250,rows.length*42)}} role="img" aria-label={label}><ResponsiveContainer width="100%" height="100%"><BarChart data={rows} layout="vertical" margin={{left:0,right:16,top:10,bottom:10}}><CartesianGrid stroke="#ffffff18" horizontal={false}/><XAxis type="number" tickFormatter={v=>`${Number(v)/1000} mil`} stroke="#aaa" fontSize={11}/><YAxis type="category" dataKey="name" width={145} tickFormatter={v=>String(v).length>24?String(v).slice(0,23)+'…':String(v)} stroke="#ccc" tickLine={false} fontSize={11}/><Tooltip cursor={{fill:'#ffffff08'}} contentStyle={{background:'#111',border:'1px solid #777',color:'#fff'}} itemStyle={{color:'#fff'}} labelStyle={{color:'#fff'}} formatter={v=>typeof v==='number'?money(v):v}/><Bar isAnimationActive={!printing} dataKey="value" name="MXN" fill="#d4ff44" radius={[0,4,4,0]}/></BarChart></ResponsiveContainer></div>;
}

export function ServiceCosts(){
 const {selected}=useBusinessFilter();
 const rows=data.services.filter((s,i)=>(selected===null||i===selected)&&Number.isFinite(s.total)&&s.total>0);
 const hasMaterials=rows.some(s=>s.materials>0);
 const requirements=rows.map(s=>({...s,requirements:s.requirements.filter(r=>r.name.trim()&&r.cost>0&&r.unitsRequired>0)})).filter(s=>s.requirements.length>0);
 if(!rows.length)return null;
 return <div className="operation-data source-services"><SectionFilter/><h3 className="report-subheading">Costo unitario por servicio</h3><SectionSummary>{selected===null?<>En el presupuesto de WeMo, cine figura con el mayor costo por servicio. Sus insumos incluyen render externo y almacenamiento. En coworking y residencias, los importes mostrados corresponden al trabajo del equipo.</>:<>{['Los proyectos de cine de WeMo requieren render externo y almacenamiento físico. El presupuesto reúne esos insumos y el trabajo del equipo en el costo unitario que muestra la gráfica.','Para VFX comercial, WeMo considera render externo, almacenamiento y respaldos por proyecto. El trabajo del equipo representa la mayor parte del costo unitario mostrado.','El costo que aparece para coworking corresponde al trabajo del equipo que atiende este servicio en WeMo. La tabla muestra ese importe por servicio.','El costo que aparece para las residencias corresponde al trabajo del equipo que acompaña estos proyectos en WeMo. La tabla muestra ese importe por servicio.'][selected]}</>}</SectionSummary><Bars rows={rows.map(s=>({name:s.name,value:s.total}))} label="Costo unitario registrado por servicio, en MXN"/><DataTable headers={['Servicio',...(hasMaterials?['Materia prima / unidad']:[]),'Mano de obra / unidad','Total / unidad']} rows={rows.map(s=>[s.name,...(hasMaterials?[s.materials>0?money(s.materials):'']:[]),s.labor>0?money(s.labor):'',money(s.total)])}/>{requirements.map(s=><details className="report-details" key={s.name}><summary>Requerimientos · {s.name}</summary><DataTable headers={['Insumo','Unidades por presentación','Precio / presentación','Unidades requeridas','Costo registrado']} rows={s.requirements.map(r=>[r.name,r.unitsPerPack,money(r.packPrice),r.unitsRequired,money(r.cost)])}/></details>)}</div>;
}

export function LaborData(){
 const {selected}=useBusinessFilter();
 const rows=data.labor.filter(r=>r.name.trim()&&r.people>0&&(selected===null?r.subtotal>0:(r.allocations[selected]??0)>0));
 const assigned=sum(rows.map(r=>selected===null?r.subtotal:r.allocations[selected]??0));
 if(!rows.length)return null;
 return <div className="operation-data source-labor"><SectionFilter/><h3 className="report-subheading">Mano de obra operativa</h3><SectionSummary>{selected===null?<>El equipo operativo proyectado de WeMo reúne {sum(rows.map(r=>r.people))} personas y {money(assigned)} mensuales. Los roles de animación 3D y composición concentran una parte importante de ese presupuesto, junto con supervisión, producción y dirección creativa.</>:<>{['En cine aparecen supervisión de VFX, artistas 3D, producción, dirección creativa y freelancers.','En VFX comercial aparecen artistas 3D, composición digital, producción, dirección creativa y freelancers.','En coworking aparecen la coordinación del espacio, el técnico del taller y la mentoría de proyectos.','En residencias aparecen reclutamiento, coordinación del espacio, el técnico del taller y la mentoría de proyectos.'][selected]} Las asignaciones registradas para esta línea suman {money(assigned)} al mes.</>}</SectionSummary><div className="metrics"><div><span>{selected===null?'Personal operativo · mensual':'Personal asignado · mensual'}</span><strong>{money(assigned)}</strong></div><div><span>Personas en el equipo{selected!==null?' vinculado':''}</span><strong>{sum(rows.map(r=>r.people))}</strong></div></div><Bars rows={rows.map(r=>({name:r.name,value:selected===null?r.subtotal:r.allocations[selected]??0}))} label={selected===null?'Personal operativo por rol, MXN mensuales':'Asignación registrada de personal por rol, MXN mensuales'}/><DataTable headers={['Rol','Modalidad','Personas',selected===null?'Subtotal mensual':'Asignación mensual']} rows={rows.map(r=>[r.name,unit(r.type),r.people,money(selected===null?r.subtotal:r.allocations[selected]??0)])}/></div>;
}

export function AdminData({chart=true}:{chart?:boolean}){
 const {selected}=useBusinessFilter();const [year,setYear]=useState(0);const share=selected===null?1:data.officeShares[year][selected]/100;
 const office=data.office.filter(r=>r.name.trim()&&r.monthly>0);
 const rows=office.map(r=>({name:displayName(r.name),value:r.monthly*share})).filter(r=>r.value>0);
 const staff=data.adminStaff.filter(r=>r.name.trim()&&r.people>0&&r.subtotal>0);
 const total=sum(rows.map(r=>r.value));
 const pie=(selected===null?[...rows,{name:'Personal administrativo',value:data.totals.adminPersonnelMonthly}]:rows).filter(r=>r.value>0);
 if(!rows.length&&!staff.length)return null;
 return <div className="operation-data source-admin"><SectionFilter/><SectionSummary>{selected===null?<>WeMo contempla {money(data.totals.officeMonthly)} mensuales de oficina y {money(data.totals.adminPersonnelMonthly)} de personal administrativo. En el pastel, el personal ocupa la porción más grande. La renta es el gasto de oficina con mayor peso.</>:<>Para {businesses[selected]}, el reparto de oficina es de {money(total)} al mes. La gráfica muestra la parte que le corresponde de renta, servicios, seguridad y suministros. El porcentaje asignado a esta línea es {share*100}%.</>}</SectionSummary><div className="tabs" aria-label="Año de asignación administrativa">{[0,1].map(y=><button key={y} type="button" className={y===year?'active':''} aria-pressed={y===year} onClick={()=>setYear(y)}>Año {y+1}</button>)}</div><div className="metrics"><div><span>Gastos de oficina · mes {selected===null?'':`· ${share*100}% asignado`}</span><strong>{money(total)}</strong></div><div><span>{selected===null?'Oficina + personal administrativo · mes':'Oficina asignada · 12 meses a la misma base'}</span><strong>{money(selected===null?data.totals.adminMonthly:total*12)}</strong></div></div>{chart&&pie.length>0&&<div className="chart-panel"><span className="mono">{selected===null?'COMPOSICIÓN ADMINISTRATIVA MENSUAL':'GASTOS DE OFICINA ASIGNADOS / MES'}</span><Chart kind="pie" data={pie} format="mxn"/><ul className="pie-legend">{pie.map((r,i)=><li key={r.name} className="ledger-row"><i style={{background:pieColor(i)}}/>{r.name}<span>{money(r.value)}</span></li>)}</ul></div>}<DataTable headers={['Gasto de oficina','Base mensual','Asignación seleccionada / mes']} rows={office.map(r=>[displayName(r.name),money(r.monthly),money(r.monthly*share)])}/>{staff.length>0&&<details className="report-details"><summary>Personal administrativo · estudio completo</summary><DataTable headers={['Rol','Personas','Salario / persona','Subtotal mensual']} rows={staff.map(r=>[r.name,r.people,money(r.salary),money(r.subtotal)])}/></details>}</div>;
}

export function AssetData(){
 const {selected}=useBusinessFilter();const assets=data.assets.filter(r=>r.name.trim()&&r.quantity>0&&r.total>0);const known=assets.filter(r=>r.businesses!==null&&(selected===null||r.businesses.includes(selected)));const shared=assets.filter(r=>r.businesses===null);const rows=selected===null?assets:known;
 const table=(rs:typeof data.assets)=><DataTable headers={['Activo','Categoría','Costo unitario','Cantidad','Total']} rows={rs.map(r=>[displayName(r.name),r.category,money(r.unitCost),r.quantity,money(r.total)])}/>;
 return <div className="operation-data source-assets"><SectionFilter/><h3 className="report-subheading">Activos y capacidad instalada</h3><SectionSummary>WeMo reúne {money(data.totals.physicalInvestment)} de inversión física. Las 15 estaciones de alto rendimiento son la compra principal, con $975,000. Los monitores, el almacenamiento central y la red completan la infraestructura con la que producimos VFX y atendemos a los usuarios del estudio.</SectionSummary><div className="metrics"><div><span>Inversión física · estudio completo</span><strong>{money(data.totals.physicalInvestment)}</strong></div><div><span>Estaciones de alto rendimiento · estudio completo</span><strong>15</strong></div></div>{rows.length>0&&table(rows)}{selected!==null&&shared.length>0&&<details className="report-details" open><summary>Infraestructura del estudio</summary>{table(shared)}</details>}</div>;
}

export function IndirectData(){
 const rows=data.indirect.filter(r=>r.name.trim()&&r.monthly>0);
 if(!rows.length)return null;
 return <div className="operation-data source-indirect"><h3 className="report-subheading">Mantenimiento e infraestructura</h3><SectionSummary>WeMo destina {money(sum(rows.map(r=>r.monthly)))} al mes al mantenimiento del estudio. El presupuesto se divide por partes iguales entre soporte técnico y refacciones de maquinaria. Mantener esa base durante 24 meses representa {money(sum(rows.map(r=>r.monthly*(r.end-r.start+1))))}.</SectionSummary><div className="metrics"><div><span>Base mensual · mantenimiento</span><strong>{money(sum(rows.map(r=>r.monthly)))}</strong></div><div><span>Total de los 24 meses</span><strong>{money(sum(rows.map(r=>r.monthly*(r.end-r.start+1))))}</strong></div></div><DataTable headers={['Concepto','Mensual','Inicio','Final','Total del periodo']} rows={rows.map(r=>[r.name,money(r.monthly),r.start,r.end,money(r.monthly*(r.end-r.start+1))])}/></div>;
}

export function SourceOverview(){
 return <div className="source-overview"><SectionFilter/><h3 className="report-subheading">Costos y recursos por sección</h3><SectionSummary>La operación de WeMo combina los insumos de los proyectos de VFX con el trabajo del equipo, la oficina y el mantenimiento. Estas secciones permiten ver cuánto representa cada parte y cómo se vincula con nuestros servicios.</SectionSummary><details className="report-details"><summary>Insumos y costos unitarios por modelo</summary><ServiceCosts/></details><details className="report-details"><summary>Personal operativo y asignación por servicio</summary><LaborData/></details><details className="report-details"><summary>Gastos administrativos y distribución</summary><AdminData/></details><details className="report-details"><summary>Mantenimiento e infraestructura recurrente</summary><IndirectData/></details></div>;
}
