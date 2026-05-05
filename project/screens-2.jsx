// Sprout — screens part 2: Reminder variants, Timer, Reward, Character, Stats

// ─────────────────────────────────────────────────────────────
// 5a. REMINDER A — Full-screen takeover with character
// ─────────────────────────────────────────────────────────────
function ScreenReminderTakeover({ goto, tweaks }) {
  return (
    <div className="phone" style={{ background: 'var(--sage-tint)' }}>
      <StatusBar dark={tweaks.dark} transparent/>
      <div className="phone-scroll" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 28px 32px', textAlign: 'center' }}>
        <div className="meta" style={{ marginTop: 20 }}>10:30 · Now</div>
        <div className="serif" style={{ fontSize: 28, lineHeight: 1.2, marginTop: 8, color: 'var(--ink)' }}>
          Time to plant<br/>a small win.
        </div>
        <div style={{ marginTop: 20 }} className="float">
          <Character style={tweaks.charStyle} size={200} stage={2}/>
        </div>
        <div style={{ marginTop: 18, padding: '14px 20px', background: 'var(--surface)', borderRadius: 18, width: '100%', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center' }}>
            <span className="pill sky"><span className="dot"/>PSYC 240</span>
            <span className="meta">25 min</span>
          </div>
          <div style={{ fontSize: 17, fontWeight: 600, marginTop: 8, color: 'var(--ink)', textWrap: 'pretty' }}>Read Ch. 7 §7.1–7.3</div>
        </div>
        <div style={{ marginTop: 24, width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button className="btn btn-sage btn-block" onClick={() => goto('timer')}>
            <Icon.Play s={14} c="#fff"/> Start the 25 minutes
          </button>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary" style={{ flex: 1 }}>Snooze 10m</button>
            <button className="btn btn-ghost" style={{ flex: 1 }}>Reschedule</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 5b. REMINDER B — iOS push notification on lockscreen
// ─────────────────────────────────────────────────────────────
function ScreenReminderPush({ goto, tweaks }) {
  return (
    <div className="phone" style={{ background: 'linear-gradient(180deg, #2A3A38 0%, #1B2826 100%)', color: '#fff' }}>
      <div style={{ padding: '54px 24px 0', textAlign: 'center', flexShrink: 0 }}>
        <div style={{ fontSize: 80, fontWeight: 200, letterSpacing: -2, lineHeight: 1, color: '#fff', fontFamily: 'Inter' }} className="num">10:30</div>
        <div style={{ fontSize: 18, opacity: 0.85, marginTop: 4 }}>Tuesday, May 5</div>
      </div>

      <div style={{ flex: 1, padding: '40px 12px 0', display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'flex-end', paddingBottom: 80 }}>
        {/* notification card */}
        <div onClick={() => goto('rem-takeover')} style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderRadius: 18, padding: '12px 14px', display: 'flex', gap: 12, alignItems: 'flex-start', border: '0.5px solid rgba(255,255,255,0.12)' }}>
          <div style={{ width: 38, height: 38, borderRadius: 9, background: 'var(--sage-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Character style={tweaks.charStyle} size={32} stage={2}/>
          </div>
          <div style={{ flex: 1, color: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, opacity: 0.8 }}>
              <span style={{ fontWeight: 600 }}>SPROUT</span>
              <span>now</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>Ready when you are 🌱</div>
            <div style={{ fontSize: 13, marginTop: 2, opacity: 0.95, textWrap: 'pretty' }}>25 min · Read Ch. 7 §7.1–7.3 (PSYC 240). Tap to begin.</div>
          </div>
        </div>

        {/* secondary stack */}
        <div style={{ background: 'rgba(255,255,255,0.10)', backdropFilter: 'blur(20px)', borderRadius: 18, padding: '10px 14px', opacity: 0.85, display: 'flex', gap: 12 }}>
          <Logo name="canvas" size={32}/>
          <div style={{ flex: 1, color: '#fff', fontSize: 13 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, opacity: 0.8 }}>
              <span style={{ fontWeight: 600 }}>CANVAS</span>
              <span>1h ago</span>
            </div>
            <div style={{ marginTop: 2 }}>New announcement in CS 161</div>
          </div>
        </div>

        {/* lock indicator */}
        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 28px', color: 'rgba(255,255,255,0.65)', fontSize: 11 }}>
          <span>Flashlight</span>
          <span>Camera</span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 5c. REMINDER C — Lock-screen widget mockup
// ─────────────────────────────────────────────────────────────
function ScreenReminderWidget({ goto, tweaks }) {
  return (
    <div className="phone" style={{ background: 'linear-gradient(180deg, #6B5A47 0%, #2A1F14 100%)', color: '#fff' }}>
      <div style={{ padding: '54px 24px 16px', textAlign: 'center', flexShrink: 0 }}>
        <div style={{ fontSize: 16, opacity: 0.85, marginTop: 4 }}>Tuesday, May 5</div>
        <div style={{ fontSize: 80, fontWeight: 200, letterSpacing: -2, lineHeight: 1, color: '#fff' }} className="num">10:30</div>
      </div>

      <div style={{ flex: 1, padding: '12px 12px 80px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {/* Big sprout widget — 4x4 */}
        <div style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderRadius: 22, padding: 16, border: '0.5px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, letterSpacing: 0.4, opacity: 0.85, marginBottom: 8 }}>
            <Icon.Sparkle s={11} c="#fff" filled/>SPROUT · UP NEXT
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Character style={tweaks.charStyle} size={64} stage={2}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, opacity: 0.8 }}>10:30 · 25 min · PSYC 240</div>
              <div style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.2, marginTop: 2, textWrap: 'pretty' }}>Read Ch. 7 §7.1–7.3</div>
              <button onClick={() => goto('timer')} style={{ marginTop: 10, background: 'rgba(255,255,255,0.85)', color: '#1F1D1A', border: 'none', borderRadius: 14, padding: '7px 14px', fontSize: 13, fontWeight: 600, fontFamily: 'inherit' }}>
                Start
              </button>
            </div>
          </div>
        </div>

        {/* small widgets row */}
        <div style={{ display: 'flex', gap: 12 }}>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.10)', backdropFilter: 'blur(20px)', borderRadius: 22, padding: 14, border: '0.5px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.85, letterSpacing: 0.4 }}>TODAY</div>
            <div style={{ fontSize: 30, fontWeight: 700, marginTop: 6 }} className="num">3<span style={{ fontSize: 14, opacity: 0.6, fontWeight: 400 }}>/5</span></div>
            <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>tasks done</div>
            <div style={{ marginTop: 10, height: 4, background: 'rgba(255,255,255,0.15)', borderRadius: 2 }}>
              <div style={{ width: '60%', height: '100%', background: '#A9C29F', borderRadius: 2 }}/>
            </div>
          </div>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.10)', backdropFilter: 'blur(20px)', borderRadius: 22, padding: 14, border: '0.5px solid rgba(255,255,255,0.08)' }}>
            <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.85, letterSpacing: 0.4, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Icon.Flame s={11} filled/> STREAK
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, marginTop: 6 }} className="num">12</div>
            <div style={{ fontSize: 11, opacity: 0.7, marginTop: 4 }}>days · keep it up</div>
          </div>
        </div>

        <div style={{ flex: 1 }}/>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 16px', color: 'rgba(255,255,255,0.65)', fontSize: 11 }}>
          <span>Flashlight</span>
          <span>Camera</span>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. ACTIVE TIMER — two layouts (radial / minimal)
// ─────────────────────────────────────────────────────────────
function ScreenTimer({ goto, state, tweaks }) {
  const TOTAL = 25 * 60;
  const [elapsed, setElapsed] = React.useState(180);
  const [running, setRunning] = React.useState(true);
  React.useEffect(() => {
    if (!running) return;
    const i = setInterval(() => setElapsed(e => Math.min(e + 1, TOTAL)), 1000);
    return () => clearInterval(i);
  }, [running]);

  const remaining = TOTAL - elapsed;
  const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
  const ss = String(remaining % 60).padStart(2, '0');
  const pct = elapsed / TOTAL;

  const layout = tweaks.timerLayout || 'radial';

  // CHEER strings rotated by minute
  const cheers = ['You showed up. That counts.', 'I\'m proud of you already.', 'Soft focus, big yields.', 'One sentence at a time.'];
  const cheer = cheers[Math.floor(elapsed / 60) % cheers.length];

  if (layout === 'minimal') {
    return (
      <div className="phone" style={{ background: 'var(--bg)' }}>
        <StatusBar dark={tweaks.dark}/>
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

  // Radial (default)
  const R = 120;
  const C = 2 * Math.PI * R;
  return (
    <div className="phone" style={{ background: 'radial-gradient(circle at 50% 30%, var(--sage-tint), var(--bg) 70%)' }}>
      <StatusBar dark={tweaks.dark} transparent/>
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
            <div className="serif" style={{ fontSize: 16, color: 'var(--ink)', fontStyle: 'italic', marginTop: 2, textWrap: 'pretty' }}>"{cheer}"</div>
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

// ─────────────────────────────────────────────────────────────
// 7. REWARD — feed/clothe character
// ─────────────────────────────────────────────────────────────
function ScreenReward({ goto, state, setState, tweaks }) {
  const [phase, setPhase] = React.useState('celebrate'); // celebrate → choose → feeding
  const [choice, setChoice] = React.useState(null);

  React.useEffect(() => {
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
      <StatusBar dark={tweaks.dark} transparent/>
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
                <button key={o.id} onClick={() => onChoose(o.id)} className="card" style={{ padding: 16, borderRadius: 18, textAlign: 'left', border: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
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

// ─────────────────────────────────────────────────────────────
// 8. CHARACTER (Sprout) — wardrobe/customization
// ─────────────────────────────────────────────────────────────
function ScreenCharacter({ goto, state, setState, tweaks }) {
  const [outfit, setOutfit] = React.useState(state.outfit || 'default');
  React.useEffect(() => { setState({ ...state, outfit }); }, [outfit]);

  const items = [
    { id: 'default', label: 'Default', cost: 0, owned: true },
    { id: 'scarf', label: 'Linen Scarf', cost: 8, owned: true, hint: 'unlocked at 10-day streak' },
    { id: 'glasses', label: 'Reading Glasses', cost: 12, owned: true, hint: 'finished 50 reading tasks' },
    { id: 'crown', label: 'Wildflower Crown', cost: 24, owned: false, hint: '12 tokens to unlock' },
  ];

  return (
    <div className="phone">
      <StatusBar dark={tweaks.dark}/>
      <div className="phone-scroll">
        {/* Hero */}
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

          {/* growth bar */}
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

        {/* Wardrobe */}
        <div style={{ padding: '20px 24px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div className="h3">Wardrobe</div>
          <button className="meta" style={{ background: 'none', border: 'none', color: 'var(--sage)', fontWeight: 600 }}>Shop</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '0 16px 16px' }}>
          {items.map(it => {
            const sel = outfit === it.id;
            return (
              <button key={it.id} onClick={() => it.owned && setOutfit(it.id)} disabled={!it.owned}
                className="card" style={{ padding: '12px', borderRadius: 18, textAlign: 'left', border: sel ? '2px solid var(--sage)' : '2px solid transparent', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: it.owned ? 1 : 0.55 }}>
                <div style={{ width: 80, height: 80, background: 'var(--bg-2)', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Character style={tweaks.charStyle} size={70} stage={2} outfit={it.id}/>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginTop: 4 }}>{it.label}</div>
                <div className="meta" style={{ textAlign: 'center', fontSize: 10, textWrap: 'pretty' }}>{it.owned ? (sel ? 'Wearing' : 'Tap to wear') : it.hint}</div>
              </button>
            );
          })}
        </div>

        {/* Personality note */}
        <div style={{ margin: '0 16px 24px', padding: '14px 16px', borderRadius: 18, background: 'var(--bg-2)' }}>
          <div className="cap">{state.sproutName || 'Mossie'}'s personality</div>
          <div className="body" style={{ marginTop: 6, textWrap: 'pretty' }}>
            Studious & gentle. Develops new traits as you finish tasks across courses. So far: <b>well-read</b>, <b>steady</b>, <b>early-riser</b>.
          </div>
        </div>
      </div>
      <TabBar active="character" onSelect={goto}/>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. STATS / Insights
// ─────────────────────────────────────────────────────────────
function ScreenStats({ goto, tweaks }) {
  const week = [
    { d: 'M', mins: 70 }, { d: 'T', mins: 95 }, { d: 'W', mins: 40 },
    { d: 'T', mins: 110 }, { d: 'F', mins: 60 }, { d: 'S', mins: 25 }, { d: 'S', mins: 0 },
  ];
  const max = Math.max(...week.map(d => d.mins));

  return (
    <div className="phone">
      <StatusBar dark={tweaks.dark}/>
      <div className="phone-scroll">
        <div style={{ padding: '8px 24px 12px' }}>
          <div className="meta">This week</div>
          <div className="serif" style={{ fontSize: 28, lineHeight: 1.1, marginTop: 2 }}>You're tending well.</div>
        </div>

        {/* Top stat row */}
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

        {/* Bar chart */}
        <div className="card" style={{ margin: '0 16px 12px', padding: '16px 18px', borderRadius: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <div className="h3">Focused minutes</div>
            <div className="meta">avg 57m</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120, marginTop: 16, paddingBottom: 18, borderBottom: '0.5px solid var(--line)' }}>
            {week.map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                <div style={{ width: '100%', height: `${(d.mins / max) * 100}%`, background: i === 1 ? 'var(--sage)' : 'var(--sage-soft)', borderRadius: 4, position: 'relative' }}>
                  {d.mins > 0 && <div style={{ position: 'absolute', top: -16, left: 0, right: 0, textAlign: 'center', fontSize: 10, color: 'var(--ink-3)', fontWeight: 600 }} className="num">{d.mins}</div>}
                </div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', fontWeight: 500 }}>{d.d}</div>
              </div>
            ))}
          </div>
          <div className="meta" style={{ marginTop: 10, textWrap: 'pretty' }}>Tuesdays are your best — try scheduling tougher tasks on this day.</div>
        </div>

        {/* By course */}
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

        {/* Best window */}
        <div className="card" style={{ margin: '0 16px 24px', padding: '16px 18px', borderRadius: 18, background: 'var(--sage-tint)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Icon.Sparkle s={18} c="var(--sage)" filled/>
            <div className="cap" style={{ color: 'var(--sage)' }}>Sprout noticed</div>
          </div>
          <div style={{ fontSize: 15, color: 'var(--ink)', marginTop: 8, textWrap: 'pretty', lineHeight: 1.4 }}>
            You finish <b>2.3× more</b> tasks when they're scheduled before 11 AM. I'll prefer morning slots from now on, OK?
          </div>
        </div>
      </div>
      <TabBar active="stats" onSelect={goto}/>
    </div>
  );
}

Object.assign(window, { ScreenReminderTakeover, ScreenReminderPush, ScreenReminderWidget, ScreenTimer, ScreenReward, ScreenCharacter, ScreenStats });
