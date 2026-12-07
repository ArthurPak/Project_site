const stats = [
  ['120+', 'Подготовленных заявок'],
  ['35', 'Университетов в кейсах'],
  ['12', 'Стран поступления'],
  ['80+', 'Полученных предложений'],
];

const cases = [
  { country: 'Великобритания', flag: '🇬🇧', university: 'Cardiff University', program: 'Computer Science', description: 'Подготовка к поступлению на программы в области информатики и программирования.', file: 'Cardiff University Main Building.jpg', author: 'Shootthatsheep', license: '4.0' },
  { country: 'Южная Корея', flag: '🇰🇷', university: 'Korea University', program: 'Business Administration', description: 'Подбор бизнес-программ и подготовка документов для международного поступления.', file: 'Korea University Main Hall.jpg', author: 'Ksiom', license: '3.0' },
  { country: 'Италия', flag: '🇮🇹', university: 'Politecnico di Milano', program: 'Engineering', description: 'Подготовка к поступлению на инженерные программы и поиск стипендий.', file: 'Polimi Leonardo campus main building.jpg', author: 'NuclearNiranjan', license: '4.0' },
];

export default function Results() {
  return (
    <section id="results" aria-labelledby="results-title" className="bg-white" style={{ fontFamily: '"IBM Plex Sans", Arial, sans-serif' }}>
      <div className="shell flex flex-col gap-6 py-12 md:gap-10 xl:py-20">
        <h2 id="results-title" className="text-[clamp(30px,3.5vw,42px)] font-semibold leading-tight text-[#14244b]">Наши результаты</h2>
        <div className="rounded-2xl bg-[#324dc7] p-6 text-white md:p-10">
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-4 lg:gap-6">
            {stats.map(([value, label]) => (
              <div key={label} className="flex min-w-0 flex-col gap-[10px]">
                <p className="text-[36px] font-semibold leading-[1.3] lg:text-[52px]">{value}</p>
                <p className="text-sm leading-normal">{label}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-white">Демонстрационные показатели макета. Требуют подтверждения.</p>
        </div>
        <div>
          <h3 className="text-[28px] font-semibold leading-tight text-[#14244b]">Примеры поступлений</h3>
          <p className="mt-2 text-sm text-[#505c73]">Примеры направлений, не подтверждённые кейсы клиентов.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cases.map(item => {
            const filename = encodeURIComponent(item.file.replaceAll(' ', '_'));
            const source = 'https://commons.wikimedia.org/wiki/File:' + filename;
            const image = 'https://commons.wikimedia.org/wiki/Special:FilePath/' + filename + '?width=960';
            return (
              <article key={item.university} className="flex min-w-0 flex-col gap-3 rounded-xl bg-[#f6f7fa] p-5">
                <div className="relative h-[190px] overflow-hidden rounded-xl bg-[#d9e0ea] sm:h-[230px]">
                  <img src={image} alt={'Кампус ' + item.university} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                </div>
                <p className="flex items-center gap-2 text-[13px] font-medium text-[#536174]"><span aria-hidden="true">{item.flag}</span>{item.country}</p>
                <h4 className="text-[23px] font-semibold leading-tight text-[#14244b]">{item.university}</h4>
                <p className="text-base text-[#536174]">{item.program}</p>
                <p className="text-sm leading-normal text-[#505c73]">{item.description}</p>
                <p className="mt-auto text-[11px] leading-normal text-[#505c73]">Фото: <a href={source} target="_blank" rel="noopener noreferrer" className="underline">{item.author}</a>, <a href={'https://creativecommons.org/licenses/by-sa/' + item.license + '/'} target="_blank" rel="noopener noreferrer" className="underline">CC BY-SA {item.license}</a>. Кадрирование.</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
