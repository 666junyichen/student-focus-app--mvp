// Sprout — screens part 1: Onboarding, Home/Today, Calendar, TaskBreakdown
// All screens take { goto, state, setState, tweaks } props

const TABS = [
  { id: 'home', label: 'Today' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'character', label: 'Sprout' },
  { id: 'stats', label: 'Stats' },
];

function StatusBar({ time = '9:41', dark, transparent }) {
  return (
    <div className={`status-bar${transparent ? ' transparent' : ''}`}>
      <span className="num">{time}</span>
      <span className="status-icons">
        <svg width="17" height="11" viewBox="0 0 17 11"><path d="M0 8h2v3H0zM4 5h2v6H4zM8 2h2v9H8zM12 0h2v11h-2z" fill="currentColor"/></svg>
        <svg width="16" height="11" viewBox="0 0 16 11"><path d="M8 3a8 8 0 015.5 2L15 3.5A10 10 0 008 1 10 10 0 001 3.5L2.5 5A8 8 0 018 3zM8 6a5 5 0 013 1L12.5 5.5A7 7 0 008 4a7 7 0 00-4.5 1.5L5 7a5 5 0 013-1zm0 3a2 2 0 011 .3l1-1a3.5 3.5 0 00-4 0l1 1A2 2 0 018 9z" fill="currentColor"/></svg>
        <svg width="25" height="11" viewBox="0 0 25 11"><rect x="0.5" y="0.5" width="21" height="10" rx="2.5" fill="none" stroke="currentColor" opacity="0.4"/><rect x="2" y="2" width="18" height="7" rx="1.2" fill="currentColor"/><path d="M23 4v3" stroke="currentColor" opacity="0.4"/></svg>
      </span>
    </div>
  );
}

