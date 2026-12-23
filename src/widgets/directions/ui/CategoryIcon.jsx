import sprite from '../../../assets/brand/categories.svg';

export default function CategoryIcon({ type }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
      <use href={sprite + '#' + type} />
    </svg>
  );
}
