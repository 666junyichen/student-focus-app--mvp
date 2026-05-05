import { Icon } from '../components/Icons';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';

const WEEK = [
  { d: 'M', mins: 70 }, { d: 'T', mins: 95 }, { d: 'W', mins: 40 },
  { d: 'T', mins: 110 }, { d: 'F', mins: 60 }, { d: 'S', mins: 25 }, { d: 'S', mins: 0 },
];

export function ScreenStats({ goto, tweaks }) {
  const max = Math.max(...WEEK.map(d => d.mins));

  return (
    <div className="phone">
      <StatusBar/>
      <div className="phone-scroll">
        <div style={{ padding: '8px 24px 12px' }}>
          <div className="meta">This week</div>
          <div className="serif" style={{ fontSize: 28, lineHeight: 1.1, marginTop: 2 }}>You're tending well.</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, padding: '0 16px 16px' }}>
          {[
            { num: '12', sub: 'day streak', icon: <Icon.Flame s={14} c="var(--clay)" filled/> },
            { num: '6h 40m', sub: 'focused', icon: <Icon.Clock s={14} c="var(--sky)"/> },
            { num: '24', sub: 'tasks done', icon: <Icon.Check s={14} c="var(--sage)"/> },
          ].map(s => (
            <div key={s.sub} className="card" style={{ padding: '14px 12px', borderRadius: 16, textAlign: 'left' }}>
              <div style={{ marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--ink)' }} className="num">{s.num}</div>
              <div className="meta">{s.sub}</div>
            </div>
          ))}
        </div>

        <div className="card" style={{ margin: '0 16px 12px', padding: '16px 18px', borderRadius: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div className="h3">Focused minutes</div>
            <div className="meta">avg 57m</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120, marginTop: 16, paddingBottom: 18, borderBottom: '0.5px solid var(--line)' }}>
            {WEEK.map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                <div style={{ width: '100%', height: `${(d.mins / max) * 100}%`, background: i === 1 ? 'var(--sage)' : 'var(--sage-soft)', borderRadius: 4, position: 'relative' }}>
                  {d.mins > 0 && <div style={{ position: 'absolute', top: -16, left: 0, right: 0, textAlign: 'center', fontSize: 10, color: 'var(--ink-3)', fontWeight: 600 }} className="num">{d.mins}</div>}
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 500 }}>{d.d}</div>
              </div>
            ))}
          </div>
          <div className="meta" style={{ marginTop: 10 }}>Tuesdays are your best — try scheduling tougher tasks on this day.</div>
        </div>

        <div className="card" style={{ margin: '0 16px 12px', padding: '16px 18px', borderRadius: 18 }}>
          <div className="h3" style={{ marginBottom: 12 }}>By course</div>
          {[
            { c: 'CS 161', color: 'sage', mins: 145, pct: 0.42 },
            { c: 'PSYC 240', color: 'sky', mins: 110, pct: 0.32 },
            { c: 'WRIT 121', color: 'clay', mins: 60, pct: 0.18 },
            { c: 'Other', color: 'amber', mins: 25, pct: 0.08 },
          ].map(r => (
            <div key={r.c} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0' }}>
              <span className={`pill ${r.color}`} style={{ minWidth: 86, justifyContent: 'flex-start' }}><span className="dot"/>{r.c}</span>
              <div style={{ flex: 1, height: 6, background: 'var(--line-2)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: `${r.pct * 100}%`, height: '100%', background: `var(--${r.color})`, borderRadius: 3 }}/>
              </div>
              <span className="meta num" style={{ minWidth: 38, textAlign: 'right' }}>{r.mins}m</span>
            </div>
          ))}
        </div>

        <div className="card" style={{ margin: '0 16px 24px', padding: '16px 18px', borderRadius: 18, background: 'var(--sage-tint)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon.Sparkle s={18} c="var(--sage)" filled/>
            <div className="cap" style={{ color: 'var(--sage)' }}>Sprout noticed</div>
          </div>
          <div style={{ fontSize: 15, color: 'var(--ink)', marginTop: 8, lineHeight: 1.4 }}>
            You finish <b>2.3× more</b> tasks when they're scheduled before 11 AM. I'll prefer morning slots from now on, OK?
          </div>
        </div>
      </div>
      <TabBar active="stats" onSelect={goto}/>
    </div>
  );
}
