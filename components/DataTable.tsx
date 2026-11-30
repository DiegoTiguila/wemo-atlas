export default function DataTable({headers,rows}:{headers:string[];rows:(string|number)[][]}){
 if(!rows.length||!headers.length)return null;
 return <div className="report-table-wrap" tabIndex={0} role="region" aria-label={headers.join(', ')}><table className="report-table"><thead><tr>{headers.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{row.map((v,j)=>j===0?<th scope="row" key={j}>{v}</th>:<td key={j}>{v}</td>)}</tr>)}</tbody></table></div>;
}
