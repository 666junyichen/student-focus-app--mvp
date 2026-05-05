export const Icon = {
  Home: ({ s = 22, c = 'currentColor', filled }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={filled ? c : 'none'} stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 11.5L12 4l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-8.5z"/>
    </svg>
  ),
  Calendar: ({ s = 22, c = 'currentColor', filled }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={filled ? c : 'none'} stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="16" rx="2.5"/>
      <path d="M3 10h18M8 3v4M16 3v4"/>
    </svg>
  ),
  Sparkle: ({ s = 22, c = 'currentColor', filled }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={filled ? c : 'none'} stroke={c} strokeWidth="1.6" strokeLinejoin="round">
      <path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6L12 3z"/>
    </svg>
  ),
  Heart: ({ s = 22, c = 'currentColor', filled }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={filled ? c : 'none'} stroke={c} strokeWidth="1.6" strokeLinejoin="round">
      <path d="M12 20s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.5-7 10-7 10z"/>
    </svg>
  ),
  Stats: ({ s = 22, c = 'currentColor', filled }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={filled ? c : 'none'} stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>
    </svg>
  ),
  Plus: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
  ),
  Check: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
  ),
  Chevron: ({ s = 14, c = 'currentColor', dir = 'right' }) => {
    const r = { right: 0, left: 180, down: 90, up: -90 }[dir];
    return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${r}deg)` }}><path d="M9 6l6 6-6 6"/></svg>;
  },
  Settings: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>
    </svg>
  ),
  Bell: ({ s = 22, c = 'currentColor', filled }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={filled ? c : 'none'} stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 1112 0c0 7 3 9 3 9H3s3-2 3-9zM10 21a2 2 0 004 0"/>
    </svg>
  ),
  Play: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={c} stroke={c} strokeWidth="1" strokeLinejoin="round"><path d="M7 5l12 7-12 7V5z"/></svg>
  ),
  Pause: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>
  ),
  Clock: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
  ),
  Flame: ({ s = 22, c = 'currentColor', filled }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={filled ? c : 'none'} stroke={c} strokeWidth="1.6" strokeLinejoin="round">
      <path d="M12 3s4 4 4 8a4 4 0 11-8 0c0-2 1-3 1-3S8 9 8 12a4 4 0 008 0c0-5-4-9-4-9z"/>
    </svg>
  ),
  X: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
  ),
  Mail: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
  ),
  Book: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"><path d="M4 5a2 2 0 012-2h12v18H6a2 2 0 010-4h12"/></svg>
  ),
  Coin: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 6v12M9 9h4a2 2 0 110 4h-2a2 2 0 100 4h4"/></svg>
  ),
  Drop: ({ s = 22, c = 'currentColor', filled }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={filled ? c : 'none'} stroke={c} strokeWidth="1.6" strokeLinejoin="round"><path d="M12 3s7 7 7 12a7 7 0 11-14 0c0-5 7-12 7-12z"/></svg>
  ),
  Shirt: ({ s = 22, c = 'currentColor' }) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"><path d="M4 7l4-3 2 2h4l2-2 4 3-2 4h-2v9H8v-9H6L4 7z"/></svg>
  ),
};

export function Logo({ name, size = 22 }) {
  if (name === 'canvas') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" fill="#E03A2F"/>
        <circle cx="12" cy="12" r="3.2" fill="#fff"/>
        <circle cx="12" cy="12" r="1.4" fill="#E03A2F"/>
      </svg>
    );
  }
  if (name === 'gcal') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#fff" stroke="#E1DFD7"/>
        <text x="12" y="17" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1F6FE8" fontFamily="-apple-system, system-ui">31</text>
      </svg>
    );
  }
  if (name === 'edstem') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#1F1D1A"/>
        <text x="12" y="17" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="-apple-system, system-ui">ed</text>
      </svg>
    );
  }
  if (name === 'mail') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3B82F6"/>
        <path d="M6 9l6 4 6-4M6 9v6h12V9" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinejoin="round"/>
      </svg>
    );
  }
  return null;
}
