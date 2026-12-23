import RequestForm from '../../../shared/ui/RequestForm';
import s from './Consultation.module.scss';

export default function Consultation() {
  return (
    <section className={s.section} id="consultation">
      <div className={'wrap ' + s.row}>
        <div>
          <h2>Поможем с выбором</h2>
          <p>Подберём оборудование под вашу программу и бюджет.</p>
        </div>
        <RequestForm />
      </div>
    </section>
  );
}
