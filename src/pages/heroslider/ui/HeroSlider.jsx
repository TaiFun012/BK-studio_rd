
import { useEffect, useState } from 'react';
import styles from './HeroSlider.module.scss';
import arrow from '../../../assets/image/arrow.svg';
import slideone from '../../../assets/image/professionals_slider/hero-1.png';
import slidetwo from '../../../assets/image/professionals_slider/hero-2.png';
import slidethree from '../../../assets/image/professionals_slider/hero-3.png';

const slides = [slideone, slidetwo, slidethree];

export default function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setActiveSlide((current) =>
      (current - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) =>
      (current + 1) % slides.length
    );
  };

  return (
    <section className={styles.hero}>
      <div className={styles.card}>
        <div className={styles.content}>
          <span className={styles.year}>2026</span>

          <p className={styles.description}>
            «БК-студия» производит учебное оборудование для
            Всероссийского чемпионатного движения по
            профессиональному мастерству «Профессионалы»,
            для образовательной программы «Профессионалитет»,
            для проведения демонстрационного экзамена
            профильного уровня в рамках «Профессионалитета».
          </p>
        </div>

        <div className={styles.visual}>
          {slides.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`Учебное оборудование и профессиональная подготовка — ${index + 1}`}
              className={`${styles.image} ${
                activeSlide === index ? styles.active : ''
              }`}
            />
          ))}

          <button
            type="button"
            className={`${styles.arrow} ${styles.prev}`}
            onClick={prevSlide}
            aria-label="Предыдущий слайд"
          >
            <img src={arrow} alt="" />
          </button>

          <button
            type="button"
            className={`${styles.arrow} ${styles.next}`}
            onClick={nextSlide}
            aria-label="Следующий слайд"
          >
            <img src={arrow} alt="" />
          </button>

          <div className={styles.dots}>
            {slides.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Перейти к слайду ${index + 1}`}
                aria-current={activeSlide === index ? 'true' : undefined}
                className={`${styles.dot} ${
                  activeSlide === index ? styles.activeDot : ''
                }`}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        </div>

        <nav className={styles.links}>
          <a href="#professionals" className={styles.blackButton}>
            ПРОФЕССИОНАЛЫ
          </a>

          <a href="#professionalitet" className={styles.blueButton}>
            ПРОФЕССИОНАЛИТЕТ
          </a>

          <a href="#exam" className={styles.grayButton}>
            ДЕМОНСТРАЦИОННЫЙ ЭКЗАМЕН
          </a>
        </nav>
      </div>
    </section>
  );
}
