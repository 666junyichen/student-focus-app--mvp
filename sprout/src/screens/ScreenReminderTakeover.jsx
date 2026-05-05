import { Character } from '../components/Character';
import { Icon } from '../components/Icons';
import { StatusBar } from '../components/StatusBar';

export function ScreenReminderTakeover({ goto, tweaks }) {
  return (
    <div className="phone" style={{ background: 'var(--sage-tint)' }}>
      <StatusBar transparent/>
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
          <div style={{ fontSize: 17, fontWeight: 600, marginTop: 8, color: 'var(--ink)' }}>Read Ch. 7 §7.1–7.3</div>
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
