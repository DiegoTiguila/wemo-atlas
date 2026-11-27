'use client';
// Compatibilidad con componentes del presupuesto inicial.
// Las páginas vigentes usan el reporte de resultados del 27/11/2026.
import {CashflowResults,ConclusionsReport,CostReport,InvestmentReport,RevenueResults} from './Report';
export const DirectCosts=()=> <CostReport kind="direct"/>;
export const Equipment=()=> <InvestmentReport/>;
export const Investment=()=> <InvestmentReport chart/>;
export const Administration=()=> <CostReport kind="administration" chart/>;
export const SalesProjection=RevenueResults;
export const ExpenseProjection=CashflowResults;
export const UnitEconomics=ConclusionsReport;
