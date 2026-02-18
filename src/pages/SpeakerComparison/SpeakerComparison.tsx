import s from './SpeakerComparison.module.scss';

export default function SpeakerComparison() {
  return (
    <div className={s.page}>
      <div className={s.header}>
        <h1>Анализ индикаторов активного спикера</h1>
        <p>Как показывают активного говорящего в популярных сервисах</p>
      </div>

      <div className={s.comparison}>
        {/* Google Meet */}
        <div className={s.serviceCard}>
          <div className={s.serviceHeader}>
            <h2>Google Meet</h2>
            <div className={s.serviceBadge}>Самый популярный</div>
          </div>
          <p className={s.serviceDescription}>
            Google Meet использует белую жирную рамку вокруг плитки активного спикера
          </p>

          <div className={s.features}>
            <h4>Особенности:</h4>
            <div className={s.feature}>✅ Белая рамка толщиной 3-4px</div>
            <div className={s.feature}>✅ Появляется мгновенно при речи</div>
            <div className={s.feature}>✅ Без анимации - четко и быстро</div>
            <div className={s.feature}>✅ Работает на темном фоне</div>
            <div className={s.feature}>💡 Простота и скорость распознавания</div>
          </div>

          <div className={s.tileDemo}>
            <div className={`${s.videoTile} ${s.googleMeet}`}>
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

        {/* Zoom */}
        <div className={s.serviceCard}>
          <div className={s.serviceHeader}>
            <h2>Zoom</h2>
            <div className={s.serviceBadge}>Корпоративный стандарт</div>
          </div>
          <p className={s.serviceDescription}>
            Zoom использует синюю рамку + желтая рамка для активной камеры
          </p>

          <div className={s.features}>
            <h4>Особенности:</h4>
            <div className={s.feature}>✅ Синяя рамка для активного спикера</div>
            <div className={s.feature}>✅ Желтая для выбранного видео</div>
            <div className={s.feature}>✅ Толщина 2-3px</div>
            <div className={s.feature}>✅ Может быть двойная (синяя + желтая)</div>
            <div className={s.feature}>💡 Различает спикера и фокус</div>
          </div>

          <div className={s.tileDemo}>
            <div className={`${s.videoTile} ${s.zoom}`}>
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

        {/* Яндекс.Телемост */}
        <div className={s.serviceCard}>
          <div className={s.serviceHeader}>
            <h2>Яндекс.Телемост</h2>
            <div className={s.serviceBadge}>Российский сервис</div>
          </div>
          <p className={s.serviceDescription}>
            Яндекс использует желтую рамку + может увеличивать плитку говорящего
          </p>

          <div className={s.features}>
            <h4>Особенности:</h4>
            <div className={s.feature}>✅ Желтая/золотая рамка</div>
            <div className={s.feature}>✅ Толщина 2-3px</div>
            <div className={s.feature}>✅ Плитка может увеличиваться</div>
            <div className={s.feature}>✅ Плавная анимация появления</div>
            <div className={s.feature}>💡 Яркий акцент на спикере</div>
          </div>

          <div className={s.tileDemo}>
            <div className={`${s.videoTile} ${s.yandex}`}>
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

      <div className={s.recommendations}>
        <h2>📊 Рекомендации по выбору</h2>

        <div className={s.recommendationCard}>
          <h3>Google Meet стиль</h3>
          <div className={s.pros}>
            <div className={s.proTitle}>Плюсы:</div>
            <div>• Универсальный белый цвет</div>
            <div>• Мгновенное распознавание</div>
            <div>• Не отвлекает от контента</div>
            <div>• Привычен большинству пользователей</div>
          </div>
          <div className={s.cons}>
            <div className={s.consTitle}>Минусы:</div>
            <div>• Может сливаться со светлым фоном</div>
            <div>• Менее заметен издалека</div>
          </div>
          <div className={s.bestFor}>✨ Лучше для: корпоративные встречи, вебинары</div>
        </div>

        <div className={s.recommendationCard}>
          <h3>Zoom стиль</h3>
          <div className={s.pros}>
            <div className={s.proTitle}>Плюсы:</div>
            <div>• Синий цвет хорошо заметен</div>
            <div>• Можно различить спикера и выбранное видео</div>
            <div>• Корпоративный стандарт</div>
          </div>
          <div className={s.cons}>
            <div className={s.consTitle}>Минусы:</div>
            <div>• Синий может быть слишком холодным</div>
            <div>• Две рамки могут запутать</div>
          </div>
          <div className={s.bestFor}>✨ Лучше для: многолюдные конференции, обучение</div>
        </div>

        <div className={s.recommendationCard}>
          <h3>Яндекс стиль</h3>
          <div className={s.pros}>
            <div className={s.proTitle}>Плюсы:</div>
            <div>• Желтый очень заметный и дружелюбный</div>
            <div>• Яркий акцент</div>
            <div>• Увеличение плитки помогает видеть спикера</div>
          </div>
          <div className={s.cons}>
            <div className={s.consTitle}>Минусы:</div>
            <div>• Может быть слишком ярким</div>
            <div>• Увеличение может отвлекать</div>
          </div>
          <div className={s.bestFor}>✨ Лучше для: небольшие встречи, творческие команды</div>
        </div>
      </div>

      <div className={s.adaptedVariants}>
        <h2>🎨 Адаптированные варианты для вашего проекта</h2>
        <p>На основе анализа предлагаю следующие варианты:</p>

        <div className={s.variantGrid}>
          {/* Вариант 1: Google Meet адаптация */}
          <div className={s.variantCard}>
            <h4>Вариант 1: Google Meet стиль</h4>
            <p>Белая рамка 3px без анимации</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v1}`}>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐⭐ Универсальный</div>
          </div>

          {/* Вариант 2: Зеленая как сейчас */}
          <div className={s.variantCard}>
            <h4>Вариант 2: Зеленая рамка</h4>
            <p>Текущий вариант, подчеркивает активность</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v2}`}>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐ Яркий</div>
          </div>

          {/* Вариант 3: Синяя Zoom */}
          <div className={s.variantCard}>
            <h4>Вариант 3: Zoom стиль</h4>
            <p>Синяя рамка 2-3px</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v3}`}>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐ Корпоративный</div>
          </div>

          {/* Вариант 4: Желтая Яндекс */}
          <div className={s.variantCard}>
            <h4>Вариант 4: Яндекс стиль</h4>
            <p>Желтая рамка 3px</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v4}`}>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐ Яркий и дружелюбный</div>
          </div>

          {/* Вариант 5: Белая с тенью */}
          <div className={s.variantCard}>
            <h4>Вариант 5: Белая с тенью</h4>
            <p>Белая рамка + свечение для лучшей видимости</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v5}`}>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐⭐ Улучшенный Google Meet</div>
          </div>

          {/* Вариант 6: Зеленая с пульсацией */}
          <div className={s.variantCard}>
            <h4>Вариант 6: Зеленая с пульсацией</h4>
            <p>Зеленая рамка + легкая пульсация</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v6}`}>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐ Заметный</div>
          </div>
        </div>

        <h3 className={s.sectionTitle}>Варианты с иконками</h3>

        <div className={s.variantGrid}>
          {/* Вариант 7: Иконка микрофона */}
          <div className={s.variantCard}>
            <h4>Вариант 7: Иконка микрофона</h4>
            <p>Белая рамка + пульсирующая иконка</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v7}`}>
                <div className={s.micIcon}>🎤</div>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐⭐ Очень понятный</div>
          </div>

          {/* Вариант 8: Звуковые волны */}
          <div className={s.variantCard}>
            <h4>Вариант 8: Звуковые волны</h4>
            <p>Рамка + анимированные волны</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v8}`}>
                <div className={s.soundWaves}>
                  <span className={s.wave}></span>
                  <span className={s.wave}></span>
                  <span className={s.wave}></span>
                </div>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐⭐ Динамичный</div>
          </div>

          {/* Вариант 9: Бейдж "LIVE" */}
          <div className={s.variantCard}>
            <h4>Вариант 9: Бейдж "LIVE"</h4>
            <p>Белая рамка + мигающий бейдж</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v9}`}>
                <div className={s.liveBadge}>
                  <span className={s.liveDot}></span>
                  LIVE
                </div>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐ Современный</div>
          </div>

          {/* Вариант 10: Эквалайзер сбоку */}
          <div className={s.variantCard}>
            <h4>Вариант 10: Эквалайзер</h4>
            <p>Рамка + танцующие полоски</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v10}`}>
                <div className={s.sideEqualizer}>
                  <div className={s.eqBar}></div>
                  <div className={s.eqBar}></div>
                  <div className={s.eqBar}></div>
                  <div className={s.eqBar}></div>
                </div>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐⭐ Показывает активность</div>
          </div>

          {/* Вариант 11: Пульсирующий круг */}
          <div className={s.variantCard}>
            <h4>Вариант 11: Пульсирующий круг</h4>
            <p>Рамка + круг-индикатор</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v11}`}>
                <div className={s.pulseCircle}></div>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐ Минималистичный</div>
          </div>

          {/* Вариант 12: Иконка + текст */}
          <div className={s.variantCard}>
            <h4>Вариант 12: Иконка + текст</h4>
            <p>Рамка + "Говорит" + микрофон</p>
            <div className={s.miniTileWrapper}>
              <div className={`${s.miniTile} ${s.v12}`}>
                <div className={s.speakingLabel}>
                  <span className={s.micEmoji}>🎙️</span>
                  Говорит
                </div>
                <img
                  src="https://www.figma.com/api/mcp/asset/e5dd042a-ec40-420c-b296-950a592a19b3"
                  alt="Speaker"
                />
              </div>
            </div>
            <div className={s.rating}>⭐⭐⭐⭐⭐ Максимально понятный</div>
          </div>
        </div>
      </div>

      <div className={s.finalRecommendation}>
        <h2>🏆 Финальная рекомендация</h2>

        <div className={s.recommendBox}>
          <h3>Топ-3 лучших варианта:</h3>

          <div className={s.topVariant}>
            <h4>🥇 Вариант 10 - Эквалайзер (улучшенный)</h4>
            <p><strong>Почему лучший:</strong></p>
            <ul>
              <li>✅ Плавная анимация полосок - не отвлекает</li>
              <li>✅ Наглядно показывает активность речи</li>
              <li>✅ Зеленая рамка + индикатор активности</li>
              <li>✅ Современный и понятный дизайн</li>
              <li>✅ Уникальный - отличается от конкурентов</li>
            </ul>
          </div>

          <div className={s.topVariant}>
            <h4>🥈 Вариант 5 - Белая рамка с тенью</h4>
            <p><strong>Универсальный выбор:</strong></p>
            <ul>
              <li>✅ Стиль Google Meet</li>
              <li>✅ Привычен большинству пользователей</li>
              <li>✅ Работает на любом фоне</li>
              <li>✅ Профессиональный вид</li>
            </ul>
          </div>

          <div className={s.topVariant}>
            <h4>🥉 Вариант 12 - Иконка + текст</h4>
            <p><strong>Максимально понятный:</strong></p>
            <ul>
              <li>✅ Текст "Говорит" + иконка микрофона</li>
              <li>✅ Не оставляет сомнений</li>
              <li>✅ Подходит для любой аудитории</li>
            </ul>
          </div>
        </div>
      </div>

      <div className={s.navigation}>
        <a href="#speakers">← Все варианты индикаторов</a>
        <a href="#vks">Вернуться к ВКС →</a>
      </div>
    </div>
  );
}
