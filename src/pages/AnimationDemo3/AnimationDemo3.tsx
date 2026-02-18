import s from './AnimationDemo3.module.scss';

function IconMic() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 2a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 2Z" fill="currentColor" />
      <path d="M5.5 11a.75.75 0 0 1 .75.75A5.75 5.75 0 0 0 12 17.5a5.75 5.75 0 0 0 5.75-5.75.75.75 0 0 1 1.5 0A7.25 7.25 0 0 1 12.75 19v2.25a.75.75 0 0 1-1.5 0V19A7.25 7.25 0 0 1 4.75 11.75.75.75 0 0 1 5.5 11Z" fill="currentColor" />
    </svg>
  );
}

function IconMicFilled() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mic-fill-icon">
      <defs>
        {/* Градиент для заполнения */}
        <linearGradient id="fillGradient" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#40b259" stopOpacity="1" />
          <stop offset="50%" stopColor="#52c16a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#52c16a" stopOpacity="0.7" />
        </linearGradient>

        {/* Маска в форме микрофона */}
        <clipPath id="micClip">
          <path d="M12 2a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 2Z" />
          <path d="M5.5 11a.75.75 0 0 1 .75.75A5.75 5.75 0 0 0 12 17.5a5.75 5.75 0 0 0 5.75-5.75.75.75 0 0 1 1.5 0A7.25 7.25 0 0 1 12.75 19v2.25a.75.75 0 0 1-1.5 0V19A7.25 7.25 0 0 1 4.75 11.75.75.75 0 0 1 5.5 11Z" />
        </clipPath>
      </defs>

      {/* Основная форма микрофона - белая */}
      <g opacity="0.9">
        <path d="M12 2a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 2Z" fill="white" />
        <path d="M5.5 11a.75.75 0 0 1 .75.75A5.75 5.75 0 0 0 12 17.5a5.75 5.75 0 0 0 5.75-5.75.75.75 0 0 1 1.5 0A7.25 7.25 0 0 1 12.75 19v2.25a.75.75 0 0 1-1.5 0V19A7.25 7.25 0 0 1 4.75 11.75.75.75 0 0 1 5.5 11Z" fill="white" />
      </g>

      {/* Заполнение - анимируется снизу вверх */}
      <g clipPath="url(#micClip)">
        <rect
          x="0"
          y="0"
          width="24"
          height="24"
          fill="url(#fillGradient)"
          className="fill-rect"
        />
      </g>

      {/* Контур микрофона для четкости */}
      <g opacity="0.8">
        <path d="M12 2a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 2Z" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
        <path d="M5.5 11a.75.75 0 0 1 .75.75A5.75 5.75 0 0 0 12 17.5a5.75 5.75 0 0 0 5.75-5.75.75.75 0 0 1 1.5 0A7.25 7.25 0 0 1 12.75 19v2.25a.75.75 0 0 1-1.5 0V19A7.25 7.25 0 0 1 4.75 11.75.75.75 0 0 1 5.5 11Z" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

