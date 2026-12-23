import logo from '../../../assets/brand/logo-white.svg';
import Icon from '../../../shared/ui/Icon';
import { companyLinks, navigation, phones, email } from '../../../shared/links';
import s from './Footer.module.scss';

function Links({ title, links }) {
  return <nav aria-label={title}><h3>{title}</h3>{links.map(([label, url]) => <a key={url} href={url}>{label}</a>)}</nav>;
}

export default function Footer() {
  return (
    <footer className={s.footer} id="contacts">
      <div className="wrap">
        <div className={s.grid}>
          <div className={s.brand}>
            <a href="#top"><img width="145" height="104" src={logo} alt="БК-студия — на главную" /></a>
            <div className={s.socials}>
              <a href="https://vk.com/bk_studiya">ВКонтакте</a>
              <a href="https://www.youtube.com/channel/UCCGlK4RgQ5Sf6t4lM47yCBA">YouTube</a>
              <a href="https://dzen.ru/id/654cafc711ee265e6c486cc4">Дзен</a>
            </div>
          </div>
          <Links title="Решения" links={navigation} />
          <Links title="БК-студия" links={companyLinks} />
          <div className={s.contacts}>
            <h3>Контакты</h3>
            {phones.map(({title, icon, number, href}) => (
              <a href={href} key={href}>
                <Icon name={icon} size={19}/>
                <span><small>{title}</small>{number}</span>
              </a>
            ))}
            <a href={'mailto:' + email}><Icon name="mail" size={18}/>{email}</a>
          </div>
          <div className={s.address}>
            <h3>Офис</h3>
            <p>603057, Нижний Новгород, пр. Гагарина, д. 50, корп. 15, оф. 205</p>
            <p>Пн–Пт, с 8:00 до 17:00</p>
            <a href="#top">Наверх <Icon name="arrow-up" size={17}/></a>
          </div>
        </div>
        <div className={s.legal}>
          <span>© ООО «ПКФ „БК-студия“», 2026</span>
          <span>Разработка сайта — SEO-RUSH</span>
          <p>Все права защищены. Копирование материалов сайта, включая фотографии, без письменного согласия правообладателя запрещено.</p>
        </div>
      </div>
    </footer>
  );
}
