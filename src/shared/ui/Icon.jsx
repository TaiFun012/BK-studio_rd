import sprite from '../../assets/brand/icons.svg';

export default function Icon({ name, size = 22, ...props }) {
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size}
      fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <use href={sprite + '#' + name} />
    </svg>
  );
}
