import Section from '../ui/Section';
import {telegramUrl} from '../../config/contact';
export default function Contact(){return <Section id="contact" title="Обсудим ваше поступление"><p>Свяжитесь с экспертом напрямую. Сайт не принимает и не хранит заявки.</p>{telegramUrl?<a className="button" href={telegramUrl} target="_blank" rel="noopener noreferrer">Связаться в Telegram</a>:<p>Контакт пока не настроен.</p>}</Section>}
