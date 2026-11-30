'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import {setPrintMode} from './PrintMode';

export default function ExportPdfButton(){
 const [preparing,setPreparing]=useState(false);
 const active=useRef(false);
 const details=useRef<{element:HTMLDetailsElement;open:boolean}[]>([]);
 const restore=useCallback(()=>{
  details.current.forEach(({element,open})=>{element.open=open;});
  details.current=[];
  document.body.classList.remove('exporting-pdf');
  setPrintMode(false);
  active.current=false;
  setPreparing(false);
 },[]);
 useEffect(()=>{
  window.addEventListener('afterprint',restore);
  return()=>{window.removeEventListener('afterprint',restore);};
 },[restore]);
 async function savePdf(){
  if(active.current)return;
  active.current=true;
  setPreparing(true);
  details.current=Array.from(document.querySelectorAll<HTMLDetailsElement>('main details')).map(element=>({element,open:element.open}));
  details.current.forEach(({element})=>{element.open=true;});
  document.body.classList.add('exporting-pdf');
  setPrintMode(true);
  try{
   await document.fonts.ready;
   await new Promise<void>(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())));
   window.print();
  }catch{
   restore();
  }
 }
 return <div className="pdf-export"><button type="button" className="pill pdf-export-button" disabled={preparing} onClick={savePdf}>{preparing?'Preparando PDF…':'Guardar PDF'}<span aria-hidden="true">↓</span></button>{preparing?<button type="button" className="pdf-return" onClick={restore}>Volver a la página</button>:<span>Guarda la portada completa con sus gráficas y el detalle de las secciones.</span>}</div>;
}
