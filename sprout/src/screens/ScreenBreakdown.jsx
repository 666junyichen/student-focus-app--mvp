import { useState, useEffect } from 'react';
import { Icon, Logo } from '../components/Icons';
import { StatusBar } from '../components/StatusBar';

const BREAKDOWN_PARENT = {
  title: 'PSYC 240 Midterm Study Guide',
  source: 'Email · Prof. Vance',
  due: 'Friday, May 8',
  estimate: '~95 min total',
};

const BREAKDOWN_STEPS = [
  { mins: 25, title: 'Skim guide & mark unfamiliar terms', when: 'Today, 4:30 PM', tokens: 3 },
  { mins: 20, title: 'Re-read Ch. 7 examples', when: 'Tomorrow, 10:00 AM', tokens: 3 },
  { mins: 30, title: 'Build flashcards for terms', when: 'Wed, 7:00 PM', tokens: 4 },
  { mins: 20, title: 'Practice short-answer questions', when: 'Thu, 4:00 PM', tokens: 3 },
];

export function ScreenBreakdown({ goto, tweaks }) {
  const [thinking, setThinking] = useState(true);
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setThinking(false), 1100);
    return () => clearTimeout(t1);
  }, []);

  useEffect(() => {
    if (thinking) return;
    if (revealed >= BREAKDOWN_STEPS.length) return;
    const t = setTimeout(() => setRevealed(r => r + 1), 220);
    return () => clearTimeout(t);
  }, [thinking, revealed]);

  return (
    <div className="phone">
      <StatusBar/>
      <div className="phone-scroll" style={{ padding: '8px 0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px 12px' }}>
          <button onClick={() => goto('home')} className="pill" style={{ border: 'none', cursor: 'pointer' }}>
            <Icon.Chevron dir="left" s={12}/> Today
          </button>
          <div className="pill sky"><Logo name="mail" size={11}/> Inbox</div>
        </div>

        <div style={{ padding: '0 24px 18px' }}>
          <div className="meta">{BREAKDOWN_PARENT.source}</div>
          <div className="serif" style={{ fontSize: 26, lineHeight: 1.15, marginTop: 4, color: 'var(--ink)' }}>
            {BREAKDOWN_PARENT.title}
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
            <span className="pill clay"><span className="dot"/>Due {BREAKDOWN_PARENT.due}</span>
            <span className="pill"><Icon.Clock s={11}/> {BREAKDOWN_PARENT.estimate}</span>
          </div>
        </div>

        <div style={{ padding: '0 24px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: 'var(--sage-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon.Sparkle s={14} c="var(--sage)" filled/>
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', flex: 1 }}>
            {thinking ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>Sprout is breaking this down<span className="dots"/></span> : <>I split this into <b>4 sessions</b>, each ≤ 30 min, fit into your free time.</>}
          </div>
        </div>

        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {BREAKDOWN_STEPS.map((s, i) => {
            if (i >= revealed) return null;
            return (
              <div key={i} className="card pop" style={{ padding: '14px 16px', borderRadius: 18, display: 'flex', gap: 14, alignItems: 'flex-start', animationDelay: `${i * 0.05}s` }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--sky-soft)', color: 'var(--sky)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, flexShrink: 0 }} className="num">{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink)' }}>{s.title}</div>
                  <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
                    <span className="meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon.Clock s={11}/> {s.mins} min</span>
                    <span className="meta">{s.when}</span>
                    <span className="meta" style={{ marginLeft: 'auto', color: 'var(--sage)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>+{s.tokens}<Icon.Drop s={11} c="var(--sage)" filled/></span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {revealed >= BREAKDOWN_STEPS.length && (
          <div className="fade-in" style={{ padding: '24px 24px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button className="btn btn-primary btn-block" onClick={() => goto('home')}>Add to schedule</button>
            <button className="btn btn-ghost btn-block">Adjust pacing</button>
          </div>
        )}
      </div>
    </div>
  );
}
