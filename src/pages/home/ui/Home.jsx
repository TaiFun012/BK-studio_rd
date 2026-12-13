import { useEffect, useState } from 'react';
import styles from './Home.module.scss';
import arrow from '../../../assets/image/arrow.svg';
import arrowBlack from '../../../assets/image/arrow-black.svg';
import slide1 from '../../../assets/image/hero_slider/1.png';
import slide2 from '../../../assets/image/hero_slider/2.png';
import slide3 from '../../../assets/image/hero_slider/3.png';

const slides = [
  {
    image: slide1,
    firstLine: 'ЦЕНТРЫ',
    secondLine: 'ТЕХНИЧЕСКОГО ОБУЧЕНИЯ',
    description: (
      <>
        Разработаем и произведем интерактивные
        <br />
        тренажеры на статической или
        <br />
        динамической платформе.
      </>
    ),
  },
  {
    image: slide2,
    firstLine: 'УЧЕБНО-ТРЕНАЖЕРНЫЕ',
    secondLine: 'КОМПЛЕКСЫ',
    description: (
      <>
        Обучающие системы предназначены
        <br />
        для автоматизации процесса обучения
        <br />
        и контроля знаний технологического
        <br />
        персонала.
      </>
    ),
  },
  {
    image: slide3,
    firstLine: 'ИНТЕРАКТИВНЫЕ',
    secondLine: 'ТРЕНАЖЕРЫ',
    description: (
      <>
        Разработаем и произведем
        <br />
        интерактивные тренажеры на
        <br />
        статической или динамической
        <br />
        платформе.
      </>
    ),
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const changeSlide = (direction) => {
    setActiveSlide(
      (current) => (current + direction + slides.length) % slides.length,
    );
  };

  const slide = slides[activeSlide];

  
return (
  <main className={styles.home}>
    <section className={styles.hero}>
      <img
        key={activeSlide}
        className={styles.heroImage}
        src={slide.image}
        alt="Учебное оборудование"
      />

      <div className={styles.heroOverlay}></div>

      <div key={activeSlide} className={styles.heroLayout}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            <span>{slide.firstLine}</span>
            <span>{slide.secondLine}</span>
          </h1>

          <p className={styles.description}>{slide.description}</p>

          <a className={styles.button} href="#catalog">
            Подробнее
            <span aria-hidden="true" className={styles.promoLink}>
              <img src={arrowBlack} alt="" />
            </span>
          </a>
        </div>
      </div>

      <div className={styles.slideControls}>
        <button
          className={styles.arrow1}
          type="button"
          onClick={() => changeSlide(-1)}
          aria-label="Предыдущий слайд"
        >
          <img src={arrow} alt="" />
        </button>

        <div className={styles.dots}>
          {slides.map((item, index) => (
            <button
              key={item.firstLine}
              type="button"
              className={`${styles.dot} ${
                activeSlide === index ? styles.activeDot : ''
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Слайд ${index + 1}`}
              aria-current={activeSlide === index ? 'true' : undefined}
            />
          ))}
        </div>

        <button
          className={styles.arrow2}
          type="button"
          onClick={() => changeSlide(1)}
          aria-label="Следующий слайд"
        >
          <img src={arrow} alt="" />
        </button>
      </div>

      <div className={styles.slideNumber}>
        {activeSlide + 1} <span>- {slides.length}</span>
      </div>
    </section>
  </main>
);
}