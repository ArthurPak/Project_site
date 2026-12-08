import ServicesSection from '../components/sections/Services';
import Contact from '../components/sections/Contact';
import {services} from '../data/services';
export default function Services(){return <><ServicesSection/><section id="comparison" className="shell py-12"><h2 className="mb-6 text-3xl font-semibold text-[#14244b]">Сравнение услуг</h2><div className="grid gap-6 lg:grid-cols-3">{services.map(s=><article key={s.id}><h3 className="mb-3 text-xl font-semibold">{s.name}</h3><table className="w-full text-left text-sm"><thead><tr><th className="border-b p-3">Состав услуги</th></tr></thead><tbody>{s.items.map(item=><tr key={item}><td className="border-b p-3">{item}</td></tr>)}</tbody></table></article>)}</div></section><Contact/></>}
