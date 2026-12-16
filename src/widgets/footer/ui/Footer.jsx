// import logo from '../../../assets/image/header_footer/logo_1_footer.svg';
// import logo1 from '../../../assets/image/header_footer/logo_2_footer.svg';
import logo from '../../../assets/image/header_footer/gorizontalnaya_komponovka_bely.svg';
import styles from './Footer.module.scss';
import arrow from '../../../assets/image/arrow.svg';

const links = [
  ['Главная', '/'],
  ['Каталог', '#catalog'],
  ['Индивидуальный проект', '#individual'],
  ['О компании', '#about'],
  ['Отзывы', '#reviews'],
  ['Новости', '#news'],
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {/* Логотип и информация */}
        <div className={styles.company}>
          <a href="/" className={styles.logo}>
            <img src={logo} alt="БК-Студия" />
          </a>

          <div className={styles.copyright}>
            <strong>© ООО «ПКФ «БК-СТУДИЯ» 2026</strong>
            <span>Все права защищены</span>
          </div>

          <p className={styles.legal}>
            Копирование любых материалов с сайта (в том числе
            фотографий), без письменного согласия правообладателя,
            запрещено и преследуется по закону.
            <br />
            Обращаясь к нам за услугами, Вы даёте своё согласие
            на обработку Ваших персональных данных.
          </p>
        </div>

        {/* Ссылки */}
        <div className={styles.column}>
          <h3>Ссылки</h3>

          <nav className={styles.links}>
            {links.map(([title, href]) => (
              <a href={href} key={title}>{title}</a>
            ))}
          </nav>
        </div>

        {/* Контакты */}
        <div className={styles.column}>
          <h3>Контакты</h3>

          <div className={styles.contactBlock}>
            <span>Отдел продаж: <span></span>
            <a className={styles.phone} href="tel:88001002369">
              +7(800)100-23-69
            </a>
            </span>
          </div>

          <div className={styles.contactBlock}>
            <span>Служба поддержки: <span></span>
            <a className={styles.phone} href="tel:88312746369">
              +7(831)274-63-69
            </a>
            </span>
          </div>

          <div className={styles.email}>
            Почта: <a href="mailto:info@bk-s.pro">info@bk-s.pro</a>
          </div>
        </div>

        {/* Адрес и социальные сети */}
        <div className={styles.addressColumn}>
          <h3>Мы находимся по адресу:</h3>

          <p className={styles.address}>
            603057, г. Нижний Новгород, пр.
            <br />
            Гагарина, д. 50, корп. 15, оф. 205
          </p>

          <p className={styles.schedule}>
            График работы: Пн-Пт с 8:00 до 17:00
          </p>

          <div className={styles.socialTitle}>
            Мы в социальных сетях:
          </div>

          <div className={styles.socials}>
            <a href="#youtube" aria-label="YouTube">
              <svg viewBox="0 0 24 24">
                <path d="M22 7s-.2-1.5-.8-2.2c-.8-.8-1.7-.8-2.1-.9C16.2 3.7 12 3.7 12 3.7s-4.2 0-7.1.2c-.4.1-1.3.1-2.1.9C2.2 5.5 2 7 2 7s-.2 1.8-.2 3.6v1.7C1.8 14.1 2 16 2 16s.2 1.5.8 2.2c.8.8 1.9.8 2.4.9 1.7.2 6.8.2 6.8.2s4.2 0 7.1-.2c.4-.1 1.3-.1 2.1-.9.6-.7.8-2.2.8-2.2s.2-1.8.2-3.6v-1.7C22.2 8.8 22 7 22 7ZM9.8 14.8V8.5l5.8 3.2-5.8 3.1Z" />
              </svg>
            </a>

            <a href="#vk" aria-label="ВКонтакте">
              <svg viewBox="0 0 24 24">
                <path d="M12.8 17.5c-5.5 0-8.6-3.8-8.8-10h2.8c.1 4.5 2.1 6.4 3.6 6.8V7.5h2.6v3.9c1.5-.2 3.1-2 3.7-3.9h2.6c-.4 2.3-2.1 4.1-3.3 4.8 1.2.6 3.1 2.2 3.8 5.2h-2.9c-.7-1.9-2.1-3.4-3.9-3.7v3.7h-.2Z" />
              </svg>
            </a>

            <a href="#social" aria-label="Социальная сеть">
              <span className={styles.star}>✦</span>
            </a>
          </div>

          <p className={styles.developer}>
            Разработка web-studio <strong>"SEO-RUSH"</strong>
          </p>
        </div>
      </div>

      <button
        type="button"
        className={styles.toTop}
        aria-label="Наверх"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <img src={arrow} alt="" />
      </button>
    </footer>
  );
}

export default Footer;
