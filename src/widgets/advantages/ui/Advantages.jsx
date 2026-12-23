import Icon from '../../../shared/ui/Icon';
import s from './Advantages.module.scss';

const advantages = [
  ['factory', 'Российское производство'],
  ['truck', 'Доставка по всей России'],
  ['microscope', 'Научный подход к разработкам'],
  ['settings-2', 'Полный цикл производства'],
  ['book-open-check', 'Соответствие ФГОС'],
];

export default function Advantages() {
  return (
    <section id="advantages" className={s.section} aria-label="Преимущества">
      <div className={'wrap ' + s.list}>
        {advantages.map(([icon, text]) => <div key={icon}><Icon name={icon} size={31}/>{text}</div>)}
      </div>
    </section>
  );
}
