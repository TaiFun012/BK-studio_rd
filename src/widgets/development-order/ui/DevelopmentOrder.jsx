import RequestForm from '../../../shared/ui/RequestForm';
import { email, sales } from '../../../shared/links';
import Icon from '../../../shared/ui/Icon';
import s from './DevelopmentOrder.module.scss';

export default function DevelopmentOrder({ direction, onClear }) {
  return (
    <section className={'wrap ' + s.section} id="individual">
      <div>
        <span className="eyebrow">Индивидуальный проект</span>
        <h2>Разработка на заказ</h2>
        <p>Расскажите, чему хотите научить студентов и какое помещение планируете оснастить. Инженеры предложат комплектацию и подготовят техническое решение.</p>
        <a href="tel:+78001002369"><Icon name="phone" size={20}/>{sales}</a>
        <a href={'mailto:' + email}><Icon name="mail" size={20}/>{email}</a>
      </div>
      <RequestForm project direction={direction} onClear={onClear} />
    </section>
  );
}
