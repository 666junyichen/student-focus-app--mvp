import { useState } from 'react';
import { Character } from '../components/Character';
import { Icon, Logo } from '../components/Icons';
import { StatusBar } from '../components/StatusBar';

export function ScreenOnboarding({ goto, state, setState, tweaks }) {
  const [step, setStep] = useState(0);
  const [connected, setConnected] = useState({ canvas: false, gcal: false });
  const [name, setName] = useState('Mossie');

  const next = () => {
    if (step < 2) setStep(step + 1);
    else { setState({ ...state, sproutName: name }); goto('home'); }
  };

  return (
    <div className="phone">
      <StatusBar/>
      <div className="phone-scroll" style={{ padding: '20px 28px 40px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 28 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{ width: i === step ? 22 : 6, height: 6, borderRadius: 3, background: i <= step ? 'var(--ink)' : 'var(--line)', transition: 'all 0.3s' }}/>
          ))}
        </div>

        {step === 0 && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, textAlign: 'center', flex: 1, justifyContent: 'center' }}>
            <div className="float">
              <Character style={tweaks.charStyle} size={180} stage={1}/>
            </div>
            <div className="serif" style={{ fontSize: 36, lineHeight: 1.05, marginTop: 12 }}>
              Hello.<br/>I'm your sprout.
            </div>
            <div className="body" style={{ maxWidth: 280 }}>
              I'll help you turn coursework into small, doable moments. Finish them, and I'll grow.
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="fade-in" style={{ flex: 1 }}>
            <div className="serif" style={{ fontSize: 28, lineHeight: 1.15 }}>Where should I look<br/>for your work?</div>
            <div className="body" style={{ marginTop: 8, marginBottom: 28 }}>I'll quietly read assignments, due dates, and your calendar. Nothing leaves your phone.</div>
            {[
              { id: 'canvas', logo: 'canvas', label: 'Canvas', sub: 'Assignments, quizzes, lectures' },
              { id: 'gcal', logo: 'gcal', label: 'Google Calendar', sub: 'Classes, work, plans' },
              { id: 'edstem', logo: 'edstem', label: 'Ed Stem', sub: 'Coming soon', disabled: true },
              { id: 'mail', logo: 'mail', label: 'Email', sub: 'Coming soon', disabled: true },
            ].map(s => {
              const on = connected[s.id];
              return (
                <button key={s.id} disabled={s.disabled}
                  onClick={() => !s.disabled && setConnected(c => ({ ...c, [s.id]: !c[s.id] }))}
                  style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', marginBottom: 10, borderRadius: 18, background: 'var(--surface)', border: 'none', boxShadow: 'var(--shadow-sm)', opacity: s.disabled ? 0.4 : 1 }}>
                  <Logo name={s.logo} size={32}/>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)' }}>{s.label}</div>
                    <div className="meta">{s.sub}</div>
                  </div>
                  <div style={{ width: 24, height: 24, borderRadius: '50%', border: on ? 'none' : '1.5px solid var(--line)', background: on ? 'var(--sage)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {on && <Icon.Check s={14} c="#fff"/>}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {step === 2 && (
          <div className="fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
            <div className="breathe">
              <Character style={tweaks.charStyle} size={160} stage={1}/>
            </div>
            <div className="serif" style={{ fontSize: 28, marginTop: 8 }}>What should I be called?</div>
            <input value={name} onChange={e => setName(e.target.value)}
              style={{ width: '100%', padding: '16px 20px', fontSize: 18, fontFamily: 'inherit', borderRadius: 16, border: '1.5px solid var(--line)', background: 'var(--surface)', color: 'var(--ink)', textAlign: 'center', fontWeight: 500, marginTop: 8 }}/>
            <div className="meta">You can change this anytime.</div>
          </div>
        )}

        <div style={{ marginTop: 24 }}>
          <button className="btn btn-primary btn-block" onClick={next}>
            {step === 0 ? "Let's begin" : step === 1 ? `Continue${Object.values(connected).filter(Boolean).length ? ` · ${Object.values(connected).filter(Boolean).length} connected` : ''}` : `Meet ${name}`}
          </button>
          {step > 0 && (
            <button className="btn btn-ghost btn-block" onClick={() => setStep(step - 1)}>Back</button>
          )}
        </div>
      </div>
    </div>
  );
}
