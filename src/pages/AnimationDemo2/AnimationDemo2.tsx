import { useState, useEffect } from 'react';
import s from './AnimationDemo2.module.scss';

function IconMic() {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
      <path d="M12 2a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 2Z" fill="currentColor" />
      <path d="M5.5 11a.75.75 0 0 1 .75.75A5.75 5.75 0 0 0 12 17.5a5.75 5.75 0 0 0 5.75-5.75.75.75 0 0 1 1.5 0A7.25 7.25 0 0 1 12.75 19v2.25a.75.75 0 0 1-1.5 0V19A7.25 7.25 0 0 1 4.75 11.75.75.75 0 0 1 5.5 11Z" fill="currentColor" />
    </svg>
  );
}

export default function AnimationDemo2() {
  const [levels, setLevels] = useState([40, 70, 90, 60, 30]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLevels([
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
        Math.random() * 100,
      ]);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={s.page}>
      <div className={s.header}>
        <h1>Новые варианты анимации</h1>
        <p>Более понятные и креативные решения</p>
      </div>

      <div className={s.grid}>
        {/* Вариант 1: Google Meet стиль */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.googleMeet}>
              <div className={s.googleMeetBars}>
                <div className={s.gmBar} style={{ height: `${levels[0]}%` }} />
                <div className={s.gmBar} style={{ height: `${levels[1]}%` }} />
                <div className={s.gmBar} style={{ height: `${levels[2]}%` }} />
                <div className={s.gmBar} style={{ height: `${levels[1]}%` }} />
                <div className={s.gmBar} style={{ height: `${levels[0]}%` }} />
              </div>
              <div className={s.icon}>
                <IconMic />
              </div>
            </div>
          </div>
          <h3>1. Google Meet стиль</h3>
          <p>Полоски снизу танцуют как в Google Meet</p>
        </div>

        {/* Вариант 2: Круговой индикатор */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.circularProgress}>
              <svg className={s.progressRing} width="80" height="80">
                <circle
                  className={s.progressRingCircle}
                  stroke="#40b259"
                  strokeWidth="3"
                  fill="transparent"
                  r="36"
                  cx="40"
                  cy="40"
                />
              </svg>
              <div className={s.icon}>
                <IconMic />
              </div>
            </div>
          </div>
          <h3>2. Круговой прогресс</h3>
          <p>Круг заполняется по мере уровня звука</p>
        </div>

        {/* Вариант 3: Пульсирующие точки */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.dotsContainer}>
              <div className={`${s.dot} ${s.dot1}`} />
              <div className={`${s.dot} ${s.dot2}`} />
              <div className={`${s.dot} ${s.dot3}`} />
              <div className={`${s.dot} ${s.dot4}`} />
              <div className={s.icon}>
                <IconMic />
              </div>
            </div>
          </div>
          <h3>3. Пульсирующие точки</h3>
          <p>Точки вокруг микрофона пульсируют по очереди</p>
        </div>

        {/* Вариант 4: Волны снизу */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.waveContainer}>
              <div className={s.icon}>
                <IconMic />
              </div>
              <div className={s.waves}>
                <div className={`${s.wave} ${s.wave1}`} />
                <div className={`${s.wave} ${s.wave2}`} />
                <div className={`${s.wave} ${s.wave3}`} />
              </div>
            </div>
          </div>
          <h3>4. Звуковые волны</h3>
          <p>Волны поднимаются снизу вверх</p>
        </div>

        {/* Вариант 5: Breathing (дыхание) */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.breathingContainer}>
              <div className={s.breathingCircle} />
              <div className={s.icon}>
                <IconMic />
              </div>
            </div>
          </div>
          <h3>5. Дыхание</h3>
          <p>Плавное расширение/сжатие фона</p>
        </div>

        {/* Вариант 6: Радар */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.radarContainer}>
              <div className={s.radarLine} />
              <div className={s.radarCircle} />
              <div className={s.icon}>
                <IconMic />
              </div>
            </div>
          </div>
          <h3>6. Радар</h3>
          <p>Сканирующая линия как на радаре</p>
        </div>

        {/* Вариант 7: Частицы */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.particlesContainer}>
              <div className={`${s.particle} ${s.p1}`} />
              <div className={`${s.particle} ${s.p2}`} />
              <div className={`${s.particle} ${s.p3}`} />
              <div className={`${s.particle} ${s.p4}`} />
              <div className={`${s.particle} ${s.p5}`} />
              <div className={`${s.particle} ${s.p6}`} />
              <div className={s.icon}>
                <IconMic />
              </div>
            </div>
          </div>
          <h3>7. Частицы</h3>
          <p>Маленькие частицы летят от микрофона</p>
        </div>

        {/* Вариант 8: Энергетическое поле */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.energyContainer}>
              <div className={s.energyRing1} />
              <div className={s.energyRing2} />
              <div className={s.energyRing3} />
              <div className={s.icon}>
                <IconMic />
              </div>
            </div>
          </div>
          <h3>8. Энергетическое поле</h3>
          <p>Несколько колец вращаются вокруг</p>
        </div>

        {/* Вариант 9: Прямоугольные индикаторы */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.rectIndicators}>
              <div className={s.rect} />
              <div className={s.rect} />
              <div className={s.rect} />
              <div className={s.rect} />
              <div className={s.icon}>
                <IconMic />
              </div>
            </div>
          </div>
          <h3>9. Угловые индикаторы</h3>
          <p>Прямоугольники в углах загораются по очереди</p>
        </div>

        {/* Вариант 10: Пульс с изменением цвета */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.colorPulse}>
              <div className={s.icon}>
                <IconMic />
              </div>
            </div>
          </div>
          <h3>10. Цветовой пульс</h3>
          <p>Меняет цвет от зеленого к желтому/красному</p>
        </div>

        {/* Вариант 11: Звуковая дорожка */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.soundtrackContainer}>
              <div className={s.soundtrack}>
                <div className={s.soundLine} />
                <div className={s.soundLine} />
                <div className={s.soundLine} />
              </div>
              <div className={s.icon}>
                <IconMic />
              </div>
            </div>
          </div>
          <h3>11. Звуковая дорожка</h3>
          <p>Горизонтальные полоски как на аудио-записи</p>
        </div>

        {/* Вариант 12: Простой индикатор внизу */}
        <div className={s.card}>
          <div className={s.iconWrapper}>
            <div className={s.simpleIndicator}>
              <div className={s.icon}>
                <IconMic />
              </div>
              <div className={s.simpleBar}>
                <div className={s.simpleBarFill} />
              </div>
            </div>
          </div>
          <h3>12. Простой индикатор</h3>
          <p>Полоска внизу показывает уровень</p>
        </div>
      </div>
    </div>
  );
}
