import Section from '../ui/Section';
import {services} from '../../data/services';
export default function Services(){return <Section id="services" title="Выберите услугу"><p>Демонстрационные цены</p><div className="grid gap-4 md:grid-cols-3">{services.map(s=><article className="rounded-lg border p-5" key={s.id}><h3>{s.name}</h3><p className="my-3 text-2xl">{s.price.toLocaleString('ru-RU')} ₸</p><ul className="list-disc pl-5">{s.items.map(i=><li key={i}>{i}</li>)}</ul></article>)}</div></Section>}
