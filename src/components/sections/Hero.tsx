import { Link } from 'react-router-dom';

const campusPhoto = 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/%EC%A0%95%EB%AC%B8%EA%B4%91%EC%9E%A5.jpg/1280px-%EC%A0%95%EB%AC%B8%EA%B4%91%EC%9E%A5.jpg';

export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-[#f6f7fa]">
      <img src={campusPhoto} alt="" referrerPolicy="no-referrer" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#f6f7fa] via-[#f6f7fa]/95 to-[#f6f7fa]/35 md:to-transparent" />
      <div className="shell flex min-h-[530px] items-center py-12 sm:py-16 xl:min-h-[653px] xl:py-20">
        <div className="flex w-full max-w-[650px] flex-col items-start gap-6" style={{ fontFamily: '"IBM Plex Sans", Arial, sans-serif' }}>
          <p className="text-xs font-medium tracking-wide text-[#324dc7]">ПОСТУПЛЕНИЕ В УНИВЕРСИТЕТЫ МИРА</p>
          <h1 id="hero-title" className="text-[clamp(32px,5vw,60px)] font-semibold leading-[1.2] text-[#14244b]">
            Поступление за рубеж без хаоса в документах
          </h1>
          <p className="max-w-[510px] text-[17px] leading-relaxed text-[#505c73] sm:text-[19px]">
            Помогаем выбрать университет, подготовить документы и организовать подачу заявок. Работаем с абитуриентами и их родителями.
          </p>
          <Link to={{ pathname: '/', hash: '#contact' }} className="inline-flex min-h-[52px] w-full max-w-[270px] items-center justify-center rounded-lg bg-[#324dc7] px-5 text-[15px] font-medium text-white transition-colors hover:bg-[#253ba5] focus-visible:outline-2 focus-visible:outline-offset-4">
            Обсудить поступление
          </Link>
          <Link to={{ pathname: '/', hash: '#services' }} className="text-[15px] font-medium text-[#0066b3] hover:underline">Смотреть услуги ↓</Link>
        </div>
      </div>
      <div className="relative flex justify-end px-4 pb-2 text-[11px]">
        <span className="rounded bg-white/90 px-2 py-1 text-[#14244b]">
          SNU · фото: <a className="underline" href="https://commons.wikimedia.org/wiki/File:%EC%A0%95%EB%AC%B8%EA%B4%91%EC%9E%A5.jpg" target="_blank" rel="noopener noreferrer">서어현</a> · <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a> · кадрирование
        </span>
      </div>
    </section>
  );
}
