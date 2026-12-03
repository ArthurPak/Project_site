import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'О нас', id: 'experts' },
  { label: 'Результаты', id: 'results' },
  { label: 'Как мы работаем', id: 'process' },
  { label: 'Услуги', id: 'services' },
  { label: 'Направления', id: 'destinations' },
  { label: 'Отзывы', id: 'testimonials' },
  { label: 'FAQ', id: 'faq' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    });
    return () => cancelAnimationFrame(frame);
  }, [location]);

  const scrollToSection = (id: string) => {
    setOpen(false);
    if (location.pathname === '/' && location.hash === '#' + id) {
      document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  };

  return (
    <header className="bg-white">
      <div className="shell flex min-h-[88px] flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5 xl:min-h-[212px] xl:flex-nowrap xl:gap-x-12 xl:py-20">
        <Link to="/" onClick={() => { setOpen(false); window.scrollTo(0, 0); }} className="shrink-0 text-[24px] font-bold tracking-[-0.04em] text-[#17212b] sm:text-[30px]" aria-label="Admissions — главная">
          ADMISSIONS.
        </Link>
        <nav id="admissions-nav" aria-label="Основная навигация" className={`order-4 w-full flex-col gap-4 pb-4 text-[16px] font-medium text-[#17212b] xl:order-none xl:mx-auto xl:flex xl:w-auto xl:flex-1 xl:flex-row xl:flex-wrap xl:items-center xl:justify-center xl:gap-x-7 xl:gap-y-3 xl:pb-0 ${open ? 'flex' : 'hidden'}`}>
          {links.map(({ label, id }) => (
            <Link key={id} to={{ pathname: '/', hash: '#' + id }} onClick={() => scrollToSection(id)} className="whitespace-nowrap transition-colors hover:text-[#174574]">{label}</Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-3 xl:ml-0">
          <Link to={{ pathname: '/', hash: '#contact' }} onClick={() => scrollToSection('contact')} className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-[4px] bg-[#174574] px-4 text-sm font-medium text-white transition-colors hover:bg-[#10365c] sm:min-h-[52px] sm:px-6 sm:text-base">
            Оставить заявку
          </Link>
          <button type="button" aria-label={open ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={open} aria-controls="admissions-nav" onClick={() => setOpen(!open)} className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded text-[#17212b] focus-visible:outline-2 focus-visible:outline-offset-4 xl:hidden">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
}
