
import { useState } from 'react';
import styles from './DevelopmentOrder.module.scss';
import ArDown from '../../../assets/image/arrow-down.svg';

const countries = [
  { name: 'Россия', flag: 'ru', code: '+7' },
  { name: 'Эстония', flag: 'ee', code: '+372' },
  { name: 'Беларусь', flag: 'by', code: '+375' },
  { name: 'Казахстан', flag: 'kz', code: '+7' },
  { name: 'Украина', flag: 'ua', code: '+380' },
  { name: 'Армения', flag: 'am', code: '+374' },
  { name: 'Германия', flag: 'de', code: '+49' },
  { name: 'США', flag: 'us', code: '+1' },
  { name: 'Великобритания', flag: 'gb', code: '+44' },
  { name: 'Франция', flag: 'fr', code: '+33' },
  { name: 'Италия', flag: 'it', code: '+39' },
  { name: 'Польша', flag: 'pl', code: '+48' },
  { name: 'Китай', flag: 'cn', code: '+86' },
  { name: 'Турция', flag: 'tr', code: '+90' },
];

export default function Consultation() {
  const [country, setCountry] = useState(countries[0]);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isCountryOpen, setIsCountryOpen] = useState(false);

  const handlePhoneChange = (event) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 15);
    setPhone(digits);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className={styles.consultationSection}>

      {/* Синий блок */}
      <div className={styles.bannerArea}>
        <div className={styles.bannerContainer}>
          <a className={styles.banner}>
            <h2>
              Заказать разработку по индивидуальному заказу
            </h2>
            <p>Мы ответим Вам в течение 1 минуты</p>
          </a>
        </div>
      </div>

      {/* Серый блок с формой */}
      <div id="consultation" className={styles.consultation}>
        <div className={styles.container}>
          <form className={styles.form} onSubmit={handleSubmit}>

            <div className={styles.formRow}>
              <input
                className={styles.textInput}
                type="text"
                placeholder="Имя"
                value={name}
                onChange={(event) => setName(event.target.value)}
                aria-label="Имя"
              />

              <input
                className={styles.textInput}
                type="email"
                placeholder="Email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-label="Email"
              />

              <div className={styles.phoneInput}>
                <div className={styles.countryPicker}>
                  <button
                    type="button"
                    className={styles.countryButton}
                    onClick={() => setIsCountryOpen((prev) => !prev)}
                    aria-label="Выбрать страну"
                    aria-expanded={isCountryOpen}
                  >
                    <span className={`fi fi-${country.flag}`} />
                    <span className={styles.countryArrow}>
                      <img src={ArDown} alt="" />
                    </span>
                  </button>

                  {isCountryOpen && (
                    <div className={styles.countryList}>
                      {countries.map((item) => (
                        <button
                          type="button"
                          className={styles.countryOption}
                          key={item.name}
                          onClick={() => {
                            setCountry(item);
                            setPhone('');
                            setIsCountryOpen(false);
                          }}
                        >
                          <span className={`fi fi-${item.flag} ${styles.optionFlag}`} />
                          <span>{item.name}</span>
                          <span className={styles.optionCode}>
                            {item.code}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <span className={styles.countryCode}>
                  {country.code}
                </span>

                <input
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={15}
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder="(000) 000-00-00"
                  aria-label="Номер телефона"
                />
              </div>

              <button type="submit" className={styles.submitButton}>
                ОТПРАВИТЬ
              </button>
            </div>

            <div className={styles.agreement}>
              <p>
                Нажимая на кнопку «Отправить заявку», Вы принимаете условия
                <a href="#privacy"> «Пользовательского соглашения»</a>
              </p>

              <p>
                Информация о представленном на сайте товаре носит справочный характер.
              </p>
            </div>

          </form>
        </div>
      </div>

    </section>
  );
}