function TabBar({ active, onSelect }) {
  const ico = (id, filled) => {
    if (id === 'home') return <Icon.Home s={24} filled={filled}/>;
    if (id === 'calendar') return <Icon.Calendar s={24} filled={filled}/>;
    if (id === 'character') return <Icon.Heart s={24} filled={filled}/>;
    if (id === 'stats') return <Icon.Stats s={24} filled={filled}/>;
  };
  return (
    <div className="tab-bar">
      {TABS.map(t => (
        <button key={t.id} className={`tab${active === t.id ? ' active' : ''}`} onClick={() => onSelect(t.id)}>
          {ico(t.id, active === t.id)}
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 1. ONBOARDING (3 steps: welcome → connect → name your sprout)
// ─────────────────────────────────────────────────────────────
function ScreenOnboarding({ goto, state, setState, tweaks }) {
  const [step, setStep] = React.useState(0);
  const [connected, setConnected] = React.useState({ canvas: false, gcal: false });
  const [name, setName] = React.useState('Mossie');

  const next = () => {
    if (step < 2) setStep(step + 1);
    else { setState({ ...state, sproutName: name }); goto('home'); }
  };

  return (
    <div className="phone">
      <StatusBar dark={tweaks.dark}/>
      <div className="phone-scroll" style={{ padding: '20px 28px 40px', display: 'flex', flexDirection: 'column' }}>
        {/* progress dots */}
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

// ─────────────────────────────────────────────────────────────
// 2. HOME / TODAY
// ─────────────────────────────────────────────────────────────
const TODAY_TASKS = [
  { id: 't1', course: 'PSYC 240', courseColor: 'sky', title: 'Read Ch. 7 §7.1–7.3', mins: 25, time: '10:30', source: 'Canvas', priority: 'now', tokens: 3 },
  { id: 't2', course: 'CS 161', courseColor: 'sage', title: 'Set up dev env for HW3', mins: 15, time: '14:15', source: 'Canvas', tokens: 2 },
  { id: 't3', course: 'CS 161', courseColor: 'sage', title: 'Sketch graph traversal pseudocode', mins: 30, time: '14:45', source: 'Canvas', tokens: 4 },
  { id: 't4', course: 'WRIT 121', courseColor: 'clay', title: 'Outline thesis paragraph', mins: 20, time: '17:00', source: 'Email', tokens: 3 },
  { id: 't5', course: 'PSYC 240', courseColor: 'sky', title: 'Flashcards: ch. 7 terms', mins: 10, time: '21:00', source: 'Canvas', tokens: 2 },
];

function ScreenHome({ goto, state, setState, tweaks }) {
  const [done, setDone] = React.useState(state.completed || []);
  const total = TODAY_TASKS.length;
  const completed = done.length;
  const totalMins = TODAY_TASKS.reduce((s, t) => s + t.mins, 0);
  const doneMins = TODAY_TASKS.filter(t => done.includes(t.id)).reduce((s, t) => s + t.mins, 0);

  return (
    <div className="phone">
      <StatusBar dark={tweaks.dark}/>
      <div className="phone-scroll">
        {/* Greeting + Sprout summary card */}
        <div style={{ padding: '8px 24px 0' }}>
          <div className="meta">Tuesday, May 5</div>
          <div className="serif" style={{ fontSize: 30, lineHeight: 1.1, marginTop: 4, color: 'var(--ink)' }}>
            Good morning, Alex.
          </div>
          <div className="body" style={{ marginTop: 6 }}>
            5 small things today. {totalMins} minutes of focus.
          </div>
        </div>

        {/* Sprout summary (compact) */}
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

        {/* Day progress */}
        <div style={{ margin: '20px 24px 4px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <div className="cap">Today</div>
          <div className="meta num">{completed}/{total} · {doneMins}m of {totalMins}m</div>
        </div>
        <div style={{ margin: '0 24px 16px', height: 6, borderRadius: 3, background: 'var(--line-2)', overflow: 'hidden' }}>
          <div style={{ width: `${(completed/total)*100}%`, height: '100%', background: 'var(--sage)', borderRadius: 3, transition: 'width 0.4s' }}/>
        </div>

        {/* Task list */}
        <div style={{ padding: '0 16px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {TODAY_TASKS.map((t, i) => {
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
                  <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink)', textDecoration: isDone ? 'line-through' : 'none', textWrap: 'pretty' }}>{t.title}</div>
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

        {/* AI suggestion */}
        <div style={{ margin: '0 16px 24px', padding: '16px 18px', borderRadius: 20, border: '1px dashed var(--line)', background: 'transparent' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Icon.Sparkle s={14} c="var(--clay)"/>
            <div className="cap" style={{ color: 'var(--clay)' }}>From your inbox</div>
          </div>
          <div style={{ fontSize: 14, color: 'var(--ink-2)', textWrap: 'pretty' }}>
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

// ─────────────────────────────────────────────────────────────
// 3. CALENDAR — smart-fit suggestions
// ─────────────────────────────────────────────────────────────
const HOURS = Array.from({ length: 14 }, (_, i) => i + 8); // 8:00 → 21:00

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

function ScreenCalendar({ goto, state, setState, tweaks }) {
  const [showSuggested, setShowSuggested] = React.useState(true);
  const HOUR_PX = 56;
  const startHour = 8;
  const yFor = h => (h - startHour) * HOUR_PX;
  const nowHour = 10.5;

  return (
    <div className="phone">
      <StatusBar dark={tweaks.dark}/>
      <div className="phone-scroll">
        {/* Top */}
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

        {/* Day-strip */}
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

        {/* Timeline */}
        <div style={{ position: 'relative', padding: '0 16px 24px' }}>
          <div style={{ position: 'relative', height: HOURS.length * HOUR_PX }}>
            {/* hour grid */}
            {HOURS.map((h, i) => (
              <div key={h} style={{ position: 'absolute', top: i * HOUR_PX, left: 0, right: 0, height: HOUR_PX, display: 'flex' }}>
                <div style={{ width: 44, fontSize: 11, color: 'var(--ink-4)', paddingTop: 0 }} className="num">
                  {h > 12 ? h - 12 : h} {h >= 12 ? 'PM' : 'AM'}
                </div>
                <div style={{ flex: 1, borderTop: '0.5px solid var(--line-2)' }}/>
              </div>
            ))}

            {/* now line */}
            <div style={{ position: 'absolute', top: yFor(nowHour), left: 36, right: 0, display: 'flex', alignItems: 'center', gap: 6, zIndex: 3 }}>
              <div style={{ fontSize: 9, fontWeight: 700, color: 'var(--clay)' }} className="num">10:30</div>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--clay)' }}/>
              <div style={{ flex: 1, height: 1.5, background: 'var(--clay)' }}/>
            </div>

            {/* events */}
            {CAL_EVENTS.map((e, i) => {
              const top = yFor(e.start);
              const h = (e.end - e.start) * HOUR_PX;
              return (
                <div key={i} style={{ position: 'absolute', top, left: 50, right: '52%', height: h - 4, padding: '8px 10px', borderRadius: 10, background: `var(--${e.color}-soft)`, borderLeft: `3px solid var(--${e.color})`, overflow: 'hidden' }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink)', textWrap: 'pretty' }}>{e.title}</div>
                  <div style={{ fontSize: 10, color: 'var(--ink-3)', marginTop: 1 }}>{e.sub}</div>
                  <div style={{ position: 'absolute', top: 6, right: 8, fontSize: 8, opacity: 0.6 }}>
                    <Logo name="gcal" size={10}/>
                  </div>
                </div>
              );
            })}

            {/* suggested tasks (right column) */}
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

          {/* legend */}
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

// ─────────────────────────────────────────────────────────────
// 4. TASK BREAKDOWN — AI splits a big assignment into bite-sized cards
// ─────────────────────────────────────────────────────────────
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

function ScreenBreakdown({ goto, tweaks }) {
  const [thinking, setThinking] = React.useState(true);
  const [revealed, setRevealed] = React.useState(0);

  React.useEffect(() => {
    const t1 = setTimeout(() => setThinking(false), 1100);
    return () => clearTimeout(t1);
  }, []);

  React.useEffect(() => {
    if (thinking) return;
    if (revealed >= BREAKDOWN_STEPS.length) return;
    const t = setTimeout(() => setRevealed(r => r + 1), 220);
    return () => clearTimeout(t);
  }, [thinking, revealed]);

  return (
    <div className="phone">
      <StatusBar dark={tweaks.dark}/>
      <div className="phone-scroll" style={{ padding: '8px 0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px 12px' }}>
          <button onClick={() => goto('home')} className="pill" style={{ border: 'none', cursor: 'pointer' }}>
            <Icon.Chevron dir="left" s={12}/> Today
          </button>
          <div className="pill sky"><Logo name="mail" size={11}/> Inbox</div>
        </div>

        {/* Parent task summary */}
        <div style={{ padding: '0 24px 18px' }}>
          <div className="meta">{BREAKDOWN_PARENT.source}</div>
          <div className="serif" style={{ fontSize: 26, lineHeight: 1.15, marginTop: 4, color: 'var(--ink)', textWrap: 'pretty' }}>
            {BREAKDOWN_PARENT.title}
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
            <span className="pill clay"><span className="dot"/>Due {BREAKDOWN_PARENT.due}</span>
            <span className="pill"><Icon.Clock s={11}/> {BREAKDOWN_PARENT.estimate}</span>
          </div>
        </div>

        {/* AI thinking */}
        <div style={{ padding: '0 24px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 14, background: 'var(--sage-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon.Sparkle s={14} c="var(--sage)" filled/>
          </div>
          <div style={{ fontSize: 13, color: 'var(--ink-2)', flex: 1 }}>
            {thinking ? <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>Sprout is breaking this down<span className="dots">...</span></span> : <>I split this into <b>4 sessions</b>, each ≤ 30 min, fit into your free time.</>}
          </div>
        </div>

        {/* Steps */}
        <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {BREAKDOWN_STEPS.map((s, i) => {
            if (i >= revealed) return null;
            return (
              <div key={i} className="card pop" style={{ padding: '14px 16px', borderRadius: 18, display: 'flex', gap: 14, alignItems: 'flex-start', animationDelay: `${i * 0.05}s` }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'var(--sky-soft)', color: 'var(--sky)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14, flexShrink: 0 }} className="num">{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--ink)', textWrap: 'pretty' }}>{s.title}</div>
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

Object.assign(window, { TabBar, StatusBar, ScreenOnboarding, ScreenHome, ScreenCalendar, ScreenBreakdown });
