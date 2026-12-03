import type {ReactNode} from 'react';
export default function Section({id,title,children}:{id:string;title:string;children?:ReactNode}){return <section id={id} className="shell py-12"><h2 className="mb-6 text-3xl font-semibold">{title}</h2>{children}</section>}
