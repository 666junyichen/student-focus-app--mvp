import { Icon } from './Icons';

const TABS = [
  { id: 'home', label: 'Today' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'character', label: 'Sprout' },
  { id: 'stats', label: 'Stats' },
];

export function TabBar({ active, onSelect }) {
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
