import type {ReactNode} from 'react';

export default function SectionSummary({children}:{children:ReactNode}){
 return <p className="section-summary">{children}</p>;
}
