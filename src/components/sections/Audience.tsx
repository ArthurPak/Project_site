import { Link } from 'react-router-dom';

const questions = [
  { title: 'Не знаем, с чего начать поступление', description: 'Нужен понятный план и список требований.' },
  { title: 'Сложно выбрать университет', description: 'Неясно, какие страны и программы подходят.' },
  { title: 'Запутались в документах', description: 'CV, эссе и рекомендации требуют подготовки.' },
  { title: 'Боимся пропустить дедлайны', description: 'У вузов разные сроки и этапы отбора.' },
];

export default function Audience() {
  return (
    <section id="audience" aria-labelledby="audience-title" className="bg-white" style={{ fontFamily: '"IBM Plex Sans", Arial, sans-serif' }}>
      <div className="shell flex flex-col items-start gap-8 py-12 md:gap-10 xl:py-20">
        <h2 id="audience-title" className="text-[clamp(28px,3.5vw,42px)] font-semibold leading-tight text-[#14244b]">
          С какими вопросами к нам обращаются
        </h2>
        <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-6 md:gap-y-10">
          {questions.map(({ title, description }, index) => (
            <article key={title} className="flex min-w-0 flex-col items-start gap-3 rounded-xl bg-[#f6f7fa] p-5 md:p-7">
              <span className="text-xs font-medium text-[#324dc7]">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="text-[21px] font-medium leading-snug text-[#14244b]">{title}</h3>
              <p className="text-sm leading-normal text-[#505c73]">{description}</p>
            </article>
          ))}
        </div>
        <Link to={{ pathname: '/', hash: '#services' }} className="inline-flex min-h-[44px] items-center gap-1 text-base font-medium text-[#0066b3] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
          Сравнить форматы работы <span aria-hidden="true">↓</span>
        </Link>
      </div>
    </section>
  );
}
