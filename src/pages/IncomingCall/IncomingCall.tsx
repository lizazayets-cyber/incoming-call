import { useState } from 'react';
import s from './IncomingCall.module.scss';

const avatarSrc =
  'https://www.figma.com/api/mcp/asset/3abbbadf-b706-414a-b4aa-244166f6fffb';

type Theme = 'v1' | 'v2' | 'v3';

const themes: { key: Theme; label: string; color: string }[] = [
  { key: 'v1', label: 'Фрисби', color: '#40b259' },
  { key: 'v2', label: 'К-чат', color: '#E21418' },
  { key: 'v3', label: 'ТДМ', color: '#1482E2' },
];

function IconCallEnd() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M19.5 8.27a15.11 15.11 0 0 0-15 0L3.1 6.85a1.5 1.5 0 0 1 0-2.12l.71-.71a1.5 1.5 0 0 1 2.12 0L7.7 5.79a14.6 14.6 0 0 1 8.6 0l1.77-1.77a1.5 1.5 0 0 1 2.12 0l.71.71a1.5 1.5 0 0 1 0 2.12L19.5 8.27Z"
        fill="white"
        transform="translate(0,5)"
      />
    </svg>
  );
}

function IconCallAccept() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99Z"
        fill="white"
      />
    </svg>
  );
}

const glowClass: Record<Theme, string> = {
  v1: s.glow1,
  v2: s.glow2,
  v3: s.glow3,
};

const variantClass: Record<Theme, string> = {
  v1: s.v1,
  v2: s.v2,
  v3: s.v3,
};

export default function IncomingCall() {
  const [theme, setTheme] = useState<Theme>('v1');

  return (
    <div className={s.page}>
      <div className={s.window}>
        <div className={s.header}>
          <div className={s.dots}>
            <span className={`${s.dot} ${s.red}`} />
            <span className={`${s.dot} ${s.yellow}`} />
            <span className={`${s.dot} ${s.green}`} />
          </div>
          <div className={s.logoWrapper}>
            <span className={s.logo}>Frisbee Meet</span>
          </div>
        </div>

        <div className={`${s.bgLayer} ${variantClass[theme]}`}>
          <div className={s.bgBlob1} />
          <div className={s.bgBlob2} />
          <div className={s.bgBlob3} />
          <div className={s.bgBlob4} />
          <div className={s.bgBlob5} />
          <div className={s.bgBlob6} />
        </div>

        <div className={s.content}>
          <div className={s.profileSection}>
            <div className={`${s.avatarWrapper} ${glowClass[theme]}`}>
              <img className={s.avatar} src={avatarSrc} alt="Екатерина Петровская" />
            </div>
            <div className={s.profileInfo}>
              <div className={s.profileName}>Екатерина Петровская</div>
              <div className={s.callStatus}>Входящий звонок</div>
            </div>
          </div>
          <div className={s.callActions}>
            <button className={s.declineBtn}><IconCallEnd /></button>
            <button className={s.acceptBtn}><IconCallAccept /></button>
          </div>
        </div>
      </div>

      <div className={s.switcher}>
        {themes.map((t) => (
          <button
            key={t.key}
            className={`${s.switchBtn} ${theme === t.key ? s.switchBtnActive : ''}`}
            onClick={() => setTheme(t.key)}
          >
            <span className={s.switchDot} style={{ background: t.color }} />
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
