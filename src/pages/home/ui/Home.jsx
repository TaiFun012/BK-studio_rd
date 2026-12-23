import { useEffect, useState } from 'react';
import Icon from '../../../shared/ui/Icon';
import workshop from '../../../assets/image/professionals_slider/hero-1.png';
import railway from '../../../assets/image/hero_slider/1.png';
import simulator from '../../../assets/image/hero_slider/3.png';
import s from './Home.module.scss';

const slides = [
  {
    image: workshop, alt: 'Студент отрабатывает слесарные навыки в мастерской',
    title: 'Учебное оборудование',
    text: 'Разрабатываем и производим тренажёры, стенды и макеты для колледжей, вузов и предприятий.',
  },
  {
    compact: true, image: railway, alt: 'Действующий макет железной дороги',
    title: 'Центры технического обучения',
    text: 'Оснащаем учебные кабинеты и полигоны. Подбираем оборудование, доставляем его и проводим инструктаж.',
  },
  {
    compact: true, image: simulator, alt: 'Бульдозер в симуляторе строительной площадки',
    title: 'Интерактивные тренажёры',
    text: 'Воспроизводим рабочие ситуации на статических и динамических платформах для безопасных тренировок.',
  },
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [play, setPlay] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (!play) return;
    const id = setTimeout(() => setIndex((index + 1) % slides.length), 5000);
    return () => clearTimeout(id);
  }, [play, index]);

  const choose = next => {
    setIndex((next + slides.length) % slides.length);
  };

  return (
    <section aria-label="Учебные решения" aria-roledescription="Карусель" className={s.hero}>
      <div className={s.photo}>
        {slides.map(({ image, alt }, i) => (
          <img key={image} src={image} alt={alt} aria-hidden={i !== index}
            fetchPriority={i === 0 ? 'high' : 'low'} />
        ))}
      </div>
      <svg className={s.facets} viewBox="0 0 1440 570" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H830L690 315 865 570H0Z" fill="#003398" />
        <path d="M555 0H830L690 315Z" fill="#0942ac"/>
        <path d="M830 0H950L690 315Z" fill="#4178dd" fillOpacity=".52"/>
        <path d="M690 315 980 570H865Z" fill="#1550c0" fillOpacity=".7"/>
        <path d="M690 315 865 570H528Z" fill="#1145a9"/>
        <path d="M690 315 528 570H210Z" fill="#063da3"/>
      </svg>
      <div className={'wrap ' + s.layout}>
        <div className={s.content}>
          <div className={'eyebrow ' + s.label}>Российский производитель</div>
          <div className={s.stack} aria-live={play ? 'off' : 'polite'}>
            {slides.map(({ title, text, compact }, i) => {
              const Title = i === index ? 'h1' : 'div';
              return (
                <div key={title} className={s.copy} aria-hidden={i !== index}>
                  <Title className={compact ? s.long : ''}>{title}</Title>
                  <p>{text}</p>
                </div>
              );
            })}
          </div>
          <a className="btn yellow" href="#catalog">Каталог оборудования <Icon name="arrow-right" size={21}/></a>
        </div>
        <div className={s.controls}>
          <button onClick={() => choose(index - 1)} aria-label="Предыдущий слайд"><Icon name="arrow-left"/></button>
          <button onClick={() => choose(index + 1)} aria-label="Следующий слайд"><Icon name="arrow-right"/></button>
          <span className={s.count}>0{index + 1}</span>
          <div className={s.steps}>
            {slides.map(({ title }, i) => <button key={title} aria-label={title} aria-current={index === i} onClick={() => choose(i)}/>)}
          </div>
          <span className={s.total}>0{slides.length}</span>
          <button className={s.pause} onClick={() => setPlay(!play)} aria-label={play ? 'Остановить показ' : 'Запустить показ'}>
            <Icon name={play ? 'pause' : 'play'} size={15} fill="currentColor" />
          </button>
        </div>
      </div>
    </section>
  );
}
