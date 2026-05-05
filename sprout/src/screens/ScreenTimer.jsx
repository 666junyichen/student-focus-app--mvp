import { useState, useEffect } from 'react';
import { Character } from '../components/Character';
import { Icon } from '../components/Icons';
import { StatusBar } from '../components/StatusBar';

const CHEERS = [
  'You showed up. That counts.',
  "I'm proud of you already.",
  'Soft focus, big yields.',
  'One sentence at a time.',
];

export function ScreenTimer({ goto, state, tweaks }) {
  const TOTAL = 25 * 60;
  const [elapsed, setElapsed] = useState(180);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const i = setInterval(() => setElapsed(e => Math.min(e + 1, TOTAL)), 1000);
    return () => clearInterval(i);
  }, [running]);

  const remaining = TOTAL - elapsed;
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
  const ss = String(remaining % 60).padStart(2, '0');
  const pct = elapsed / TOTAL;

  const cheer = CHEERS[Math.floor(elapsed / 60) % CHEERS.length];
  const layout = tweaks.timerLayout || 'radial';

  if (layout === 'minimal') {
    return (
      <div className="phone" style={{ background: 'var(--bg)' }}>
        <StatusBar/>
        <div className="phone-scroll" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 28px 32px' }}>
          <button onClick={() => goto('home')} className="pill" style={{ border: 'none', alignSelf: 'flex-start' }}>
            <Icon.X s={12}/> End
          </button>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, width: '100%' }}>
            <div className="pill sky"><span className="dot"/>PSYC 240 · Read Ch. 7</div>
            <div style={{ fontSize: 96, fontWeight: 200, letterSpacing: -3, lineHeight: 1, color: 'var(--ink)' }} className="num">
              {mm}:{ss}
            </div>
            <div style={{ width: '100%', height: 3, background: 'var(--line-2)', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ width: `${pct * 100}%`, height: '100%', background: 'var(--sage)', transition: 'width 1s linear' }}/>
            </div>
            <div style={{ height: 80, display: 'flex', alignItems: 'center' }}>
              <Character style={tweaks.charStyle} size={80} stage={2}/>
            </div>
            <div className="serif" style={{ fontSize: 18, color: 'var(--ink-2)', textAlign: 'center', maxWidth: 240, fontStyle: 'italic' }}>"{cheer}"</div>
          </div>
          <div style={{ display: 'flex', gap: 12, width: '100%', marginTop: 24 }}>
            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setRunning(r => !r)}>
              {running ? <><Icon.Pause s={14}/> Pause</> : <><Icon.Play s={14}/> Resume</>}
            </button>
            <button className="btn btn-sage" style={{ flex: 1 }} onClick={() => goto('reward')}>
              <Icon.Check s={14} c="#fff"/> Done
            </button>
          </div>
        </div>
      </div>
    );
  }

  const R = 120;
  const C = 2 * Math.PI * R;
  return (
    <div className="phone" style={{ background: 'radial-gradient(circle at 50% 30%, var(--sage-tint), var(--bg) 70%)' }}>
      <StatusBar transparent/>
      <div className="phone-scroll" style={{ padding: '8px 24px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={() => goto('home')} className="pill" style={{ border: 'none' }}>
            <Icon.X s={12}/> End
          </button>
          <span className="pill sky"><span className="dot"/>PSYC 240</span>
        </div>

        <div style={{ position: 'relative', width: 280, height: 280, marginTop: 24 }}>
          <svg width="280" height="280" viewBox="0 0 280 280">
            <circle cx="140" cy="140" r={R} fill="none" stroke="var(--line-2)" strokeWidth="6"/>
            <circle cx="140" cy="140" r={R} fill="none" stroke="var(--sage)" strokeWidth="6"
              strokeDasharray={C} strokeDashoffset={C * (1 - pct)}
              strokeLinecap="round" transform="rotate(-90 140 140)"
              style={{ transition: 'stroke-dashoffset 1s linear' }}/>
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <div className="cap">Reading</div>
            <div style={{ fontSize: 64, fontWeight: 300, letterSpacing: -2, lineHeight: 1, color: 'var(--ink)' }} className="num">{mm}:{ss}</div>
            <div className="meta">of 25:00</div>
          </div>
        </div>

        <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 18px', background: 'var(--surface)', borderRadius: 24, boxShadow: 'var(--shadow-sm)', maxWidth: '100%' }}>
          <div className="breathe">
            <Character style={tweaks.charStyle} size={56} stage={2}/>
          </div>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--sage)', letterSpacing: 0.4, textTransform: 'uppercase' }}>{state?.sproutName || 'Mossie'} says</div>
            <div className="serif" style={{ fontSize: 16, color: 'var(--ink)', fontStyle: 'italic', marginTop: 2 }}>"{cheer}"</div>
          </div>
        </div>

        <div style={{ flex: 1 }}/>

        <div style={{ display: 'flex', gap: 12, width: '100%', marginTop: 24 }}>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setRunning(r => !r)}>
            {running ? <><Icon.Pause s={14}/> Pause</> : <><Icon.Play s={14}/> Resume</>}
          </button>
          <button className="btn btn-sage" style={{ flex: 1 }} onClick={() => goto('reward')}>
            <Icon.Check s={14} c="#fff"/> Done
          </button>
        </div>
      </div>
    </div>
  );
}
