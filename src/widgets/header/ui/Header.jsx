import { useEffect, useRef, useState } from 'react';
import logo from '../../../assets/brand/logo.svg';
import Icon from '../../../shared/ui/Icon';
import { companyLinks, navigation, phones } from '../../../shared/links';
import { catalog } from '../../../shared/catalog';
import s from './Header.module.scss';

const normalize = text => text.toLowerCase().replaceAll('ё', 'е').trim();
const searchItems = [...catalog, ...[...navigation, ...companyLinks].map(([title, href]) => ({title, href}))];
const menu = [...navigation, ...companyLinks];
const mainLinks = [['О компании', '#about'], ['Разработка на заказ', '#individual'], ['Контакты', '#contacts']];

function Search({ onSelect }) {
  const [query, setQuery] = useState('');
  const words = normalize(query).split(/\s+/);
  const hits = searchItems.filter(({ title, keywords }) =>
    words.every(word => normalize(title + ' ' + (keywords || '')).includes(word)));
  return (
    <>
      <h2 id="panel-title">Поиск по сайту</h2>
      <label className={s.field}>
        <Icon name="search" />
        <input type="search" aria-label="Поиск по сайту" placeholder="Например, БПЛА"
          value={query} onChange={event => setQuery(event.target.value)} />
      </label>
      <p role="status">{query.trim() ? 'Найдено разделов — ' + hits.length : 'Популярные направления'}</p>
      {(query.trim() ? hits : hits.slice(0, 6)).map(item =>
        <a key={item.title} href={item.href || '#individual'} onClick={() => !item.href && onSelect(item.title)}>
          {item.title}<Icon name="arrow-right" size={18}/>
        </a>)}
      {!hits.length && <a href="#catalog">Перейти в каталог <Icon name="arrow-right" /></a>}
    </>
  );
}

export default function Header({ onSelect }) {
  const [panel, setPanel] = useState(null);
  const dialog = useRef(null);
  useEffect(() => {
    if (!panel) return;
    if (!dialog.current.open) dialog.current.showModal();
    dialog.current.querySelector('input')?.focus();
  }, [panel]);

  return (
    <header className={s.header}>
      <div className={'wrap ' + s.row}>
        <a className={s.logo} href="#top" aria-label="БК-студия — главная">
          <img src={logo} alt="БК-СТУДИЯ — простые решения сложных задач" width="227" height="57" />
        </a>
        <nav className={s.nav} aria-label="Основная навигация">
          {mainLinks.map(([label, url]) => <a key={url} href={url}>{label}</a>)}
        </nav>
        <div className={s.phones}>
          {phones.map(({title, icon, number, href}) => (
            <a key={href} href={href} aria-label={title + ' ' + number}>
              <Icon name={icon} size={16}/><span>{title}</span><b>{number}</b>
            </a>
          ))}
        </div>
        <div className={s.actions}>
          <button className={s.search} aria-label="Поиск" onClick={() => setPanel('search')}><Icon name="search" size={21}/></button>
          <button className={s.burger} aria-label="Открыть меню" onClick={() => setPanel('menu')}><Icon name="menu" size={22}/></button>
          <a className={'btn ' + s.catalog} href="#catalog"><Icon name="layout-grid" size={19}/>Каталог</a>
        </div>
      </div>
      <dialog ref={dialog} className={s.dialog} aria-labelledby="panel-title" onClose={() => setPanel(null)}
        onKeyDown={e => { if (e.key === 'Escape') { e.preventDefault(); dialog.current.close(); } }}
        onClick={e => { if (e.target === e.currentTarget || e.target.closest('a')) dialog.current.close(); }}>
        <div className={s.sheet}>
          <button className={s.close} aria-label="Закрыть" onClick={() => dialog.current.close()}><Icon name="x" /></button>
          {panel === 'search' ? <Search onSelect={onSelect}/> : (
            <>
              <h2 id="panel-title">Меню</h2>
              <button className={s.find} onClick={() => setPanel('search')}>Поиск по сайту <Icon name="search" size={19}/></button>
              {menu.map(([label, url]) => <a key={url} href={url}>{label}<Icon name={url.startsWith('#') ? 'arrow-right' : 'arrow-up-right'} size={18}/></a>)}
            </>
          )}
        </div>
      </dialog>
    </header>
  );
}
