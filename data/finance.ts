import report from './report.json';

export const formatMXN = (value:number) =>
 new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',minimumFractionDigits:Number.isInteger(value)?0:2}).format(value);

export const investmentTotal=report.initial;
export const investmentSeries=report.investment;
