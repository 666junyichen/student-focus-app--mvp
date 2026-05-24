import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useStore } from './store';
import './styles.css';

import { ScreenHome } from './screens/ScreenHome';
import { ScreenTimer } from './screens/ScreenTimer';
import { ScreenCharacter } from './screens/ScreenCharacter';
import { ScreenCalendar } from './screens/ScreenCalendar';
import { ScreenBreakdown } from './screens/ScreenBreakdown';

// Wrapper for the screens to pass props like the original Phone component did
function ScreenWrapper({ component: Component }) {
  const navigate = useNavigate();
  // Provide the same goto prop they expect
  const goto = (id) => navigate(`/${id}`);
  
  // Mock state prop that the original screens used
  const state = { sproutName: 'Mossie', completed: [], outfit: 'default' };
  const setState = () => {};
  const tweaks = { dark: false, charStyle: 'pixel', timerLayout: 'radial' };

  return <Component goto={goto} state={state} setState={setState} tweaks={tweaks} />;
}

// Create a main App container that simulates the phone frame
function PhoneContainer({ children }) {
  const { activeTheme } = useStore();
  
  // Dynamic classes based on theme
  let themeClass = 'theme-gothic'; // Default
  if (activeTheme === 'modern-jp') themeClass = 'theme-modern-jp';
  else if (activeTheme === 'post-apocalyptic') themeClass = 'theme-post-apocalyptic';

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#2B2B2B', // Darker outside background
      padding: 20
    }}>
      <div className={themeClass} style={{
        width: 390, height: 780,
        borderRadius: 44,
        background: '#1F1D1A',
        padding: 8,
        boxShadow: '0 30px 70px rgba(0,0,0,0.4), 0 0 0 1px rgba(0,0,0,0.1)',
        position: 'relative',
        overflow: 'hidden',
        flexShrink: 0,
      }}>
        {/* Notch */}
        <div style={{ position: 'absolute', top: 18, left: '50%', transform: 'translateX(-50%)', width: 110, height: 32, borderRadius: 20, background: '#000', zIndex: 99 }}/>
        
        {/* Screen Content */}
        <div style={{
          width: '100%', height: '100%',
          borderRadius: 36,
          overflow: 'hidden',
          position: 'relative',
          background: '#FAFAF7', // Default inner background (screens will override)
        }}>
          {children}
        </div>
        
        {/* Home Bar */}
        <div style={{ position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)', width: 124, height: 4, borderRadius: 4, background: 'rgba(0,0,0,0.25)', zIndex: 99 }}/>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PhoneContainer>
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<ScreenWrapper component={ScreenHome} />} />
          <Route path="/timer" element={<ScreenWrapper component={ScreenTimer} />} />
          <Route path="/character" element={<ScreenWrapper component={ScreenCharacter} />} />
          <Route path="/calendar" element={<ScreenWrapper component={ScreenCalendar} />} />
          <Route path="/breakdown" element={<ScreenWrapper component={ScreenBreakdown} />} />
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </PhoneContainer>
    </BrowserRouter>
  );
}
