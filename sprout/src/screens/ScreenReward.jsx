import { useState, useEffect } from 'react';
import { Character } from '../components/Character';
import { Icon } from '../components/Icons';
import { StatusBar } from '../components/StatusBar';

export function ScreenReward({ goto, state, tweaks }) {
  const [phase, setPhase] = useState('celebrate');
  const [choice, setChoice] = useState(null);

  useEffect(() => {
    if (phase === 'celebrate') {
      const t = setTimeout(() => setPhase('choose'), 1800);
      return () => clearTimeout(t);
    }
  }, [phase]);

  const onChoose = (id) => {
    setChoice(id);
    setPhase('feeding');
    setTimeout(() => goto('character'), 2000);
  };

  return (
    <div className="phone" style={{ background: 'linear-gradient(180deg, var(--sage-tint) 0%, var(--bg) 60%)' }}>
      <StatusBar transparent/>
      <div className="phone-scroll" style={{ padding: '12px 24px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {phase === 'celebrate' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, paddingTop: 40, textAlign: 'center', width: '100%' }}>
            <div className="cap" style={{ color: 'var(--sage)' }}>+3 tokens earned</div>
            <div className="serif" style={{ fontSize: 32, lineHeight: 1.1 }}>Beautifully done.</div>
            <div className="body" style={{ maxWidth: 260 }}>You spent 25 quiet minutes on Ch. 7. {state?.sproutName || 'Mossie'} grew a little.</div>
            <div className="pop" style={{ position: 'relative', marginTop: 20 }}>
              <div className="glow" style={{ position: 'absolute', inset: -20, borderRadius: '50%' }}/>
              <Character style={tweaks.charStyle} size={200} stage={2}/>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
              {[1,2,3].map(i => <div key={i} className="pop" style={{ animationDelay: `${0.3 + i*0.1}s` }}><Icon.Drop s={28} c="var(--sage)" filled/></div>)}
            </div>
          </div>
        )}

        {phase === 'choose' && (
          <div className="fade-in" style={{ width: '100%' }}>
            <div className="serif" style={{ fontSize: 24, lineHeight: 1.15, textAlign: 'center', marginTop: 12 }}>How shall we spend the tokens?</div>
            <div className="meta" style={{ textAlign: 'center', marginTop: 6 }}>You have <b style={{ color: 'var(--sage)' }}>17</b> · 3 just earned</div>

            <div style={{ display: 'flex', justifyContent: 'center', margin: '20px 0' }}>
              <Character style={tweaks.charStyle} size={120} stage={2}/>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { id: 'feed', icon: '🍃', label: 'Feed a leaf', cost: 3, sub: '+10% growth' },
                { id: 'water', icon: '💧', label: 'Water', cost: 2, sub: 'Daily refresh' },
                { id: 'scarf', icon: '🧣', label: 'Knit a scarf', cost: 8, sub: 'New outfit' },
                { id: 'pot', icon: '🪴', label: 'New pot', cost: 12, sub: 'Decor' },
              ].map(o => (
                <button key={o.id} onClick={() => onChoose(o.id)} className="card" style={{ padding: 16, borderRadius: 18, textAlign: 'left', border: 'none', display: 'flex', flexDirection: 'column', gap: 6, cursor: 'pointer' }}>
                  <div style={{ fontSize: 28 }}>{o.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{o.label}</div>
                  <div className="meta">{o.sub}</div>
                  <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 4, color: 'var(--sage)', fontSize: 12, fontWeight: 600 }}>
                    <Icon.Drop s={11} c="var(--sage)" filled/> {o.cost}
                  </div>
                </button>
              ))}
            </div>

            <button className="btn btn-ghost btn-block" style={{ marginTop: 16 }} onClick={() => goto('home')}>Save for later</button>
          </div>
        )}

        {phase === 'feeding' && (
          <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, paddingTop: 40, textAlign: 'center' }}>
            <div className="serif" style={{ fontSize: 22 }}>{state?.sproutName || 'Mossie'} is delighted.</div>
            <div className="float" style={{ marginTop: 16 }}>
              <Character style={tweaks.charStyle} size={200} stage={3} outfit={choice === 'scarf' ? 'scarf' : 'default'}/>
            </div>
            <div className="meta">Heading home...</div>
          </div>
        )}
      </div>
    </div>
  );
}
