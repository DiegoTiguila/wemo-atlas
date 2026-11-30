"""Read source summaries without changing them; preserve rows and explicit allocations."""
import json,re,sys
from pathlib import Path
import openpyxl
ROOT=Path(__file__).resolve().parents[1]
NAMES=['VFX cinematográfico','VFX Comercial','Coworking en VFX','Residencia creativa']
SOURCE_DIR=Path(sys.argv[1]) if len(sys.argv)>1 else Path.home()/'Downloads'
files={k:next(SOURCE_DIR.glob(f'avance_{k}_3549_Regina*')) for k in ['gasto_admin','mobiliario','personal','servicios_productos']}
ws={k:openpyxl.load_workbook(p,data_only=True).active for k,p in files.items()}
sources={k:{'file':p.name,'sheet':ws[k].title} for k,p in files.items()}
def value(k,r,c):return ws[k].cell(r,c).value
def text(k,r,c):return str(value(k,r,c) or '').strip()
def allocations(r):
 raw=text('personal',r,5);out=[None]*4
 for name,money in re.findall(r'([^\n:]+):\s*\$([\d,.]+)',raw):
  if name.strip() in NAMES:out[NAMES.index(name.strip())]=float(money.replace(',',''))
 return out
labor=[]
for r,analysis in [(r,r+15) for r in range(3,15)]+[(34,39),(35,40)]:
 labor.append({'name':text('personal',r,1),'type':'monthly' if r<15 else 'hourly','people':value('personal',r,4),'salary':value('personal',r,5),'subtotal':value('personal',r,6),'days':value('personal',r,2),'hours':value('personal',r,3),'hourRate':value('personal',analysis,3),'allocations':allocations(analysis),'source':f'A{r}:F{r}; D{analysis}:E{analysis}'})
adminStaff=[{'name':text('personal',r,1),'people':value('personal',r,5),'salary':value('personal',r,6),'subtotal':value('personal',r,7),'source':f'A{r}:G{r}'} for r in range(49,55)]
office=[{'name':text('gasto_admin',r,1),'monthly':value('gasto_admin',r,2),'source':f'A{r}:B{r}'} for r in range(3,10)]
shares=[]
for y in [2,3]:
 byName={text('gasto_admin',r,1):float(text('gasto_admin',r,y).replace('%','')) for r in range(18,22)}
 shares.append([byName[n] for n in NAMES])
assets=[]
for category,rows in [('Maquinaria',[3]),('Mobiliario',[14]),('Equipo',list(range(19,23))),('Utensilios',[27,28])]:
 for r in rows:
  cols=(5,6,7) if category=='Maquinaria' else (3,4,5)
  assets.append({'name':text('mobiliario',r,1),'category':category,'unitCost':value('mobiliario',r,cols[0]),'quantity':value('mobiliario',r,cols[1]),'total':value('mobiliario',r,cols[2]),'businesses':[2,3] if category=='Maquinaria' else None,'source':f'A{r}:G{r}' if category=='Maquinaria' else f'A{r}:E{r}'})
indirect=[{'name':text('mobiliario',r,1),'start':value('mobiliario',r,3),'end':value('mobiliario',r,4),'monthly':value('mobiliario',r,5),'source':f'A{r}:E{r}'} for r in [8,9]]
serviceRows={'VFX cinematográfico':30,'VFX Comercial':31,'Coworking en VFX':29,'Residencia creativa':32}
materials={0:[8,9],1:[15,16],2:[],3:[]}
services=[]
for i,n in enumerate(NAMES):
 r=serviceRows[n]
 services.append({'name':n,'materials':value('servicios_productos',r,3),'labor':value('servicios_productos',r,4),'total':value('servicios_productos',r,5),'source':f'A{r}:E{r}','requirements':[{'name':text('servicios_productos',j,1),'unitsPerPack':value('servicios_productos',j,2),'packPrice':value('servicios_productos',j,3),'unitsRequired':value('servicios_productos',j,4),'cost':value('servicios_productos',j,5),'source':f'A{j}:E{j}'} for j in materials[i]]})
monthly=sum(x['subtotal'] for x in labor);allocated=sum(sum(v or 0 for v in x['allocations']) for x in labor)
assert monthly==584200 and allocated==352200
assert sum(x['monthly'] for x in office)==107200
assert sum(x['subtotal'] for x in adminStaff)==135000
assert all(abs(x['unitCost']*x['quantity']-x['total'])<.01 for x in assets)
assert all(abs(s['materials']+s['labor']-s['total'])<.0001 for s in services)
assert all(sum(s)==100 for s in shares)
result={'date':'30/11/2026','sources':sources,'office':office,'officeShares':shares,'labor':labor,'adminStaff':adminStaff,'assets':assets,'indirect':indirect,'services':services,'totals':{'laborSubtotal':monthly,'explicitLaborAllocation':allocated,'unreconciledLabor':monthly-allocated,'officeMonthly':107200,'adminPersonnelMonthly':135000,'adminMonthly':242200,'adminAnnualReference':2906400,'adminAnnualYear1Difference':24000,'physicalInvestment':sum(a['total'] for a in assets)}}
(ROOT/'data/section-summaries.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(result['totals'],ensure_ascii=False))
