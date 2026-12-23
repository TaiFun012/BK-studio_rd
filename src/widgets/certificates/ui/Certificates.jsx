import digital from '../../../assets/image/min-digital.svg';
import industry from '../../../assets/image/min-rf.svg';
import s from './Certificates.module.scss';

export default function Certificates() {
  return (
    <section id="registers" aria-label="Государственные реестры" className={s.band}>
      <div className={'wrap ' + s.row}>
        <div>
          <img loading="lazy" src={digital} alt="Минцифры России"/>
          <span>Наши программы входят в единый реестр российского ПО</span>
        </div>
        <div>
          <img loading="lazy" src={industry} alt="Минпромторг России"/>
          <span>Оборудование включено в реестр Минпромторга России</span>
        </div>
      </div>
    </section>
  );
}
