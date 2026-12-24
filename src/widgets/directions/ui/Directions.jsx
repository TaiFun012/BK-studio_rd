import { useRef, useState } from 'react';
import { catalog } from '../../../shared/catalog';
import Icon from '../../../shared/ui/Icon';
import CategoryDialog from './CategoryDialog';
import CategoryIcon from './CategoryIcon';
import s from './Directions.module.scss';

const mobilePreviewCount = 4;

// Optional breaks for long Russian words in narrow cards.
const labels = {
  'Агротехнологические классы': 'Агротехно\u00ADлогические классы',
  'Демонстрационный экзамен': 'Демонстра\u00ADционный экзамен',
  'Профессионалитет': 'Профессио\u00ADналитет',
};

export default function Directions({ onSelect }) {
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const firstExtra = useRef(null);

  function toggleCategories(event) {
    const button = event.currentTarget;
    setExpanded(!expanded);
    requestAnimationFrame(() => {
      const target = expanded ? button : firstExtra.current;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    });
  }

  return (
    <section className={s.section} id="catalog" aria-labelledby="catalog-heading">
      <div className={s.up}>
        <a href="#top" aria-label="В начало страницы"><Icon name="arrow-up" size={24}/></a>
      </div>
      <div className={s.container}>
        <header className={s.heading}>
          <h2 id="catalog-heading">Популярные категории</h2>
          <p>Комплексные решения для обучения, развития и оценки профессиональных навыков.</p>
        </header>
        <div className={s.grid} id="categories">
          {catalog.map((item, index) => (
            <button type="button" className={s.card} key={item.title}
              ref={index === mobilePreviewCount ? firstExtra : null}
              data-collapsed={!expanded && index >= mobilePreviewCount}
              aria-haspopup="dialog" aria-label={'Подробнее — ' + item.title}
              onClick={() => setSelected(item)}>
              <span className={s.icon}><CategoryIcon type={item.icon} /></span>
              <span className={s.title}>{labels[item.title] || item.title}</span>
              <span className={s.more}>Подробнее <Icon name="arrow-right" strokeWidth={1.6} /></span>
            </button>
          ))}
        </div>
        {catalog.length > mobilePreviewCount && (
          <button type="button" className={'btn ' + s.toggle}
            aria-controls="categories" aria-expanded={expanded} onClick={toggleCategories}>
            {expanded ? 'Свернуть' : 'Смотреть все'}
            <Icon name="chevron-down" size={20} />
          </button>
        )}
      </div>
      {selected && (
        <CategoryDialog category={selected} onClose={() => setSelected(null)} onSelect={onSelect} />
      )}
    </section>
  );
}
