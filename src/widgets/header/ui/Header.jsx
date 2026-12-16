// import logo from '../../../assets/image/header_footer/logo_1_header.svg';
// import logo1 from '../../../assets/image/header_footer/logo_2_header.svg';
import logo from '../../../assets/image/header_footer/gorizontalnaya_komponovka_cherny.svg';
import search from '../../../assets/image/header_footer/find.svg';
import cart from '../../../assets/image/header_footer/cart.svg';
import phone from '../../../assets/image/header_footer/phone.svg';
import styles from './Header.module.scss';

const links = [
  ['Главная', '/'],
  ['Индивидуальный проект', '#individual'],
  ['О компании', '#about'],
  ['Вакансии', '#vacancies'],
  ['Отзывы', '#reviews'],
  ['Благодарности', '#thanks'],
  ['Новости', '#news'],
  ['Контакты', '#contacts'],
];

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          <img src={logo} alt="БК-Студия" />
        </a>

        <nav className={styles.navigation}>
          {links.map(([title, href], index) => (
            <a
              href={href}
              key={title}
              className={index === 0 ? styles.active : ''}
            >
              {title}
            </a>
          ))}
        </nav>

        <div className={styles.contacts}>
          <a href="tel:+78001002369">
            <img src={phone} alt="" />
            <span>
              <b>Отдел продаж:</b> 8 (800) 100-23-69
            </span>
          </a>

        </div>

        <div className={styles.actions}>
          <a href="#search" className={styles.action}>
            <img src={search} alt="" />
            <small>Поиск</small>
          </a>

          <a href="#cart" className={styles.action}>
            <img src={cart} alt="" />
            <small>Корзина</small>
          </a>

          <a href="#catalog" className={styles.catalogButton}>
            Каталог оборудования
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;
