import { useEffect, useRef, useState } from 'react';
import { productDescriptions } from '../../../shared/productDescriptions';
import { products } from '../../../shared/products';
import Icon from '../../../shared/ui/Icon';
import CategoryIcon from './CategoryIcon';
import s from './Directions.module.scss';

export default function CategoryDialog({ category, onClose, onSelect }) {
  const [browsing, setBrowsing] = useState(false);
  const dialog = useRef(null);
  const heading = useRef(null);
  const browseButton = useRef(null);
  const items = products[category.icon];

  useEffect(() => {
    const modal = dialog.current;
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    const target = browsing ? heading.current : browseButton.current;
    target.focus({ preventScroll: true });
  }, [browsing]);

  function request(product) {
    onSelect(product ? category.title + ' — ' + product.title : category.title);
    dialog.current.close();
  }

  return (
    <dialog ref={dialog} aria-labelledby="category-title"
      aria-describedby={browsing ? undefined : 'category-description'}
      className={s.dialog} data-browsing={browsing} onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}>
      <div className={s.details}>
        <div className={s.toolbar}>
          {browsing && (
            <button type="button" className={s.back} onClick={() => setBrowsing(false)}>
              <Icon name="arrow-left" size={18} /> К описанию
            </button>
          )}
          <button type="button" className={s.close} aria-label="Закрыть" onClick={() => dialog.current.close()}>
            <Icon name="x" />
          </button>
        </div>
        {!browsing && <span className={s.icon}><CategoryIcon type={category.icon} /></span>}
        <h3 id="category-title" ref={heading} tabIndex={-1}>{category.title}</h3>
        {browsing ? (
          <ul className={s.products}>
            {items.map(product => (
              <li key={product.id}>
                <a className={s.product} href="#individual" onClick={() => request(product)}>
                  <div className={s.productHeading}>
                    <img src={import.meta.env.BASE_URL + 'products/' + product.id + '.webp'}
                      alt="" width="290" height="190" decoding="async" />
                    <div>
                      {product.related && <small>Из смежной категории</small>}
                      <strong>{product.title}</strong>
                    </div>
                  </div>
                  <p>{productDescriptions[product.id]}</p>
                  <span>В заявку <Icon name="arrow-right" size={17} /></span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <p id="category-description">{category.description}</p>
            <div className={s.actions}>
              <button type="button" ref={browseButton} className="btn" onClick={() => setBrowsing(true)}>
                <Icon name="layout-grid" size={19} /> Смотреть товары
                <span className={s.count}>{items.length}</span>
              </button>
              <a className={'btn ' + s.assistance} href="#individual" onClick={() => request()}>
                Подобрать оборудование <Icon name="arrow-right" size={19} />
              </a>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
