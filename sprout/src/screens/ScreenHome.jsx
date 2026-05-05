import { useState } from 'react';
import { Character } from '../components/Character';
import { Icon } from '../components/Icons';
import { StatusBar } from '../components/StatusBar';
import { TabBar } from '../components/TabBar';

const TODAY_TASKS = [
  { id: 't1', course: 'PSYC 240', courseColor: 'sky', title: 'Read Ch. 7 §7.1–7.3', mins: 25, time: '10:30', source: 'Canvas', priority: 'now', tokens: 3 },
  { id: 't2', course: 'CS 161', courseColor: 'sage', title: 'Set up dev env for HW3', mins: 15, time: '14:15', source: 'Canvas', tokens: 2 },
  { id: 't3', course: 'CS 161', courseColor: 'sage', title: 'Sketch graph traversal pseudocode', mins: 30, time: '14:45', source: 'Canvas', tokens: 4 },
  { id: 't4', course: 'WRIT 121', courseColor: 'clay', title: 'Outline thesis paragraph', mins: 20, time: '17:00', source: 'Email', tokens: 3 },
  { id: 't5', course: 'PSYC 240', courseColor: 'sky', title: 'Flashcards: ch. 7 terms', mins: 10, time: '21:00', source: 'Canvas', tokens: 2 },
];

export function ScreenHome({ goto, state, setState, tweaks }) {
  const [done, setDone] = useState(state.completed || []);
  const total = TODAY_TASKS.length;
  const completed = done.length;
  const totalMins = TODAY_TASKS.reduce((s, t) => s + t.mins, 0);
  const doneMins = TODAY_TASKS.filter(t => done.includes(t.id)).reduce((s, t) => s + t.mins, 0);

  return (
    <div className="phone">
      <StatusBar/>
      <div className="phone-scroll">
        <div style={{ padding: '8px 24px 0' }}>
          <div className="meta">Tuesday, May 5</div>
          <div className="serif" style={{ fontSize: 30, lineHeight: 1.1, marginTop: 4, color: 'var(--ink)' }}>
            Good morning, Alex.
          </div>
          <div className="body" style={{ marginTop: 6 }}>
            5 small things today. {totalMins} minutes of focus.
          </div>
        </div>

        <button onClick={() => goto('character')} style={{ display: 'flex', margin: '20px 16px 0', padding: '14px 16px', alignItems: 'center', gap: 14, background: 'var(--sage-tint)', borderRadius: 22, border: 'none', width: 'calc(100% - 32px)' }}>
          <div style={{ width: 56, height: 56, flexShrink: 0 }}>
            <Character style={tweaks.charStyle} size={56} stage={Math.min(3, Math.floor(completed / 2) + 1)}/>
          </div>
          <div style={{ textAlign: 'left', flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{state.sproutName || 'Mossie'} is hungry</div>
            <div className="meta" style={{ marginTop: 2 }}>3 tasks until next outfit · 14 tokens</div>
          </div>
          <Icon.Chevron c="var(--sage)"/>
        </button>

        <div style={{ margin: '20px 24px 4px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <div className="cap">Today</div>
          <div className="meta num">{completed}/{total} · {doneMins}m of {totalMins}m</div>
        </div>
        <div style={{ margin: '0 24px 16px', height: 6, borderRadius: 3, background: 'var(--line-2)', overflow: 'hidden' }}>
          <div style={{ width: `${(completed/total)*100}%`, height: '100%', background: 'var(--sage)', borderRadius: 3, transition: 'width 0.4s' }}/>
        </div>

        <div style={{ padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {TODAY_TASKS.map((t) => {
            const isDone = done.includes(t.id);
            const isNext = !isDone && t.priority === 'now';
            return (
              <div key={t.id} className="card" style={{ padding: '14px 16px', display: 'flex', alignItems: 'flex-start', gap: 12, borderRadius: 18, opacity: isDone ? 0.5 : 1, position: 'relative', overflow: 'hidden' }}>
                {isNext && <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: 'var(--sage)' }}/>}
                <button onClick={() => setDone(d => d.includes(t.id) ? d.filter(x => x !== t.id) : [...d, t.id])}
                  style={{ width: 24, height: 24, borderRadius: '50%', border: isDone ? 'none' : '1.5px solid var(--line)', background: isDone ? 'var(--sage)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2, padding: 0 }}>
                  {isDone && <Icon.Check s={14} c="#fff"/>}
                </button>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span className={`pill ${t.courseColor}`}><span className="dot"/>{t.course}</span>
                    <span className="meta num">{t.time}</span>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink)', textDecoration: isDone ? 'line-through' : 'none' }}>{t.title}</div>
                  <div style={{ display: 'flex', gap: 12, marginTop: 8, alignItems: 'center' }}>
                    <span className="meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon.Clock s={12}/> {t.mins} min</span>
                    <span className="meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>via {t.source}</span>
                    <span className="meta" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginLeft: 'auto', color: 'var(--sage)' }}>+{t.tokens}<Icon.Drop s={12} c="var(--sage)" filled/></span>
                  </div>
                  {isNext && (
                    <button onClick={() => goto('timer')} className="btn btn-sage" style={{ marginTop: 12, fontSize: 13, padding: '10px 16px' }}>
                      <Icon.Play s={14} c="#fff"/> Start now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ margin: '0 16px 24px', padding: '16px 18px', borderRadius: 20, border: '1px dashed var(--line)', background: 'transparent' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Icon.Sparkle s={14} c="var(--clay)"/>
            <div className="cap" style={{ color: 'var(--clay)' }}>From your inbox</div>
          </div>
          <div style={{ fontSize: 14, color: 'var(--ink-2)' }}>
            Prof. Vance posted a study guide for Friday's PSYC midterm. Want me to break it into 4 sessions?
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button className="btn btn-secondary" style={{ fontSize: 13, padding: '8px 14px' }} onClick={() => goto('breakdown')}>Plan it</button>
            <button className="btn btn-ghost" style={{ fontSize: 13, padding: '8px 14px' }}>Later</button>
          </div>
        </div>
      </div>
      <TabBar active="home" onSelect={goto}/>
    </div>
  );
}
