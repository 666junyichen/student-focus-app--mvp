// Sprout — icon set + character renderers (3 styles)
// All icons take size + color props; default to currentColor for theming.

const Icon = {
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

// ─────────────────────────────────────────────────────────────
// Character renderers — three art styles
// stage: 0 = seedling, 1 = sprout, 2 = bloom, 3 = bloom+accessory
// outfit: 'default' | 'scarf' | 'glasses' | 'crown'
// ─────────────────────────────────────────────────────────────

function CharacterBlob({ size = 200, stage = 1, outfit = 'default', mood = 'happy' }) {
  // Soft rounded "blob" character — Tamagotchi-ish but modern flat
  const colors = {
    body: '#A9C29F', bodyDark: '#7E9E76',
    leaf: '#6B8068', leafDark: '#4F6850',
    cheek: '#E9A89A',
    eye: '#1F1D1A',
  };
  const eyeY = mood === 'sleepy' ? 100 : 95;
  const w = size;
  return (
    <svg width={w} height={w} viewBox="0 0 200 200" style={{ overflow: 'visible' }}>
      <defs>
        <radialGradient id="blobBody" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#C4D9BB"/>
          <stop offset="100%" stopColor={colors.body}/>
        </radialGradient>
        <radialGradient id="blobLeaf" cx="40%" cy="35%">
          <stop offset="0%" stopColor="#86A07F"/>
          <stop offset="100%" stopColor={colors.leaf}/>
        </radialGradient>
      </defs>
      {/* shadow */}
      <ellipse cx="100" cy="178" rx={stage > 0 ? 50 : 38} ry="6" fill="#000" opacity="0.08"/>
      {/* leaf/sprout on top — bigger as stage grows */}
      {stage >= 1 && (
        <g transform={`translate(100, ${stage >= 2 ? 30 : 50}) scale(${stage >= 2 ? 1.3 : 1})`}>
          <path d="M0 0 C -8 -16 -22 -22 -28 -10 C -22 -2 -8 4 0 0 Z" fill="url(#blobLeaf)"/>
          <path d="M0 0 C 8 -16 22 -22 28 -10 C 22 -2 8 4 0 0 Z" fill="url(#blobLeaf)"/>
          <path d={`M0 ${stage >= 2 ? -28 : -18} L0 4`} stroke={colors.leafDark} strokeWidth="3" strokeLinecap="round"/>
        </g>
      )}
      {stage >= 3 && (
        <g transform="translate(100, 18)">
          <circle cx="-22" cy="-4" r="6" fill="#F4C19A"/>
          <circle cx="0" cy="-12" r="7" fill="#E9A89A"/>
          <circle cx="22" cy="-4" r="6" fill="#F4C19A"/>
          <circle cx="0" cy="0" r="4" fill="#FBE4B8"/>
        </g>
      )}
      {/* body */}
      <ellipse cx="100" cy={stage > 0 ? 120 : 130} rx={stage > 0 ? 52 : 42} ry={stage > 0 ? 50 : 40} fill="url(#blobBody)"/>
      {/* cheeks */}
      <circle cx="78" cy={eyeY + 12} r="6" fill={colors.cheek} opacity="0.55"/>
      <circle cx="122" cy={eyeY + 12} r="6" fill={colors.cheek} opacity="0.55"/>
      {/* eyes */}
      {mood === 'sleepy' ? (
        <>
          <path d="M84 100 Q88 96 92 100" stroke={colors.eye} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
          <path d="M108 100 Q112 96 116 100" stroke={colors.eye} strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </>
      ) : (
        <>
          <ellipse cx="88" cy={eyeY} rx="3.5" ry="4.5" fill={colors.eye}/>
          <ellipse cx="112" cy={eyeY} rx="3.5" ry="4.5" fill={colors.eye}/>
          <circle cx="89" cy={eyeY - 1.5} r="1.2" fill="#fff"/>
          <circle cx="113" cy={eyeY - 1.5} r="1.2" fill="#fff"/>
        </>
      )}
      {/* mouth */}
      <path d={`M93 ${eyeY + 18} Q100 ${eyeY + 23} 107 ${eyeY + 18}`} stroke={colors.eye} strokeWidth="2.2" fill="none" strokeLinecap="round"/>

      {/* outfits */}
      {outfit === 'scarf' && (
        <g>
          <path d="M55 138 Q100 152 145 138 L143 152 Q100 162 57 152 Z" fill="#C97D5D"/>
          <path d="M138 148 L150 168 L142 168 L132 152 Z" fill="#A36448"/>
        </g>
      )}
      {outfit === 'glasses' && (
        <g fill="none" stroke="#1F1D1A" strokeWidth="2.5">
          <circle cx="88" cy={eyeY} r="9"/>
          <circle cx="112" cy={eyeY} r="9"/>
          <path d={`M97 ${eyeY} L103 ${eyeY}`}/>
        </g>
      )}
      {outfit === 'crown' && (
        <g transform="translate(100, 60)">
          <path d="M-18 0 L-10 -14 L-4 -4 L0 -16 L4 -4 L10 -14 L18 0 Z" fill="#D4AF6A" stroke="#A88848" strokeWidth="1"/>
          <circle cx="0" cy="-4" r="2.5" fill="#C97D5D"/>
        </g>
      )}
    </svg>
  );
}

function CharacterPixel({ size = 200, stage = 1, outfit = 'default' }) {
  // Pixel-art sprite, drawn via grid of <rect>
  const PX = size / 16;
  const px = (x, y, w, h, c) => <rect x={x*PX} y={y*PX} width={w*PX} height={h*PX} fill={c}/>;
  const G = '#7E9E76', GD = '#4F6850', GL = '#A9C29F', K = '#1F1D1A', WH = '#fff', CH = '#E9A89A';
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges">
      {/* shadow */}
      <ellipse cx={size/2} cy={size - 8} rx={size*0.3} ry="4" fill="#000" opacity="0.1"/>
      {/* sprout leaf */}
      {stage >= 1 && (
        <>
          {px(7, stage >= 2 ? 1 : 3, 2, 1, GD)}
          {px(6, stage >= 2 ? 2 : 4, 4, 1, G)}
          {px(7, stage >= 2 ? 3 : 5, 2, 1, G)}
        </>
      )}
      {stage >= 2 && <>{px(5, 2, 1, 1, G)}{px(10, 2, 1, 1, G)}{px(7, 0, 2, 1, GD)}</>}
      {/* body */}
      {px(5, 6, 6, 1, GL)}
      {px(4, 7, 8, 4, G)}
      {px(5, 11, 6, 1, GD)}
      {/* eyes */}
      {px(6, 8, 1, 2, K)}
      {px(9, 8, 1, 2, K)}
      {px(6, 8, 1, 1, WH)}
      {px(9, 8, 1, 1, WH)}
      {/* cheeks */}
      {px(5, 9, 1, 1, CH)}
      {px(10, 9, 1, 1, CH)}
      {/* mouth */}
      {px(7, 10, 2, 1, K)}

      {outfit === 'scarf' && <>{px(4, 11, 8, 1, '#C97D5D')}{px(11, 12, 1, 2, '#A36448')}</>}
      {outfit === 'glasses' && <>{px(5, 8, 3, 1, K)}{px(8, 8, 3, 1, K)}</>}
      {outfit === 'crown' && <>{px(5, 5, 6, 1, '#D4AF6A')}{px(6, 4, 1, 1, '#D4AF6A')}{px(8, 4, 1, 1, '#D4AF6A')}{px(10, 4, 1, 1, '#D4AF6A')}</>}
    </svg>
  );
}

