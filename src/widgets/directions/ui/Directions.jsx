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
    icon: 'medicine',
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
    icon: 'oil',
  },
  {
    number: '12',
    title: 'ОБЩИЕ КАБИНЕТЫ',
    description: 'Комплексное оснащение учебных кабинетов.',
    icon: 'classroom',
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
    icon: 'rescue',
  },
  {
    number: '15',
    title: 'МОРСКОЕ ДЕЛО',
    description: 'Учебное оборудование для морского транспорта.',
    icon: 'marine',
  },
  {
    number: '16',
    title: 'РАДИОТЕХНИКА',
    description: 'Учебные комплексы для изучения радиоэлектроники.',
    icon: 'radio',
  },
  {
    number: '17',
    title: 'СЕЛЬСКОЕ ХОЗЯЙСТВО',
    description: 'Оборудование для аграрного образования.',
    icon: 'agriculture',
  },
  {
    number: '18',
    title: 'СТРОИТЕЛЬНЫЕ МАТЕРИАЛЫ, МАШИНЫ И ТЕХНОЛОГИИ',
    description: 'Подготовка специалистов строительной отрасли.',
    icon: 'construction',
  },
  {
    number: '19',
    title: 'ТОПЛИВНО-ЭНЕРГЕТИЧЕСКИЙ КОМПЛЕКС',
    description: 'Оборудование для подготовки специалистов энергетики.',
    icon: 'energy',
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
    icon: 'exam',
  },
  {
    number: '23',
    title: 'ШКОЛЫ',
    description: 'Оснащение образовательных учреждений учебными комплексами.',
    icon: 'school',
  },
  {
    number: '24',
    title: 'ДОСААФ',
    description: 'Подготовка специалистов и обучение практическим навыкам.',
    icon: 'dosaaf',
  },
];

function DirectionIcon({ type }) {
  const icons = {
    agro: (
      <>
        <path d="M12 21V11" />
        <path d="M12 15C5 15 4 9 4 5c6 0 8 4 8 10Z" />
        <path d="M12 17c0-6 4-9 8-9 0 5-2 9-8 9Z" />
      </>
    ),
    car: (
      <>
        <path d="M3 13l2-6h14l2 6" />
        <path d="M3 13h18v6H3z" />
        <circle cx="7" cy="19" r="2" />
        <circle cx="17" cy="19" r="2" />
        <path d="M7 7l2-3h6l2 3" />
      </>
    ),
    drone: (
      <>
        <rect x="8" y="9" width="8" height="5" rx="2" />
        <path d="M12 9V5M8 11H4M16 11h4M10 14l-3 6M14 14l3 6" />
        <path d="M2 5h4M18 5h4M3 3v4M21 3v4" />
      </>
    ),
    military: (
      <>
        <path d="M12 2 15 9l7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1 3-7Z" />
      </>
    ),
    mining: (
      <>
        <path d="M3 19 9 5l9 8v6H3Z" />
        <path d="M9 5l3-2 9 8v8h-3" />
        <path d="M3 19h18M7 19v-3h5v3" />
        <circle cx="9" cy="5" r="2" />
      </>
    ),
    aviation: (
      <>
        <path d="m3 11 8 2 8-8 2 1-5 9 3 6-2 1-5-5-5 2-1-2 4-4-7-1Z" />
      </>
    ),
    railway: (
      <>
        <rect x="5" y="3" width="14" height="15" rx="3" />
        <path d="M8 7h8v5H8zM8 18l-3 3M16 18l3 3M9 15h.01M15 15h.01M8 21h8" />
      </>
    ),
    medicine: (
      <>
        <path d="M7 3h10M9 3v5M15 3v5" />
        <path d="M9 8c-5 2-5 8-2 11 3 3 7 3 10 0 3-3 3-9-2-11" />
        <path d="M12 10v7M8.5 13.5h7" />
      </>
    ),
    metallurgy: (
      <>
        <path d="M12 2a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" />
        <path d="M7 14 10 8l3 6 3-5M8 18l8-8M5 5l3 3" />
        <path d="M4 21h16" />
      </>
    ),
    metro: (
      <>
        <path d="M3 20 9 4l3 8 3-8 6 16H3Z" />
        <path d="M8 16h8M10 20v-4M14 20v-4" />
      </>
    ),
    oil: (
      <>
        <path d="M3 20h18M5 20V9l6-3v14M11 20l5-8 3 8" />
        <path d="M5 9l-2-3 8-3 5 4M16 12h3M14 15h4" />
        <path d="M8 6v14" />
      </>
    ),
    classroom: (
      <>
        <rect x="3" y="3" width="18" height="13" rx="1" />
        <path d="M7 7h10M7 10h10M7 13h6M12 16v5M7 21h10" />
      </>
    ),
    fire: (
      <>
        <path d="M12 22c5 0 8-4 8-9 0-4-3-7-5-9 0 4-2 5-3 6-1-4-3-6-3-6-1 5-5 8-5 12 0 4 3 6 8 6Z" />
        <path d="M12 19c-2 0-3-2-2-4 1-1 2-2 2-3 3 2 4 5 0 7Z" />
      </>
    ),
    rescue: (
      <>
        <path d="M4 10a8 8 0 0 1 16 0" />
        <path d="M3 10h18v3H3zM12 13v5M8 18h8" />
        <path d="M12 3V1M9 21h6" />
      </>
    ),
    marine: (
      <>
        <path d="M3 17h18l-3 4H7l-4-4Z" />
        <path d="M8 17V5l8 7h-8M16 12v5M4 22h16" />
        <path d="M8 5h5M12 5V2" />
      </>
    ),
    radio: (
      <>
        <path d="M3 8h18v10H3z" />
        <path d="M7 8V5M7 5l10-3M7 12h10M7 15h10" />
        <circle cx="17" cy="18" r="1" />
      </>
    ),
    agriculture: (
      <>
        <path d="M12 21V9" />
        <path d="M12 13C5 13 4 8 4 5c5 0 8 3 8 8Z" />
        <path d="M12 17c0-6 4-9 8-9 0 5-3 9-8 9Z" />
        <path d="M5 21h14M8 3l2 2M16 3l-2 2" />
      </>
    ),
    construction: (
      <>
        <path d="M3 5h18M12 5v15M5 20h14M8 5V3h8v2" />
        <path d="M12 8h7M19 8v5M16 13h6M17 16h4" />
        <path d="M9 20v-4h6v4" />
      </>
    ),
    energy: (
      <>
        <path d="M13 2 5 13h6l-1 9 9-12h-6l1-8Z" />
        <path d="M3 21h18" />
      </>
    ),
    professionals: (
      <>
        <circle cx="12" cy="12" r="9" strokeDasharray="3 2" />
        <path d="M12 3a9 9 0 1 0 9 9" />
        <path d="M9 12l2 2 4-5" />
      </>
    ),
    professionalitet: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
        <path d="m10 12 2 2 3-4" />
      </>
    ),
    exam: (
      <>
        <path d="M12 3 3 8l9 5 9-5-9-5Z" />
        <path d="M6 10v6l6 3 6-3v-6M21 8v7" />
        <path d="M10 11h4" />
      </>
    ),
    school: (
      <>
        <path d="M3 10 12 4l9 6v10H3V10Z" />
        <path d="M8 20v-6h8v6M7 10h10M12 4v6" />
      </>
    ),
    dosaaf: (
      <>
        <path d="M12 2 15 9l7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1 3-7Z" />
        <path d="M4 4 20 20M20 4 4 20" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[type]}
    </svg>
  );
};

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
