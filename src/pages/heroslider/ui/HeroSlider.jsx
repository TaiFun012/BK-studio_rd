import { useState } from 'react';
import Icon from '../../../shared/ui/Icon';
import student from '../../../assets/image/professionals_slider/hero-2.png';
import tools from '../../../assets/image/professionals_slider/hero-1.png';
import machine from '../../../assets/image/professionals_slider/hero-3.png';
import s from './HeroSlider.module.scss';

const programs = [
  {
    title: 'Профессионалы', photo: student, alt: 'Участник чемпионата работает с инструментом',
    text: 'Оборудование для тренировок и соревнований Всероссийского чемпионатного движения по профессиональному мастерству.',
    path: 'worldskills-russia',
  },
  {
    title: 'Профессионалитет', photo: tools, alt: 'Студент работает в учебной мастерской',
    text: 'Оснащаем мастерские колледжей для практической подготовки студентов по программе «Профессионалитет».',
    path: 'prof',
  },
  {
    title: 'Демонстрационный экзамен', photo: machine, alt: 'Проверка работы промышленного станка',
    text: 'Подбираем оборудование для проведения демонстрационного экзамена профильного уровня и оценки практических навыков.',
    path: 'demo-ehkzamen',
  },
];

export default function HeroSlider({ onSelect }) {
  const [active, setActive] = useState(0);
  const program = programs[active];
  return (
    <section className={'wrap ' + s.programs} id="programs">
      <div>
        <span className="eyebrow">Программы обучения</span>
        <h2>Подготовка специалистов</h2>
        <div className={s.options}>
          {programs.map((item, index) => (
            <div className={s.item} key={item.path}>
              <h3>
                <button aria-expanded={index === active} aria-controls={item.path} onClick={() => setActive(index)}>
                  {item.title}<Icon name="chevron-down" size={20}/>
                </button>
              </h3>
              <div id={item.path} hidden={index !== active}>
                <p>{item.text}</p>
                <a className="link" href="#individual" onClick={() => onSelect(item.title)}>Выбрать оборудование <Icon name="arrow-right" size={18}/></a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <figure>
        <img key={program.path} loading="lazy" src={program.photo} alt={program.alt} />
        <div>
          <button aria-label="Предыдущая программа" onClick={() => setActive((active + programs.length - 1) % programs.length)}><Icon name="arrow-left"/></button>
          <button aria-label="Следующая программа" onClick={() => setActive((active + 1) % programs.length)}><Icon name="arrow-right"/></button>
        </div>
      </figure>
    </section>
  );
}
