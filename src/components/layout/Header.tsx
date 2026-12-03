import {Link} from 'react-router-dom';
export default function Header(){return <header className="shell flex flex-wrap justify-between gap-4 py-6"><Link to="/" className="font-bold">ADMISSIONS.</Link><nav className="flex gap-4"><Link to="/">Главная</Link><Link to="/services">Услуги</Link></nav></header>}
