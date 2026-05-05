import { Character } from '../components/Character';
import { Icon } from '../components/Icons';

export function ScreenReminderWidget({ goto, tweaks }) {
  return (
    <div className="phone" style={{ background: 'linear-gradient(180deg, #6B5A47 0%, #2A1F14 100%)', color: '#fff' }}>
      <div style={{ padding: '54px 24px 16px', textAlign: 'center', flexShrink: 0 }}>
        <div style={{ fontSize: 16, opacity: 0.85, marginTop: 4 }}>Tuesday, May 5</div>
        <div style={{ fontSize: 80, fontWeight: 200, letterSpacing: -2, lineHeight: 1, color: '#fff' }} className="num">10:30</div>
      </div>

      <div style={{ flex: 1, padding: '12px 12px 80px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderRadius: 22, padding: 16, border: '0.5px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 600, letterSpacing: 0.4, opacity: 0.85, marginBottom: 8 }}>
            <Icon.Sparkle s={11} c="#fff" filled/>SPROUT · UP NEXT
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Character style={tweaks.charStyle} size={64} stage={2}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, opacity: 0.8 }}>10:30 · 25 min · PSYC 240</div>
              <div style={{ fontSize: 16, fontWeight: 600, lineHeight: 1.2, marginTop: 2 }}>Read Ch. 7 §7.1–7.3</div>
              <button onClick={() => goto('timer')} style={{ marginTop: 10, background: 'rgba(255,255,255,0.85)', color: '#1F1D1A', border: 'none', borderRadius: 14, padding: '7px 14px', fontSize: 13, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer' }}>
                Start
              </button>
            </div>
          </div>
        </div>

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
