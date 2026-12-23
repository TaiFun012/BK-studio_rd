import { useState } from 'react';
import { email } from '../links';
import Icon from './Icon';
import s from './RequestForm.module.scss';

const countries = [
  ['Россия', 'ru', '7'], ['Беларусь', 'by', '375'], ['Казахстан', 'kz', '7'],
  ['Армения', 'am', '374'], ['Эстония', 'ee', '372'], ['Украина', 'ua', '380'],
  ['Германия', 'de', '49'], ['США', 'us', '1'], ['Великобритания', 'gb', '44'],
  ['Франция', 'fr', '33'], ['Италия', 'it', '39'], ['Польша', 'pl', '48'],
  ['Китай', 'cn', '86'], ['Турция', 'tr', '90'],
];

export default function RequestForm({ project = false, direction = '', onClear }) {
  const [region, setRegion] = useState('ru');
  const [prepared, setPrepared] = useState(null);
  const draft = prepared?.direction === direction ? prepared.text : '';
  const [copied, setCopied] = useState(false);
  const [, , code] = countries.find(([,flag]) => flag === region);
  const subject = project ? 'Разработка учебного оборудования' : 'Консультация по оборудованию';

  function prepare(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const phone = '+' + code + fields.get('phone').replace(/\D/g,'');
    const text = project
      ? ['Прошу обсудить индивидуальный проект.', fields.get('task').trim(),
         'Имя: ' + fields.get('name').trim(), 'Электронная почта: ' + fields.get('email')]
      : ['Прошу перезвонить для консультации по учебному оборудованию.'];
    if (direction) text.splice(1, 0, 'Направление: ' + direction);
    setPrepared({direction, text: ['Здравствуйте!', ...text, 'Телефон: ' + phone].join('\n')});
    setCopied(false);
  }

  return (
    <form className={project ? s.project : s.short} onSubmit={prepare} onChange={() => setPrepared(null)}>
      {project && <>
        {direction && <div className={s.selection} role="status">
          <span>{direction}</span>
          <button type="button" aria-label="Убрать направление" onClick={() => {setPrepared(null); onClear();}}>
            <Icon name="x" size={18}/>
          </button>
        </div>}
        <label>Имя<input name="name" autoComplete="name" placeholder="Как к вам обращаться" required pattern=".*\S.*" maxLength={70} /></label>
        <label>Электронная почта<input type="email" name="email" autoComplete="email" placeholder="name@example.ru" required maxLength={120} /></label>
      </>}
      <div className={s.line}>
        <div className={s.phone}>
          <div className={s.country}>
            <span className={s[region]} />
            <span>+{code}</span>
            <Icon name="chevron-down" size={15}/>
            <select aria-label="Страна" value={region} onChange={event => setRegion(event.target.value)}>
              {countries.map(([name, flag, prefix]) => <option value={flag} key={flag}>{name} +{prefix}</option>)}
            </select>
          </div>
          <input name="phone" type="tel" autoComplete="tel-national" inputMode="tel" required
            placeholder={code === '7' ? '(999) 000-00-00' : 'Номер телефона'}
            aria-label="Номер телефона" maxLength={24}
            onChange={event => {
              const input = event.currentTarget;
              const digits = input.value.replace(/\D/g, '');
              const valid = code === '7' ? digits.length === 10 : digits.length >= 6 && digits.length + code.length <= 15;
              input.setCustomValidity(valid && /^[\d\s()+-]+$/.test(input.value) ? '' : 'Введите номер без кода страны' + (code === '7' ? ' — 10 цифр' : ''));
            }} key={region}/>
        </div>
        {!project && <button className="btn yellow">Консультация <Icon name="arrow-right" size={18}/></button>}
      </div>
      {project && <>
        <label>Ваша задача<textarea name="task" rows="3" maxLength={500} placeholder="Что нужно разработать или оснастить?" /></label>
        <button className="btn">Подготовить заявку <Icon name="arrow-right" size={19}/></button>
      </>}
      {draft && <div className={s.draft} role="status">
        <b>Текст письма готов</b>
        <p>Отправьте его на {email} из своей почты.</p>
        <textarea readOnly aria-label="Текст письма" value={draft} rows={project ? 6 : 4} onFocus={e => e.target.select()} />
        <a className="link" href={'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(draft)}>Открыть почту <Icon name="mail" size={17}/></a>
        <button type="button" className="link" onClick={async event => {
          const field = event.currentTarget.parentElement.querySelector('textarea');
          try { await navigator.clipboard.writeText(draft); setCopied(true); }
          catch { field.select(); }
        }}>{copied ? 'Скопировано' : 'Скопировать'} <Icon name={copied ? 'check' : 'copy'} size={17}/></button>
      </div>}
      <small>После заполнения формы отправьте заявку через свою почту.</small>
    </form>
  );
}
