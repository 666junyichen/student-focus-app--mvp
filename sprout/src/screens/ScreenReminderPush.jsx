import { Character } from '../components/Character';
import { Logo } from '../components/Icons';

export function ScreenReminderPush({ goto, tweaks }) {
  return (
    <div className="phone" style={{ background: 'linear-gradient(180deg, #2A3A38 0%, #1B2826 100%)', color: '#fff' }}>
      <div style={{ padding: '54px 24px 0', textAlign: 'center', flexShrink: 0 }}>
        <div style={{ fontSize: 80, fontWeight: 200, letterSpacing: -2, lineHeight: 1, color: '#fff', fontFamily: 'Inter' }} className="num">10:30</div>
        <div style={{ fontSize: 18, opacity: 0.85, marginTop: 4 }}>Tuesday, May 5</div>
      </div>

      <div style={{ flex: 1, padding: '40px 12px 0', display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'flex-end', paddingBottom: 80 }}>
        <div onClick={() => goto('rem-takeover')} style={{ background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderRadius: 18, padding: '12px 14px', display: 'flex', gap: 12, alignItems: 'flex-start', border: '0.5px solid rgba(255,255,255,0.12)', cursor: 'pointer' }}>
          <div style={{ width: 38, height: 38, borderRadius: 9, background: 'var(--sage-tint)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Character style={tweaks.charStyle} size={32} stage={2}/>
          </div>
          <div style={{ flex: 1, color: '#fff' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, opacity: 0.8 }}>
              <span style={{ fontWeight: 600 }}>SPROUT</span>
              <span>now</span>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>Ready when you are 🌱</div>
            <div style={{ fontSize: 13, marginTop: 2, opacity: 0.95 }}>25 min · Read Ch. 7 §7.1–7.3 (PSYC 240). Tap to begin.</div>
          </div>
        </div>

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

        <div style={{ marginTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 28px', color: 'rgba(255,255,255,0.65)', fontSize: 11 }}>
          <span>Flashlight</span>
          <span>Camera</span>
        </div>
      </div>
    </div>
  );
}
