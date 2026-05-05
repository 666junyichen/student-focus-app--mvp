import { useState } from 'react';
import './styles.css';

import { ScreenOnboarding } from './screens/ScreenOnboarding';
import { ScreenHome } from './screens/ScreenHome';
import { ScreenCalendar } from './screens/ScreenCalendar';
import { ScreenBreakdown } from './screens/ScreenBreakdown';
import { ScreenReminderTakeover } from './screens/ScreenReminderTakeover';
import { ScreenReminderPush } from './screens/ScreenReminderPush';
import { ScreenReminderWidget } from './screens/ScreenReminderWidget';
import { ScreenTimer } from './screens/ScreenTimer';
import { ScreenReward } from './screens/ScreenReward';
import { ScreenCharacter } from './screens/ScreenCharacter';
import { ScreenStats } from './screens/ScreenStats';
import { TweaksPanel, TweakSection, TweakToggle, TweakRadio, useTweaks } from './design/TweaksPanel';

const TWEAK_DEFAULTS = {
  dark: false,
  charStyle: 'blob',
  timerLayout: 'radial',
};

const SCREEN_LIST = [
  { id: 'onboarding', label: '01 Onboarding', section: 'flow' },
  { id: 'home',       label: '02 Today',       section: 'flow' },
  { id: 'breakdown',  label: '03 AI Breakdown', section: 'flow' },
  { id: 'calendar',   label: '04 Calendar',    section: 'flow' },
  { id: 'rem-takeover', label: '05a Reminder · Takeover', section: 'reminders' },
  { id: 'rem-push',     label: '05b Reminder · Push',     section: 'reminders' },
  { id: 'rem-widget',   label: '05c Reminder · Widget',   section: 'reminders' },
  { id: 'timer',      label: '06 Active Timer', section: 'flow' },
  { id: 'reward',     label: '07 Reward',      section: 'flow' },
  { id: 'character',  label: '08 Sprout',      section: 'flow' },
  { id: 'stats',      label: '09 Stats',       section: 'flow' },
];

function Phone({ screenId, tweaks }) {
  const [internalScreen, setInternalScreen] = useState(screenId);
  const [state, setState] = useState({ sproutName: 'Mossie', completed: [], outfit: 'default' });

  const goto = (id) => setInternalScreen(id);
  const cur = internalScreen;
  const props = { goto, state, setState, tweaks };

  let screen = null;
  if (cur === 'onboarding') screen = <ScreenOnboarding {...props}/>;
  else if (cur === 'home') screen = <ScreenHome {...props}/>;
  else if (cur === 'calendar') screen = <ScreenCalendar {...props}/>;
  else if (cur === 'breakdown') screen = <ScreenBreakdown {...props}/>;
  else if (cur === 'rem-takeover') screen = <ScreenReminderTakeover {...props}/>;
  else if (cur === 'rem-push') screen = <ScreenReminderPush {...props}/>;
  else if (cur === 'rem-widget') screen = <ScreenReminderWidget {...props}/>;
  else if (cur === 'timer') screen = <ScreenTimer {...props}/>;
  else if (cur === 'reward') screen = <ScreenReward {...props}/>;
  else if (cur === 'character') screen = <ScreenCharacter {...props}/>;
  else if (cur === 'stats') screen = <ScreenStats {...props}/>;

  return (
    <div className={tweaks.dark ? 'dark' : ''} style={{
      width: 390, height: 780,
      borderRadius: 44,
      background: '#1F1D1A',
      padding: 8,
      boxShadow: '0 30px 70px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.06)',
      position: 'relative',
      overflow: 'hidden',
      flexShrink: 0,
    }}>
      <div style={{ position: 'absolute', top: 18, left: '50%', transform: 'translateX(-50%)', width: 110, height: 32, borderRadius: 20, background: '#000', zIndex: 99 }}/>
      <div style={{
        width: '100%', height: '100%',
        borderRadius: 36,
        overflow: 'hidden',
        position: 'relative',
        background: tweaks.dark ? '#1A1815' : '#FAFAF7',
      }}>
        {screen}
      </div>
      <div style={{ position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)', width: 124, height: 4, borderRadius: 4, background: tweaks.dark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.25)', zIndex: 99 }}/>
    </div>
  );
}

function CanvasSection({ title, subtitle, screens, tweaks }) {
  return (
    <div style={{ marginBottom: 80 }}>
      <div style={{ padding: '0 60px 48px' }}>
        <div style={{ fontSize: 28, fontWeight: 600, color: 'rgba(40,30,20,0.85)', letterSpacing: -0.4, fontFamily: "'Inter', system-ui, sans-serif" }}>{title}</div>
        {subtitle && <div style={{ fontSize: 15, color: 'rgba(60,50,40,0.6)', marginTop: 4, fontFamily: "'Inter', system-ui, sans-serif" }}>{subtitle}</div>}
      </div>
      <div style={{ display: 'flex', gap: 48, padding: '0 60px', alignItems: 'flex-start' }}>
        {screens.map(s => (
          <div key={s.id} style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{ position: 'absolute', bottom: '100%', left: 0, marginBottom: 10, fontSize: 13, fontWeight: 500, color: 'rgba(60,50,40,0.7)', whiteSpace: 'nowrap', fontFamily: "'Inter', system-ui, sans-serif" }}>
              {s.label}
            </div>
            <Phone screenId={s.id} tweaks={tweaks}/>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const flowScreens = SCREEN_LIST.filter(s => s.section === 'flow');
  const reminderScreens = SCREEN_LIST.filter(s => s.section === 'reminders');

  return (
    <div style={{ minHeight: '100vh', background: '#E9E5DD', overflowX: 'auto' }}>
      <div style={{ padding: '60px 0 80px', width: 'max-content', minWidth: '100vw', position: 'relative' }}>
        <div style={{
          position: 'fixed', inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M120 0H0v120' fill='none' stroke='rgba(0,0,0,0.06)' stroke-width='1'/%3E%3C/svg%3E")`,
          backgroundSize: '120px 120px',
          pointerEvents: 'none', zIndex: 0,
        }}/>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <CanvasSection
            title="Sprout — Full Lifecycle"
            subtitle="Onboarding → daily use → focus → reward · navigate inside via the tab bar or buttons"
            screens={flowScreens}
            tweaks={tweaks}
          />
          <CanvasSection
            title="Reminder Moment — Three Variations"
            subtitle="Same trigger, three surfaces: full-screen takeover, push notification, lock-screen widget"
            screens={reminderScreens}
            tweaks={tweaks}
          />
        </div>
      </div>

      <TweaksPanel title="Tweaks">
        <TweakSection title="Theme">
          <TweakToggle label="Dark mode" value={tweaks.dark} onChange={v => setTweak('dark', v)}/>
        </TweakSection>
        <TweakSection title="Character">
          <TweakRadio label="Art style" value={tweaks.charStyle}
            options={[
              { value: 'blob', label: '3D Blob' },
              { value: 'pixel', label: 'Pixel' },
              { value: 'flat', label: 'Flat' },
            ]}
            onChange={v => setTweak('charStyle', v)}/>
        </TweakSection>
        <TweakSection title="Focus timer">
          <TweakRadio label="Layout" value={tweaks.timerLayout}
            options={[
              { value: 'radial', label: 'Radial' },
              { value: 'minimal', label: 'Minimal' },
            ]}
            onChange={v => setTweak('timerLayout', v)}/>
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}
