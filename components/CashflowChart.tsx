'use client';

import {useEffect,useRef,useState} from 'react';
import ChartJS from 'chart.js/auto';
import cashflow from '@/data/cashflow.json';
import {formatMXN} from '@/data/finance';
import {usePrintMode} from './PrintMode';

const series=[{key:'without' as const,name:'Sin financiamiento',color:'#d4ff44'},{key:'with' as const,name:'Con financiamiento',color:'#a5a0ff'}];
export default function CashflowChart(){
 const printing=usePrintMode();
 const canvas=useRef<HTMLCanvasElement>(null);
 const chart=useRef<ChartJS<'line'>|null>(null);
 const [visible,setVisible]=useState([true,true]);
 const [period,setPeriod]=useState(19);
 useEffect(()=>{
  if(!canvas.current)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const instance=new ChartJS(canvas.current,{
   type:'line',
   data:{labels:cashflow.rows.map(r=>r.period),datasets:series.map((s,i)=>({label:s.name,data:cashflow.rows.map(r=>r[s.key]),borderColor:s.color,backgroundColor:i===0?'#d4ff4415':'#a5a0ff0b',pointBackgroundColor:s.color,pointRadius:2,pointHoverRadius:6,borderWidth:2,fill:'origin',tension:0,hidden:!visible[i]}))},
   options:{responsive:true,maintainAspectRatio:false,animation:printing||reduced?false:{duration:450},interaction:{mode:'index',intersect:false},color:'#eeeee5',font:{family:'DM Sans, Arial, sans-serif'},plugins:{legend:{display:false},tooltip:{backgroundColor:'#171717',borderColor:'#666',borderWidth:1,padding:14,titleColor:'#fff',bodyColor:'#eeeee5',callbacks:{title:items=>items[0].label==='IP'?'Inversión preoperativa':`Periodo ${items[0].label}`,label:ctx=>`${ctx.dataset.label}: ≈ ${formatMXN(ctx.parsed.y??0)}`}}},scales:{x:{grid:{display:false},ticks:{color:'#b2b6aa',maxTicksLimit:14,maxRotation:0},title:{display:true,text:'Periodo · IP = inversión preoperativa',color:'#b2b6aa'}},y:{grid:{color:ctx=>ctx.tick.value===0?'#eeeee599':'#ffffff18',lineWidth:ctx=>ctx.tick.value===0?2:1},ticks:{color:'#b2b6aa',callback:v=>`${Number(v)/1000000} M`},title:{display:true,text:'Flujo acumulado aproximado · MXN',color:'#b2b6aa'}}}},
  });
  chart.current=instance;
  const beforePrint=()=>instance.resize(1000,300);
  const afterPrint=()=>instance.resize();
  window.addEventListener('beforeprint',beforePrint);
  window.addEventListener('afterprint',afterPrint);
  return()=>{window.removeEventListener('beforeprint',beforePrint);window.removeEventListener('afterprint',afterPrint);instance.destroy();chart.current=null;};
 },[visible,printing]);
 const row=cashflow.rows[period];
 return <div className="native-cashflow">
  <div className="native-legend" aria-label="Series de la Curva J">{series.map((s,i)=><button type="button" key={s.key} aria-pressed={visible[i]} onClick={()=>setVisible(v=>v.filter(Boolean).length===1&&v[i]?v:v.map((x,j)=>i===j?!x:x))}><i style={{background:s.color}}/>{s.name}<small>{visible[i]?'Visible':'Oculta'}</small></button>)}</div>
  <div className="report-chart cashflow-canvas"><canvas ref={canvas} role="img" aria-label="Curva J aproximada de 24 meses, con y sin financiamiento. Los valores también están disponibles en el selector de periodo y en la tabla."/></div>
  <div className="cashflow-readout"><label>Consultar periodo<select value={period} onChange={e=>setPeriod(Number(e.target.value))}>{cashflow.rows.map((r,i)=><option value={i} key={r.period}>{r.period==='IP'?'Inversión preoperativa':`Periodo ${r.period}`}</option>)}</select></label><output aria-live="polite">{series.map(s=><span key={s.key}><i style={{background:s.color}}/>{s.name}<strong>≈ {formatMXN(row[s.key])}</strong></span>)}</output></div>
 </div>;
}
