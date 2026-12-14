import styles from './Directions.module.scss';
import arrow from '../../../assets/image/arrow-basic.svg';
import professionalitet from '../../../assets/image/icon_directions/professionalitet.svg';
import professionals from '../../../assets/image/icon_directions/professionals.svg';
import pozharka from '../../../assets/image/icon_directions/pozharka.svg';
import metro from '../../../assets/image/icon_directions/metro.svg';
import bpla from '../../../assets/image/icon_directions/bpla.svg';
import agro from '../../../assets/image/icon_directions/agro.svg';
import car from '../../../assets/image/icon_directions/car.svg';
import star from '../../../assets/image/icon_directions/star.svg';
import samolet from '../../../assets/image/icon_directions/samolet.svg';
import poezd from '../../../assets/image/icon_directions/poezd.svg';
import mining from '../../../assets/image/icon_directions/mining.svg';
import metallurgy from '../../../assets/image/icon_directions/metallurgy.svg';

const directions = [
  {
    number: '01',
    title: 'АГРОТЕХНОЛОГИЧЕСКИЕ КЛАССЫ',
    description: 'Подготовка специалистов в сфере сельского хозяйства.',
    img: agro,
  },
  {
    number: '02',
    title: 'АВТОМОБИЛЬНОЕ ДЕЛО',
    description: 'Подготовка специалистов автомобильной отрасли.',
    img: car,
  },
  {
    number: '03',
    title: 'БПЛА',
    description: 'Обучение управлению беспилотными летательными аппаратами.',
    img: bpla,
  },
  {
    number: '04',
    title: 'ВОЕННОЕ ДЕЛО',
    description: 'Учебное оборудование для военной подготовки.',
    img: star,
  },
  {
    number: '05',
    title: 'ГОРНОЕ ДЕЛО',
    description: 'Подготовка специалистов горнодобывающей отрасли.',
    img: mining,
  },
  {
    number: '06',
    title: 'ГРАЖДАНСКАЯ АВИАЦИЯ',
    description: 'Оборудование для подготовки специалистов авиационной отрасли.',
    img: samolet,
  },
  {
    number: '07',
    title: 'ЖЕЛЕЗНАЯ ДОРОГА',
    description: 'Тренажёры и оборудование для железнодорожной отрасли.',
    img: poezd,
  },
  {
    number: '08',
    title: 'МЕДИЦИНСКОЕ ДЕЛО',
    description: 'Учебные комплексы для медицинского образования.',
    img: medicine,
  },
  {
    number: '09',
    title: 'МЕТАЛЛУРГИЯ',
    description: 'Подготовка специалистов металлургического производства.',
    img: metallurgy,
  },
  {
    number: '10',
    title: 'МЕТРОПОЛИТЕН',
    description: 'Оборудование для обучения специалистов метрополитена.',
    img: metro,
  },
  {
    number: '11',
    title: 'НЕФТЕГАЗОВАЯ ОТРАСЛЬ',
    description: 'Тренажёры и учебные комплексы нефтегазовой отрасли.',
    img: oil,
  },
  {
    number: '12',
    title: 'ОБЩИЕ КАБИНЕТЫ',
    description: 'Комплексное оснащение учебных кабинетов.',
    img: classroom,
  },
  {
    number: '13',
    title: 'ПОЖАРНОЕ ДЕЛО',
    description: 'Оборудование для подготовки специалистов пожарной службы.',
    img: pozharka,
  },
  {
    number: '14',
    title: 'ПОЖАРНАЯ БЕЗОПАСНОСТЬ, СПАСАТЕЛЬНЫЕ РАБОТЫ',
    description: 'Подготовка специалистов по пожарной безопасности и спасательным работам.',
    img: rescue,
  },
  {
    number: '15',
    title: 'МОРСКОЕ ДЕЛО',
    description: 'Учебное оборудование для морского транспорта.',
    img: marine,
  },
  {
    number: '16',
    title: 'РАДИОТЕХНИКА',
    description: 'Учебные комплексы для изучения радиоэлектроники.',
    img: radio,
  },
  {
    number: '17',
    title: 'СЕЛЬСКОЕ ХОЗЯЙСТВО',
    description: 'Оборудование для аграрного образования.',
    img: agriculture,
  },
  {
    number: '18',
    title: 'СТРОИТЕЛЬНЫЕ МАТЕРИАЛЫ, МАШИНЫ И ТЕХНОЛОГИИ',
    description: 'Подготовка специалистов строительной отрасли.',
    img: construction,
  },
  {
    number: '19',
    title: 'ТОПЛИВНО-ЭНЕРГЕТИЧЕСКИЙ КОМПЛЕКС',
    description: 'Оборудование для подготовки специалистов энергетики.',
    img: energy,
  },
  {
    number: '20',
    title: 'ПРОФЕССИОНАЛЫ',
    description: 'Решения для подготовки и оценки профессионального мастерства.',
    img: professionals,
  },
  {
    number: '21',
    title: 'ПРОФЕССИОНАЛИТЕТ',
    description: 'Практико-ориентированная подготовка востребованных специалистов.',
    img: professionalitet,
  },
  {
    number: '22',
    title: 'ДЕМОНСТРАЦИОННЫЙ ЭКЗАМЕН',
    description: 'Оборудование для оценки профессиональных компетенций.',
    img: exam,
  },
  {
    number: '23',
    title: 'ШКОЛЫ',
    description: 'Оснащение образовательных учреждений учебными комплексами.',
    img: school,
  },
  {
    number: '24',
    title: 'ДОСААФ',
    description: 'Подготовка специалистов и обучение практическим навыкам.',
    img: dosaaf,
  },
];

export default function Directions() {
  return (
    <section className={styles.directions}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>НАШИ ВОЗМОЖНОСТИ</span>
          <h2>НАПРАВЛЕНИЯ ПОДГОТОВКИ</h2>
          <p>
            Комплексные решения для обучения, развития и оценки
            профессиональных навыков.
          </p>
        </div>

        <div className={styles.grid}>
          {directions.map((direction) => (
            <article className={styles.card} key={direction.number}>
              <div className={styles.icon}>
                {direction.img ? (
                  <img
                    src={direction.img}
                    alt=""
                    className={styles.iconImage}
                  />
                ) : (
                  <DirectionIcon type={direction.icon} />
                )}
              </div>

              <h3>{direction.title}</h3>

              <a href="#consultation" className={styles.link}>
                Подробнее
                <img src={arrow} alt="" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
