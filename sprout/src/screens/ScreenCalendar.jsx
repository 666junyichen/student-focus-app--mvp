import { useState } from 'react';
import { Icon, Logo } from '../components/Icons';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';

const HOURS = Array.from({ length: 14 }, (_, i) => i + 8);

const CAL_EVENTS = [
  { start: 9, end: 10.25, title: 'CS 161 Lecture', sub: 'Thurman 240', kind: 'class', color: 'sage' },
  { start: 11, end: 12, title: 'Coffee w/ Maya', sub: 'Daily Grind', kind: 'personal', color: 'clay' },
  { start: 13, end: 14, title: 'PSYC 240 Section', sub: 'Online', kind: 'class', color: 'sky' },
  { start: 16, end: 17, title: 'Library shift', sub: 'Work', kind: 'work', color: 'amber' },
  { start: 19, end: 20, title: 'Climbing', sub: 'The Spot', kind: 'personal', color: 'clay' },
];

const SUGGESTIONS = [
  { start: 10.5, end: 10.92, taskId: 't1', title: 'Read Ch. 7 §7.1–7.3', mins: 25, course: 'PSYC 240', color: 'sky' },
  { start: 14.25, end: 14.5, taskId: 't2', title: 'Set up dev env', mins: 15, course: 'CS 161', color: 'sage' },
  { start: 14.75, end: 15.25, taskId: 't3', title: 'Sketch pseudocode', mins: 30, course: 'CS 161', color: 'sage' },
  { start: 17.25, end: 17.58, taskId: 't4', title: 'Outline thesis', mins: 20, course: 'WRIT 121', color: 'clay' },
  { start: 21, end: 21.17, taskId: 't5', title: 'Flashcards', mins: 10, course: 'PSYC 240', color: 'sky' },
];

export function ScreenCalendar({ goto, tweaks }) {
  const [showSuggested, setShowSuggested] = useState(true);
  const HOUR_PX = 56;
  const startHour = 8;
  const yFor = h => (h - startHour) * HOUR_PX;
  const nowHour = 10.5;

  return (
    <div className="phone">
      <StatusBar/>
      <div className="phone-scroll">
        <div style={{ padding: '8px 24px 16px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div className="meta">Today</div>
            <div className="serif" style={{ fontSize: 28, lineHeight: 1.1, marginTop: 2 }}>May 5</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            <button className="pill sage" onClick={() => setShowSuggested(s => !s)} style={{ border: 'none', cursor: 'pointer', padding: '6px 12px', fontSize: 12 }}>
              <Icon.Sparkle s={11} c="var(--sage)"/> {showSuggested ? 'Hide' : 'Show'} suggestions
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, padding: '0 20px 18px', overflowX: 'auto' }}>
          {['M 4','T 5','W 6','T 7','F 8','S 9','S 10'].map((d, i) => {
            const isToday = i === 1;
            return (
              <div key={d} style={{ flexShrink: 0, width: 42, padding: '8px 0', borderRadius: 14, textAlign: 'center', background: isToday ? 'var(--ink)' : 'transparent', color: isToday ? 'var(--bg)' : 'var(--ink-3)' }}>
                <div style={{ fontSize: 10, opacity: 0.7 }}>{d.split(' ')[0]}</div>
                <div style={{ fontSize: 16, fontWeight: 600, marginTop: 2 }}>{d.split(' ')[1]}</div>
              </div>
            );
          })}
        </div>

        <div style={{ position: 'relative', padding: '0 16px 24px' }}>
          <div style={{ position: 'relative', height: HOURS.length * HOUR_PX }}>
            {HOURS.map((h, i) => (
              <div key={h} style={{ position: 'absolute', top: i * HOUR_PX, left: 0, right: 0, height: HOUR_PX, display: 'flex' }}>
                <div style={{ width: 44, fontSize: 11, color: 'var(--ink-4)', paddingTop: 0 }} className="num">
                  {h > 12 ? h - 12 : h} {h >= 12 ? 'PM' : 'AM'}
                </div>
                <div style={{ flex: 1, borderTop: '0.5px solid var(--line-2)' }}/>
              </div>
            ))}

            <div style={{ position: 'absolute', top: yFor(nowHour), left: 36, right: 0, display: 'flex', alignItems: 'center', gap: 6, zIndex: 3 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--clay)' }} className="num">10:30</div>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--clay)' }}/>
              <div style={{ flex: 1, height: 1.5, background: 'var(--clay)' }}/>
            </div>

            {CAL_EVENTS.map((e, i) => {
              const top = yFor(e.start);
              const h = (e.end - e.start) * HOUR_PX;
              return (
                <div key={i} style={{ position: 'absolute', top, left: 50, right: '52%', height: h - 4, padding: '8px 10px', borderRadius: 10, background: `var(--${e.color}-soft)`, borderLeft: `3px solid var(--${e.color})`, overflow: 'hidden' }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)' }}>{e.title}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 1 }}>{e.sub}</div>
                  <div style={{ position: 'absolute', top: 6, right: 8, fontSize: 8, opacity: 0.6 }}>
                    <Logo name="gcal" size={10}/>
                  </div>
                </div>
              );
            })}

            {showSuggested && SUGGESTIONS.map((s, i) => {
              const top = yFor(s.start);
              const h = (s.end - s.start) * HOUR_PX;
              const minH = Math.max(h - 4, 28);
              return (
                <div key={i} className="fade-in" style={{ position: 'absolute', top, left: '50%', right: 4, height: minH, padding: '6px 10px', borderRadius: 10, background: 'var(--surface)', border: `1.5px dashed var(--${s.color})`, color: 'var(--ink)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 2 }}>
                    <Icon.Sparkle s={10} c={`var(--${s.color})`}/>
                    <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 0.4, textTransform: 'uppercase', color: `var(--${s.color})` }}>{s.course}</div>
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.2, color: 'var(--ink)' }}>{s.title}</div>
                  <div className="num" style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 2 }}>{s.mins} min</div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 16, paddingTop: 16, borderTop: '0.5px solid var(--line)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--ink-3)' }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: 'var(--sky-soft)', borderLeft: '2px solid var(--sky)' }}/> From Calendar
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--ink-3)' }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, border: '1.5px dashed var(--sage)', background: 'var(--surface)' }}/> Suggested by Sprout
            </div>
          </div>
        </div>
      </div>
      <TabBar active="calendar" onSelect={goto}/>
    </div>
  );
}