function CharacterFlat({ size = 200, stage = 1, outfit = 'default' }) {
  // Flat geometric — circles, triangles, simple shapes
  return (
    <svg width={size} height={size} viewBox="0 0 200 200">
      <ellipse cx="100" cy="180" rx="44" ry="5" fill="#000" opacity="0.07"/>
      {/* leaf */}
      {stage >= 1 && (
        <g transform={`translate(100, ${stage >= 2 ? 22 : 44})`}>
          <path d="M0 0 L-18 -14 A18 18 0 010 -28 Z" fill="#6B8068"/>
          <path d="M0 0 L18 -14 A18 18 0 000 -28 Z" fill="#7E9E76"/>
          <line x1="0" y1={stage >= 2 ? -28 : -18} x2="0" y2="6" stroke="#4F6850" strokeWidth="2.5" strokeLinecap="round"/>
        </g>
      )}
      {stage >= 3 && <circle cx="100" cy="20" r="14" fill="#C99A4F" opacity="0.85"/>}
      {/* body — pure circle */}
      <circle cx="100" cy={stage > 0 ? 122 : 132} r={stage > 0 ? 48 : 38} fill="#A9C29F"/>
      <path d={`M52 ${stage > 0 ? 122 : 132} A48 48 0 0 1 148 ${stage > 0 ? 122 : 132}`} fill="#C4D9BB"/>
      {/* eyes — single dots */}
      <circle cx="86" cy={(stage > 0 ? 122 : 132) - 8} r="4" fill="#1F1D1A"/>
      <circle cx="114" cy={(stage > 0 ? 122 : 132) - 8} r="4" fill="#1F1D1A"/>
      {/* mouth — flat triangle smile */}
      <path d={`M90 ${(stage > 0 ? 122 : 132) + 12} L100 ${(stage > 0 ? 122 : 132) + 22} L110 ${(stage > 0 ? 122 : 132) + 12} Z`} fill="#6B8068"/>

      {outfit === 'scarf' && <rect x="56" y={(stage > 0 ? 122 : 132) + 36} width="88" height="14" fill="#C97D5D"/>}
      {outfit === 'glasses' && (
        <g fill="none" stroke="#1F1D1A" strokeWidth="3">
          <rect x="76" y={(stage > 0 ? 122 : 132) - 16} width="20" height="16" rx="1"/>
          <rect x="104" y={(stage > 0 ? 122 : 132) - 16} width="20" height="16" rx="1"/>
          <line x1="96" y1={(stage > 0 ? 122 : 132) - 8} x2="104" y2={(stage > 0 ? 122 : 132) - 8}/>
        </g>
      )}
      {outfit === 'crown' && (
        <polygon points="80,62 88,46 96,58 100,42 104,58 112,46 120,62" fill="#D4AF6A"/>
      )}
    </svg>
  );
}

function Character({ style = 'blob', ...rest }) {
  if (style === 'pixel') return <CharacterPixel {...rest} />;
  if (style === 'flat') return <CharacterFlat {...rest} />;
  return <CharacterBlob {...rest} />;
}

// Brand logos for integrations
function Logo({ name, size = 22 }) {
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

Object.assign(window, { Icon, Character, CharacterBlob, CharacterPixel, CharacterFlat, Logo });
