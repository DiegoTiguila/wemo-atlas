'use client';
import {useSyncExternalStore} from 'react';
let printing=false;
const listeners=new Set<()=>void>();
export function setPrintMode(value:boolean){printing=value;listeners.forEach(listener=>listener());}
export function usePrintMode(){return useSyncExternalStore(listener=>{listeners.add(listener);return()=>listeners.delete(listener);},()=>printing,()=>false);}
