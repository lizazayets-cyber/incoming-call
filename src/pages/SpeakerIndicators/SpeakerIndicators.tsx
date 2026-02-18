import s from './SpeakerIndicators.module.scss';

function IconMicOff() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 1a2.5 2.5 0 0 0-2.5 2.5v4a2.5 2.5 0 0 0 5 0v-4A2.5 2.5 0 0 0 8 1Z" fill="currentColor" opacity="0.5" />
      <path d="M3.5 7a.5.5 0 0 1 .5.5A4 4 0 0 0 12 7.5a.5.5 0 0 1 1 0 5 5 0 0 1-4.5 4.975V14a.5.5 0 0 1-1 0v-1.525A5 5 0 0 1 3 7.5a.5.5 0 0 1 .5-.5Z" fill="currentColor" opacity="0.5" />
      <line x1="2.5" y1="2.5" x2="13.5" y2="13.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export default function SpeakerIndicators() {
  return (
    <div className={s.page}>
      <div className={s.header}>
        <h1>Индикаторы активного спикера</h1>
        <p>Варианты обозначения участника, который сейчас говорит</p>
      </div>

      <div className={s.currentVariant}>
        <h3>Текущий вариант (зеленая рамка)</h3>
        <div className={s.tileWrapper}>
          <div className={`${s.videoTile} ${s.activeSpeaker}`}>
            <img
              className={s.videoImage}
              src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
              alt="Андрей Резанцев"
            />
            <div className={s.participantName}>
              <span className={s.nameText}>Андрей Резанцев</span>
            </div>
          </div>
        </div>
      </div>

      <div className={s.grid}>
        {/* Вариант 1: Пульсирующая рамка */}
        <div className={s.card}>
          <h3>1. Пульсирующая рамка</h3>
          <p>Рамка пульсирует - привлекает внимание</p>
          <div className={s.tileWrapper}>
            <div className={`${s.videoTile} ${s.variant1}`}>
              <img
                className={s.videoImage}
                src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                alt="Speaker"
              />
              <div className={s.participantName}>
                <span className={s.nameText}>Андрей Резанцев</span>
              </div>
            </div>
          </div>
        </div>

        {/* Вариант 2: Волны по углам */}
        <div className={s.card}>
          <h3>2. Волны по углам</h3>
          <p>Анимированные уголки</p>
          <div className={s.tileWrapper}>
            <div className={`${s.videoTile} ${s.variant2}`}>
              <div className={s.corner} />
              <div className={s.corner} />
              <div className={s.corner} />
              <div className={s.corner} />
              <img
                className={s.videoImage}
                src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                alt="Speaker"
              />
              <div className={s.participantName}>
                <span className={s.nameText}>Андрей Резанцев</span>
              </div>
            </div>
          </div>
        </div>

        {/* Вариант 3: Полоски эквалайзера сверху */}
        <div className={s.card}>
          <h3>3. Эквалайзер сверху</h3>
          <p>Танцующие полоски как индикатор</p>
          <div className={s.tileWrapper}>
            <div className={`${s.videoTile} ${s.variant3}`}>
              <div className={s.topEqualizer}>
                <div className={s.eqBar} />
                <div className={s.eqBar} />
                <div className={s.eqBar} />
                <div className={s.eqBar} />
                <div className={s.eqBar} />
              </div>
              <img
                className={s.videoImage}
                src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                alt="Speaker"
              />
              <div className={s.participantName}>
                <span className={s.nameText}>Андрей Резанцев</span>
              </div>
            </div>
          </div>
        </div>

        {/* Вариант 4: Свечение + иконка */}
        <div className={s.card}>
          <h3>4. Свечение + иконка</h3>
          <p>Мягкое свечение и микрофон</p>
          <div className={s.tileWrapper}>
            <div className={`${s.videoTile} ${s.variant4}`}>
              <div className={s.micBadge}>🎤</div>
              <img
                className={s.videoImage}
                src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                alt="Speaker"
              />
              <div className={s.participantName}>
                <span className={s.nameText}>Андрей Резанцев</span>
              </div>
            </div>
          </div>
        </div>

        {/* Вариант 5: Бегущие точки */}
        <div className={s.card}>
          <h3>5. Бегущие точки</h3>
          <p>Точки бегут по периметру</p>
          <div className={s.tileWrapper}>
            <div className={`${s.videoTile} ${s.variant5}`}>
              <div className={s.runningDots}>
                <div className={s.dot} />
                <div className={s.dot} />
                <div className={s.dot} />
                <div className={s.dot} />
              </div>
              <img
                className={s.videoImage}
                src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                alt="Speaker"
              />
              <div className={s.participantName}>
                <span className={s.nameText}>Андрей Резанцев</span>
              </div>
            </div>
          </div>
        </div>

        {/* Вариант 6: Двойная рамка */}
        <div className={s.card}>
          <h3>6. Двойная рамка</h3>
          <p>Внешняя + внутренняя рамка</p>
          <div className={s.tileWrapper}>
            <div className={`${s.videoTile} ${s.variant6}`}>
              <img
                className={s.videoImage}
                src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                alt="Speaker"
              />
              <div className={s.participantName}>
                <span className={s.nameText}>Андрей Резанцев</span>
              </div>
            </div>
          </div>
        </div>

        {/* Вариант 7: Бейдж "ГОВОРИТ" */}
        <div className={s.card}>
          <h3>7. Бейдж "ГОВОРИТ"</h3>
          <p>Текстовая метка сверху</p>
          <div className={s.tileWrapper}>
            <div className={`${s.videoTile} ${s.variant7}`}>
              <div className={s.speakingBadge}>ГОВОРИТ</div>
              <img
                className={s.videoImage}
                src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                alt="Speaker"
              />
              <div className={s.participantName}>
                <span className={s.nameText}>Андрей Резанцев</span>
              </div>
            </div>
          </div>
        </div>

        {/* Вариант 8: Градиентная рамка */}
        <div className={s.card}>
          <h3>8. Градиентная рамка</h3>
          <p>Переливающаяся рамка</p>
          <div className={s.tileWrapper}>
            <div className={`${s.videoTile} ${s.variant8}`}>
              <img
                className={s.videoImage}
                src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                alt="Speaker"
              />
              <div className={s.participantName}>
                <span className={s.nameText}>Андрей Резанцев</span>
              </div>
            </div>
          </div>
        </div>

        {/* Вариант 9: Круговой прогресс */}
        <div className={s.card}>
          <h3>9. Круговой прогресс</h3>
          <p>Круг в углу показывает активность</p>
          <div className={s.tileWrapper}>
            <div className={`${s.videoTile} ${s.variant9}`}>
              <div className={s.circleProgress}>
                <svg width="32" height="32" viewBox="0 0 32 32">
                  <circle
                    cx="16"
                    cy="16"
                    r="14"
                    stroke="#40b259"
                    strokeWidth="3"
                    fill="none"
                    strokeDasharray="88"
                    strokeDashoffset="22"
                    className={s.progressCircle}
                  />
                </svg>
              </div>
              <img
                className={s.videoImage}
                src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                alt="Speaker"
              />
              <div className={s.participantName}>
                <span className={s.nameText}>Андрей Резанцев</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={s.navigation}>
        <a href="#vks">Вернуться к ВКС →</a>
      </div>
    </div>
  );
}
