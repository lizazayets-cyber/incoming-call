import s from './AnimationDemo.module.scss';

function IconMic() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
      <path d="M12 2a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 2Z" fill="currentColor" />
      <path d="M5.5 11a.75.75 0 0 1 .75.75A5.75 5.75 0 0 0 12 17.5a5.75 5.75 0 0 0 5.75-5.75.75.75 0 0 1 1.5 0A7.25 7.25 0 0 1 12.75 19v2.25a.75.75 0 0 1-1.5 0V19A7.25 7.25 0 0 1 4.75 11.75.75.75 0 0 1 5.5 11Z" fill="currentColor" />
    </svg>
  );
}

function IconMicWithWaves() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
      <path d="M12 2a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 2Z" fill="currentColor" />
      <path d="M5.5 11a.75.75 0 0 1 .75.75A5.75 5.75 0 0 0 12 17.5a5.75 5.75 0 0 0 5.75-5.75.75.75 0 0 1 1.5 0A7.25 7.25 0 0 1 12.75 19v2.25a.75.75 0 0 1-1.5 0V19A7.25 7.25 0 0 1 4.75 11.75.75.75 0 0 1 5.5 11Z" fill="currentColor" />
      <path d="M20 10.5c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1ZM22 9c.55 0 1 .45 1 1v2c0 .55-.45 1-1 1s-1-.45-1-1v-2c0-.55.45-1 1-1ZM4 10.5c-.55 0-1 .45-1 1s.45 1 1 1 1-.45 1-1-.45-1-1-1ZM2 9c-.55 0-1 .45-1 1v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1Z" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

function IconMicWithDots() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
      <path d="M12 2a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 2Z" fill="currentColor" />
      <path d="M5.5 11a.75.75 0 0 1 .75.75A5.75 5.75 0 0 0 12 17.5a5.75 5.75 0 0 0 5.75-5.75.75.75 0 0 1 1.5 0A7.25 7.25 0 0 1 12.75 19v2.25a.75.75 0 0 1-1.5 0V19A7.25 7.25 0 0 1 4.75 11.75.75.75 0 0 1 5.5 11Z" fill="currentColor" />
      <circle cx="3" cy="11.5" r="1.5" fill="currentColor" opacity="0.4" />
      <circle cx="21" cy="11.5" r="1.5" fill="currentColor" opacity="0.4" />
      <circle cx="2" cy="8" r="1" fill="currentColor" opacity="0.3" />
      <circle cx="22" cy="8" r="1" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

export default function AnimationDemo() {
  return (
    <div className={s.page}>
      <div className={s.header}>
        <h1>Варианты анимации микрофона</h1>
        <p>Выберите понравившийся вариант</p>
      </div>

      <div className={s.grid}>
        {/* Вариант 1 */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim1}`}>
              <IconMic />
            </div>
          </div>
          <h3>1. Простая пульсация</h3>
          <p>Плавное увеличение/уменьшение. Универсально и ненавязчиво.</p>
        </div>

        {/* Вариант 2 */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim2}`}>
              <IconMic />
            </div>
          </div>
          <h3>2. Волны</h3>
          <p>Расходящиеся круговые волны. Красивый визуальный эффект.</p>
        </div>

        {/* Вариант 3 */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim3}`}>
              <IconMic />
            </div>
          </div>
          <h3>3. Дрожание</h3>
          <p>Быстрая вибрация. Имитация звуковых колебаний.</p>
        </div>

        {/* Вариант 4 */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim4}`}>
              <IconMic />
            </div>
          </div>
          <h3>4. Свечение</h3>
          <p>Мягкое зеленое свечение. Элегантный стиль.</p>
        </div>

        {/* Вариант 5 */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim5}`}>
              <IconMic />
            </div>
          </div>
          <h3>5. Вращение</h3>
          <p>Покачивание влево-вправо. Динамичный эффект.</p>
        </div>

        {/* Вариант 6 */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim6}`}>
              <IconMic />
            </div>
          </div>
          <h3>6. Растяжение</h3>
          <p>Сжатие/растяжение. Как эквалайзер.</p>
        </div>

        {/* Вариант 7 */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim7}`}>
              <IconMic />
            </div>
          </div>
          <h3>7. Пульсация + Свечение</h3>
          <p>Комбинированный эффект. Максимальная заметность.</p>
        </div>

        {/* Вариант 8 */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim8}`}>
              <IconMic />
            </div>
          </div>
          <h3>8. Дрожание + Свечение</h3>
          <p>Реалистичная имитация активного микрофона.</p>
        </div>
      </div>

      <div className={s.divider} />

      <div className={s.header}>
        <h2>Варианты иконок</h2>
      </div>

      <div className={s.iconGrid}>
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim1}`}>
              <IconMic />
            </div>
          </div>
          <h3>Стандартная</h3>
        </div>

        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim1}`}>
              <IconMicWithWaves />
            </div>
          </div>
          <h3>С волнами</h3>
        </div>

        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={`${s.icon} ${s.anim1}`}>
              <IconMicWithDots />
            </div>
          </div>
          <h3>С точками</h3>
        </div>
      </div>
    </div>
  );
}
