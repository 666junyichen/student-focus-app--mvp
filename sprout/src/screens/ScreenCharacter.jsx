import { useState, useEffect } from 'react';
import { Character } from '../components/Character';
import { Icon } from '../components/Icons';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';

export function ScreenCharacter({ goto, state, setState, tweaks }) {
  const [outfit, setOutfit] = useState(state.outfit || 'default');

  useEffect(() => {
    setState(s => ({ ...s, outfit }));
  }, [outfit]);

  const items = [
    { id: 'default', label: 'Default', cost: 0, owned: true },
    { id: 'scarf', label: 'Linen Scarf', cost: 8, owned: true, hint: 'unlocked at 10-day streak' },
    { id: 'glasses', label: 'Reading Glasses', cost: 12, owned: true, hint: 'finished 50 reading tasks' },
    { id: 'crown', label: 'Wildflower Crown', cost: 24, owned: false, hint: '12 tokens to unlock' },
  ];

  return (
    <div className="phone">
      <StatusBar/>
      <div className="phone-scroll">
        <div style={{ background: 'var(--sage-tint)', padding: '8px 24px 32px', borderBottomLeftRadius: 28, borderBottomRightRadius: 28, position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div className="cap" style={{ color: 'var(--sage)' }}>Lvl 4 · Sapling</div>
            <div className="pill sage"><Icon.Drop s={11} c="var(--sage)" filled/> 17</div>
          </div>
          <div className="serif" style={{ fontSize: 30, marginTop: 4 }}>{state.sproutName || 'Mossie'}</div>
          <div className="meta" style={{ marginTop: 4 }}>3 of 5 tasks today · streak day 12</div>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12 }}>
            <div className="float">
              <Character style={tweaks.charStyle} size={200} stage={3} outfit={outfit}/>
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--sage)', fontWeight: 600 }}>
              <span>Sapling</span>
              <span>Bloom · 7 to go</span>
            </div>
            <div style={{ height: 8, borderRadius: 4, background: 'rgba(107,128,104,0.15)', marginTop: 4, overflow: 'hidden' }}>
              <div style={{ width: '63%', height: '100%', background: 'var(--sage)', borderRadius: 4 }}/>
            </div>
          </div>
        </div>

        <div style={{ padding: '20px 24px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div className="h3">Wardrobe</div>
          <button className="meta" style={{ background: 'none', border: 'none', color: 'var(--sage)', fontWeight: 600, cursor: 'pointer' }}>Shop</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '0 16px 16px' }}>
          {items.map(it => {
            const sel = outfit === it.id;
            return (
              <button key={it.id} onClick={() => it.owned && setOutfit(it.id)} disabled={!it.owned}
                className="card" style={{ padding: '12px', borderRadius: 18, textAlign: 'left', border: sel ? '2px solid var(--sage)' : '2px solid transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: it.owned ? 1 : 0.55, cursor: it.owned ? 'pointer' : 'default' }}>
                <div style={{ width: 80, height: 80, background: 'var(--bg-2)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Character style={tweaks.charStyle} size={70} stage={2} outfit={it.id}/>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginTop: 4 }}>{it.label}</div>
                <div className="meta" style={{ textAlign: 'center', fontSize: 10 }}>{it.owned ? (sel ? 'Wearing' : 'Tap to wear') : it.hint}</div>
              </button>
            );
          })}
        </div>

        <div style={{ margin: '0 16px 24px', padding: '14px 16px', borderRadius: 18, background: 'var(--bg-2)' }}>
          <div className="cap">{state.sproutName || 'Mossie'}'s personality</div>
          <div className="body" style={{ marginTop: 6 }}>
            Studious & gentle. Develops new traits as you finish tasks across courses. So far: <b>well-read</b>, <b>steady</b>, <b>early-riser</b>.
          </div>
        </div>
      </div>
      <TabBar active="character" onSelect={goto}/>
    </div>
  );
}