function IconChevronDown() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function AnimationDemo3() {
  return (
    <div className={s.page}>
      <div className={s.header}>
        <h1>Варианты в интерфейсе</h1>
        <p>Как будут выглядеть анимации в реальной кнопке</p>
      </div>

      <div className={s.grid}>
        {/* Вариант 1: Google Meet */}
        <div className={s.demoCard}>
          <h3>1. Google Meet стиль</h3>
          <p className={s.description}>Полоски снизу как в Google Meet</p>

          <div className={s.controlsPreview}>
            <button className={s.controlBtn}>
              <div className={s.googleMeetWrapper}>
                <div className={s.googleMeetBars}>
                  <div className={s.gmBar} />
                  <div className={s.gmBar} />
                  <div className={s.gmBar} />
                  <div className={s.gmBar} />
                  <div className={s.gmBar} />
                </div>
                <IconMic />
              </div>
              <span className={s.separator} />
              <span className={s.chevron}><IconChevronDown /></span>
            </button>
          </div>

          <div className={s.pros}>
            <div className={s.proItem}>✅ Сразу видно активность</div>
            <div className={s.proItem}>✅ Показывает реальный уровень</div>
            <div className={s.proItem}>✅ Привычный вид</div>
          </div>
        </div>

        {/* Вариант 10: Цветовой пульс */}
        <div className={s.demoCard}>
          <h3>10. Цветовой пульс</h3>
          <p className={s.description}>Меняет цвет от зеленого к красному</p>

          <div className={s.controlsPreview}>
            <button className={s.controlBtn}>
              <div className={s.colorPulseIcon}>
                <IconMic />
              </div>
              <span className={s.separator} />
              <span className={s.chevron}><IconChevronDown /></span>
            </button>
          </div>

          <div className={s.pros}>
            <div className={s.proItem}>✅ Показывает громкость цветом</div>
            <div className={s.proItem}>✅ Яркий и заметный</div>
            <div className={s.proItem}>✅ Интуитивно понятно</div>
          </div>
        </div>

        {/* Вариант 12: Простой индикатор */}
        <div className={s.demoCard}>
          <h3>12. Простой индикатор</h3>
          <p className={s.description}>Полоска под иконкой</p>

          <div className={s.controlsPreview}>
            <button className={s.controlBtn}>
              <div className={s.simpleWrapper}>
                <IconMic />
                <div className={s.simpleIndicatorBar}>
                  <div className={s.simpleIndicatorFill} />
                </div>
              </div>
              <span className={s.separator} />
              <span className={s.chevron}><IconChevronDown /></span>
            </button>
          </div>

          <div className={s.pros}>
            <div className={s.proItem}>✅ Минимализм</div>
            <div className={s.proItem}>✅ Не отвлекает</div>
            <div className={s.proItem}>✅ Четкий индикатор</div>
          </div>
        </div>

        {/* НОВЫЙ: Заполнение */}
        <div className={s.demoCard}>
          <h3>13. Заполнение (НОВЫЙ)</h3>
          <p className={s.description}>Микрофон наполняется зеленым цветом снизу по его форме</p>

          <div className={s.controlsPreview}>
            <button className={s.controlBtn}>
              <div className={s.fillWrapper}>
                <IconMicFilled />
              </div>
              <span className={s.separator} />
              <span className={s.chevron}><IconChevronDown /></span>
            </button>
          </div>

          <div className={s.pros}>
            <div className={s.proItem}>✅ Заполнение по форме иконки</div>
            <div className={s.proItem}>✅ Наглядно показывает уровень</div>
            <div className={s.proItem}>✅ Уникальный эффект</div>
          </div>
        </div>
      </div>

      <div className={s.fullPreviewSection}>
        <h2>Полный интерфейс</h2>
        <p>Как будет выглядеть в контексте всей панели управления</p>

        {/* Google Meet стиль */}
        <div className={s.fullInterface}>
          <div className={s.interfaceLabel}>Google Meet стиль</div>
          <div className={s.bottomBar}>
            <span className={s.logo}>Frisbee Meet</span>
            <div className={s.centerControls}>
              <button className={`${s.controlBtn} ${s.active}`}>
                <div className={s.googleMeetWrapper}>
                  <div className={s.googleMeetBars}>
                    <div className={s.gmBar} />
                    <div className={s.gmBar} />
                    <div className={s.gmBar} />
                    <div className={s.gmBar} />
                    <div className={s.gmBar} />
                  </div>
                  <IconMic />
                </div>
                <span className={s.separator} />
                <span className={s.chevron}><IconChevronDown /></span>
              </button>
              <button className={s.controlBtnIcon}>📹</button>
              <button className={s.controlBtnIcon}>😊</button>
            </div>
            <div className={s.rightControls}>
              <span className={s.participantCount}>👥 12</span>
            </div>
          </div>
        </div>

        {/* Цветовой пульс */}
        <div className={s.fullInterface}>
          <div className={s.interfaceLabel}>Цветовой пульс</div>
          <div className={s.bottomBar}>
            <span className={s.logo}>Frisbee Meet</span>
            <div className={s.centerControls}>
              <button className={`${s.controlBtn} ${s.active}`}>
                <div className={s.colorPulseIcon}>
                  <IconMic />
                </div>
                <span className={s.separator} />
                <span className={s.chevron}><IconChevronDown /></span>
              </button>
              <button className={s.controlBtnIcon}>📹</button>
              <button className={s.controlBtnIcon}>😊</button>
            </div>
            <div className={s.rightControls}>
              <span className={s.participantCount}>👥 12</span>
            </div>
          </div>
        </div>

        {/* Простой индикатор */}
        <div className={s.fullInterface}>
          <div className={s.interfaceLabel}>Простой индикатор</div>
          <div className={s.bottomBar}>
            <span className={s.logo}>Frisbee Meet</span>
            <div className={s.centerControls}>
              <button className={`${s.controlBtn} ${s.active}`}>
                <div className={s.simpleWrapper}>
                  <IconMic />
                  <div className={s.simpleIndicatorBar}>
                    <div className={s.simpleIndicatorFill} />
                  </div>
                </div>
                <span className={s.separator} />
                <span className={s.chevron}><IconChevronDown /></span>
              </button>
              <button className={s.controlBtnIcon}>📹</button>
              <button className={s.controlBtnIcon}>😊</button>
            </div>
            <div className={s.rightControls}>
              <span className={s.participantCount}>👥 12</span>
            </div>
          </div>
        </div>

        {/* Заполнение */}
        <div className={s.fullInterface}>
          <div className={s.interfaceLabel}>Заполнение</div>
          <div className={s.bottomBar}>
            <span className={s.logo}>Frisbee Meet</span>
            <div className={s.centerControls}>
              <button className={`${s.controlBtn} ${s.active}`}>
                <div className={s.fillWrapper}>
                  <IconMicFilled />
                </div>
                <span className={s.separator} />
                <span className={s.chevron}><IconChevronDown /></span>
              </button>
              <button className={s.controlBtnIcon}>📹</button>
              <button className={s.controlBtnIcon}>😊</button>
            </div>
            <div className={s.rightControls}>
              <span className={s.participantCount}>👥 12</span>
            </div>
          </div>
        </div>
      </div>

      <div className={s.navigation}>
        <a href="#demo">← Первые варианты</a>
        <a href="#demo2">← Все варианты</a>
        <a href="#vks">Вернуться к ВКС →</a>
      </div>
    </div>
  );
}
