// Generates restrained, formal SVG illustration data URIs for sample complaints
export function getCategoryArtwork(category, label = '') {
  const configs = {
    Pothole: {
      bg1: '#142B4A',
      bg2: '#1C3A62',
      shape: `<path d="M90 215 Q160 155 240 162 Q330 168 380 210 Q320 258 210 256 Q125 254 90 215 Z" fill="#0F223B" stroke="#92B8E0" stroke-width="2.5"/><path d="M130 212 Q185 182 255 186 Q312 190 340 212" fill="none" stroke="#C6DAF0" stroke-width="1.8" stroke-dasharray="6 6"/><circle cx="235" cy="120" r="24" fill="none" stroke="#CBD5E1" stroke-width="3"/><path d="M235 107v16M235 129v2" stroke="#E2E8F0" stroke-width="3" stroke-linecap="round"/>`,
      tag: 'ROAD SURFACE REPORT',
    },
    'Garbage Overflow': {
      bg1: '#142B4A',
      bg2: '#254A7B',
      shape: `<rect x="175" y="130" width="130" height="125" rx="10" fill="#0F223B" stroke="#92B8E0" stroke-width="2.5"/><rect x="162" y="110" width="156" height="22" rx="5" fill="#2563A6"/><line x1="210" y1="158" x2="210" y2="232" stroke="#92B8E0" stroke-width="2.5" stroke-linecap="round"/><line x1="240" y1="158" x2="240" y2="232" stroke="#92B8E0" stroke-width="2.5" stroke-linecap="round"/><line x1="270" y1="158" x2="270" y2="232" stroke="#92B8E0" stroke-width="2.5" stroke-linecap="round"/>`,
      tag: 'SANITATION REPORT',
    },
    'Broken Streetlight': {
      bg1: '#0F223B',
      bg2: '#1C3A62',
      shape: `<path d="M180 262 L180 112 Q180 90 205 90 L282 90" fill="none" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/><rect x="262" y="96" width="44" height="14" rx="4" fill="#142B4A" stroke="#92B8E0" stroke-width="2"/><polygon points="266,110 302,110 338,258 230,258" fill="#E2E8F0" opacity="0.1"/>`,
      tag: 'LIGHTING OUTAGE',
    },
    'Water Leakage': {
      bg1: '#142B4A',
      bg2: '#1D4E85',
      shape: `<rect x="110" y="138" width="260" height="30" rx="6" fill="#0F223B" stroke="#92B8E0" stroke-width="2.5"/><path d="M240 172 Q274 214 240 242 Q206 214 240 172 Z" fill="#5A90CB"/><path d="M186 248 Q240 262 294 248" fill="none" stroke="#C6DAF0" stroke-width="2.5" stroke-linecap="round"/>`,
      tag: 'PIPELINE LEAK',
    },
    'Damaged Road': {
      bg1: '#142B4A',
      bg2: '#254A7B',
      shape: `<polygon points="150,260 205,95 275,95 330,260" fill="#0F223B" stroke="#92B8E0" stroke-width="2.5"/><path d="M240 105 L240 140 M240 165 L240 200 M240 225 L240 250" stroke="#E2E8F0" stroke-width="3.5" stroke-dasharray="10 10"/><path d="M185 190 L220 175 L252 204 L290 185" fill="none" stroke="#CBD5E1" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
      tag: 'INFRASTRUCTURE ISSUE',
    },
    'Drainage Issue': {
      bg1: '#0F223B',
      bg2: '#254A7B',
      shape: `<rect x="145" y="135" width="190" height="110" rx="10" fill="#142B4A" stroke="#92B8E0" stroke-width="2.5"/><line x1="175" y1="150" x2="175" y2="230" stroke="#C6DAF0" stroke-width="4" stroke-linecap="round"/><line x1="218" y1="150" x2="218" y2="230" stroke="#C6DAF0" stroke-width="4" stroke-linecap="round"/><line x1="262" y1="150" x2="262" y2="230" stroke="#C6DAF0" stroke-width="4" stroke-linecap="round"/><line x1="305" y1="150" x2="305" y2="230" stroke="#C6DAF0" stroke-width="4" stroke-linecap="round"/>`,
      tag: 'DRAINAGE REPORT',
    },
  };

  const cfg = configs[category] || configs.Pothole;
  const caption = (label || category || 'Kolkata Report').replace(/[<>&"']/g, '').slice(0, 42);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" viewBox="0 0 480 320">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${cfg.bg1}"/>
        <stop offset="100%" stop-color="${cfg.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="480" height="320" fill="url(#g)"/>
    <g opacity="0.1">
      <path d="M0 64h480M0 128h480M0 192h480M0 256h480M80 0v320M160 0v320M240 0v320M320 0v320M400 0v320" stroke="#FFFFFF" stroke-width="1"/>
    </g>
    ${cfg.shape}
    <rect x="24" y="24" width="176" height="26" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.25)"/>
    <text x="112" y="41" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="10.5" font-weight="600" letter-spacing="1.1" fill="#E2E8F0">${cfg.tag}</text>
    <text x="24" y="294" font-family="Inter,Arial,sans-serif" font-size="12.5" font-weight="500" fill="rgba(255,255,255,0.82)">${caption}</text>
    <text x="456" y="294" text-anchor="end" font-family="monospace" font-size="10.5" fill="rgba(226,232,240,0.65)">DEMO VISUAL</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
