import s from './Stats.module.scss';

const facts = [
  ['2000', 'год основания компании'],
  ['63', 'учебных кабинета'],
  ['2 000', 'реализованных проектов', true],
  ['4 000', 'единиц оборудования', true],
];

export default function Stats() {
  return (
    <section aria-label="БК-студия в цифрах" className={'wrap ' + s.stats}>
      {facts.map(([value, text, more]) => (
        <div key={text}>
          <strong>{value}{more && <span>+</span>}</strong>
          <p>{text}</p>
        </div>
      ))}
    </section>
  );
}
