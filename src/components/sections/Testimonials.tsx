import { useState } from 'react';

const reviews = [
  ['До консультации мы не понимали, какие документы готовить в первую очередь. После обсуждения получили структуру дальнейших действий.', 'Родитель абитуриента'],
  ['Материалы помогли разобраться с подачей заявки.', 'Участник курса'],
  ['Проверка документов помогла понять, что нужно исправить.', 'Абитуриент'],
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const move = (delta: number) => setIndex(i => (i + delta + reviews.length) % reviews.length);
  return (
    <section id="testimonials" className="bg-[#edf1fc]" style={{fontFamily: '"IBM Plex Sans", Arial, sans-serif'}}>
      <div className="shell flex flex-col gap-6 py-12 md:gap-10 xl:py-20">
        <h2 className="text-[clamp(30px,3.5vw,42px)] font-semibold text-[#14244b]">Что говорят студенты и родители</h2>
        <p className="text-sm text-[#505c73]">Демонстрационные отзывы из макета.</p>
        <div role="region" aria-roledescription="карусель" aria-label="Отзывы" onKeyDown={e => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            move(e.key === 'ArrowLeft' ? -1 : 1);
          }
        }}>
          <div className="overflow-hidden rounded-xl bg-white">
            <div className="flex items-stretch transition-transform duration-[400ms] ease-in-out motion-reduce:transition-none" style={{transform: 'translateX(-' + index * 100 + '%)'}}>
              {reviews.map(([quote, author], i) => (
                <div key={author} role="group" aria-roledescription="слайд" aria-label={(i+1)+' из '+reviews.length} aria-hidden={i !== index} inert={i !== index} className="flex min-h-[200px] w-full shrink-0 flex-col justify-center gap-5 p-6 md:p-10">
                  <p className="text-[22px] text-[#14244b]">{quote}</p>
                  <p className="text-sm font-medium text-[#505c73]">{author}</p>
                </div>
              ))}
            </div>
          </div>
          <span className="sr-only" aria-live="polite">Отзыв {index+1} из {reviews.length}</span>
          <div className="mt-5 flex items-center justify-between gap-4">
            <button type="button" aria-label="Предыдущий отзыв" onClick={() => move(-1)} className="h-11 w-11 rounded-full border border-[#324dc7] text-[#324dc7] transition-colors hover:bg-[#324dc7] hover:text-white motion-reduce:transition-none">←</button>
            <div className="flex gap-3">
              {reviews.map((_,i) => <button type="button" key={i} aria-label={'Отзыв '+(i+1)} aria-pressed={i===index} onClick={() => setIndex(i)} className={'h-4 w-4 rounded-full border border-[#324dc7] transition-colors duration-300 motion-reduce:transition-none '+(i===index?'bg-[#324dc7]':'bg-white')}/>)}
            </div>
            <button type="button" aria-label="Следующий отзыв" onClick={() => move(1)} className="h-11 w-11 rounded-full border border-[#324dc7] text-[#324dc7] transition-colors hover:bg-[#324dc7] hover:text-white motion-reduce:transition-none">→</button>
          </div>
        </div>
      </div>
    </section>
  );
}
