import { useState } from 'react';
import { faq } from '../../data/faq';

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="bg-white" style={{ fontFamily: '"IBM Plex Sans", Arial, sans-serif' }}>
      <div className="shell flex flex-col gap-6 py-12 md:gap-10 xl:py-20">
        <h2 className="text-[clamp(30px,3.5vw,42px)] font-semibold text-[#14244b]">Частые вопросы</h2>
        <div className="flex flex-col gap-4 md:gap-10">
          {faq.map(([q, a], i) => {
            const expanded = open === i;
            return (
              <div key={q} className="border-t border-[#d9e0ea]">
                <h3>
                  <button type="button" id={'faq-question-' + i} aria-controls={'faq-answer-' + i} aria-expanded={expanded} onClick={() => setOpen(current => current === i ? null : i)} className="flex min-h-12 w-full items-center justify-between gap-3 pt-4 text-left text-lg font-medium text-[#14244b]">
                    <span>{q}</span>
                    <span aria-hidden="true" className="relative flex h-6 w-6 shrink-0 items-center justify-center text-[#324dc7]">
                      <span className="absolute h-[2px] w-[14px] rounded-full bg-current"/>
                      <span className={'absolute h-[2px] w-[14px] rounded-full bg-current transition-[transform,opacity] duration-300 ease-in-out motion-reduce:transition-none ' + (expanded ? 'rotate-0 opacity-0' : 'rotate-90 opacity-100')}/>
                    </span>
                  </button>
                </h3>
                <div id={'faq-answer-' + i} aria-labelledby={'faq-question-' + i} aria-hidden={!expanded} inert={!expanded} className={'grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ' + (expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}>
                  <div className="min-h-0 overflow-hidden">
                    <p className="pt-3 pb-1 leading-relaxed text-[#505c73]">{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
