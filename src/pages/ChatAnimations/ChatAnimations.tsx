import { useState, useCallback } from 'react';
import s from './ChatAnimations.module.scss';

function IconChat() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M21 12a9 9 0 0 1-9 9h-1.5L6 22.5 7.5 19A9 9 0 1 1 21 12Z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 10.5h8M8 14h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const variants = [
  {
    id: 'pulse',
    title: '1. Pulse',
    desc: 'Мягкая пульсация — иконка плавно увеличивается и возвращается. Ненавязчиво привлекает внимание.',
    animClass: s.animPulse,
  },
  {
    id: 'bounce',
    title: '2. Bounce',
    desc: 'Подпрыгивание — иконка прыгает вверх с затуханием. Живая, игривая анимация.',
    animClass: s.animBounce,
  },
  {
    id: 'swing',
    title: '3. Swing',
    desc: 'Покачивание — иконка качается как колокольчик. Классический паттерн уведомлений.',
    animClass: s.animSwing,
  },
  {
    id: 'glow',
    title: '4. Glow',
    desc: 'Свечение — мягкий красный ореол расходится от кнопки. Спокойная, элегантная.',
    animClass: s.animGlow,
  },
  {
    id: 'shake',
    title: '5. Shake',
    desc: 'Встряска — быстрая вибрация с микро-поворотами. Ощущение вибро-уведомления.',
    animClass: s.animShake,
  },
  {
    id: 'ripple',
    title: '6. Ripple',
    desc: 'Волна — два кольца расходятся от иконки. Привлекает внимание, не двигая саму кнопку.',
    animClass: '',
  },
];

export default function ChatAnimations() {
  const [activeAnims, setActiveAnims] = useState<Record<string, number>>({});

  const trigger = useCallback((id: string) => {
    setActiveAnims((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setTimeout(() => {
      setActiveAnims((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 1500);
  }, []);

  return (
    <div className={s.page}>
      <div className={s.title}>Анимации чата — новое сообщение</div>
      <div className={s.subtitle}>Нажмите кнопку под каждым вариантом чтобы увидеть анимацию</div>

      <div className={s.grid}>
        {variants.map((v) => (
          <div key={v.id} className={s.card}>
            <div className={s.cardTitle}>{v.title}</div>

            <div className={s.demoArea}>
              {v.id === 'ripple' ? (
                <div className={s.rippleWrap}>
                  <span
                    className={`${s.rippleRing} ${activeAnims[v.id] ? s.rippleActive1 : ''}`}
                    key={`r1-${activeAnims[v.id] || 0}`}
                  />
                  <span
                    className={`${s.rippleRing} ${activeAnims[v.id] ? s.rippleActive2 : ''}`}
                    key={`r2-${activeAnims[v.id] || 0}`}
                  />
                  <button className={s.chatBtn}>
                    <IconChat />
                    {activeAnims[v.id] && <span className={s.badge}>1</span>}
                  </button>
                </div>
              ) : (
                <button
                  className={`${s.chatBtn} ${activeAnims[v.id] ? v.animClass : ''}`}
                  key={activeAnims[v.id] || 0}
                >
                  <IconChat />
                  {activeAnims[v.id] && <span className={s.badge}>1</span>}
                </button>
              )}
            </div>

            <div className={s.cardDesc}>{v.desc}</div>
            <button className={s.triggerBtn} onClick={() => trigger(v.id)}>
              Новое сообщение
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
