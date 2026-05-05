function CharacterBlob({ size = 200, stage = 1, outfit = 'default', mood = 'happy' }) {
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
      <ellipse cx="100" cy="178" rx={stage > 0 ? 50 : 38} ry="6" fill="#000" opacity="0.08"/>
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
      <ellipse cx="100" cy={stage > 0 ? 120 : 130} rx={stage > 0 ? 52 : 42} ry={stage > 0 ? 50 : 40} fill="url(#blobBody)"/>
      <circle cx="78" cy={eyeY + 12} r="6" fill={colors.cheek} opacity="0.55"/>
      <circle cx="122" cy={eyeY + 12} r="6" fill={colors.cheek} opacity="0.55"/>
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
      <path d={`M93 ${eyeY + 18} Q100 ${eyeY + 23} 107 ${eyeY + 18}`} stroke={colors.eye} strokeWidth="2.2" fill="none" strokeLinecap="round"/>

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
  const PX = size / 16;
  const px = (x, y, w, h, c) => <rect key={`${x}-${y}`} x={x*PX} y={y*PX} width={w*PX} height={h*PX} fill={c}/>;
  const G = '#7E9E76', GD = '#4F6850', GL = '#A9C29F', K = '#1F1D1A', WH = '#fff', CH = '#E9A89A';
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} shapeRendering="crispEdges">
      <ellipse cx={size/2} cy={size - 8} rx={size*0.3} ry="4" fill="#000" opacity="0.1"/>
      {stage >= 1 && (
        <>
          {px(7, stage >= 2 ? 1 : 3, 2, 1, GD)}
          {px(6, stage >= 2 ? 2 : 4, 4, 1, G)}
          {px(7, stage >= 2 ? 3 : 5, 2, 1, G)}
        </>
      )}
      {stage >= 2 && <>{px(5, 2, 1, 1, G)}{px(10, 2, 1, 1, G)}{px(7, 0, 2, 1, GD)}</>}
      {px(5, 6, 6, 1, GL)}
      {px(4, 7, 8, 4, G)}
      {px(5, 11, 6, 1, GD)}
      {px(6, 8, 1, 2, K)}
      {px(9, 8, 1, 2, K)}
      {px(6, 8, 1, 1, WH)}
      {px(9, 8, 1, 1, WH)}
      {px(5, 9, 1, 1, CH)}
      {px(10, 9, 1, 1, CH)}
      {px(7, 10, 2, 1, K)}
      {outfit === 'scarf' && <>{px(4, 11, 8, 1, '#C97D5D')}{px(11, 12, 1, 2, '#A36448')}</>}
      {outfit === 'glasses' && <>{px(5, 8, 3, 1, K)}{px(8, 8, 3, 1, K)}</>}
      {outfit === 'crown' && <>{px(5, 5, 6, 1, '#D4AF6A')}{px(6, 4, 1, 1, '#D4AF6A')}{px(8, 4, 1, 1, '#D4AF6A')}{px(10, 4, 1, 1, '#D4AF6A')}</>}
    </svg>
  );
}

function CharacterFlat({ size = 200, stage = 1, outfit = 'default' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 200 200">
      <ellipse cx="100" cy="180" rx="44" ry="5" fill="#000" opacity="0.07"/>
      {stage >= 1 && (
        <g transform={`translate(100, ${stage >= 2 ? 22 : 44})`}>
          <path d="M0 0 L-18 -14 A18 18 0 010 -28 Z" fill="#6B8068"/>
          <path d="M0 0 L18 -14 A18 18 0 000 -28 Z" fill="#7E9E76"/>
          <line x1="0" y1={stage >= 2 ? -28 : -18} x2="0" y2="6" stroke="#4F6850" strokeWidth="2.5" strokeLinecap="round"/>
        </g>
      )}
      {stage >= 3 && <circle cx="100" cy="20" r="14" fill="#C99A4F" opacity="0.85"/>}
      <circle cx="100" cy={stage > 0 ? 122 : 132} r={stage > 0 ? 48 : 38} fill="#A9C29F"/>
      <path d={`M52 ${stage > 0 ? 122 : 132} A48 48 0 0 1 148 ${stage > 0 ? 122 : 132}`} fill="#C4D9BB"/>
      <circle cx="86" cy={(stage > 0 ? 122 : 132) - 8} r="4" fill="#1F1D1A"/>
      <circle cx="114" cy={(stage > 0 ? 122 : 132) - 8} r="4" fill="#1F1D1A"/>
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

export function Character({ style = 'blob', ...rest }) {
  if (style === 'pixel') return <CharacterPixel {...rest} />;
  if (style === 'flat') return <CharacterFlat {...rest} />;
  return <CharacterBlob {...rest} />;
}
