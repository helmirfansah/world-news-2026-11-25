// Original editorial SVG illustrations and world map for Wednesday 25 November 2026.

export function getLeadSvg(key) {
  if (key === 'tariffs') {
    return `<svg viewBox="0 0 320 92" width="100%" height="92" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="92" fill="#e6edf2"/>
      <rect y="64" width="320" height="28" fill="#2c5b7c"/>
      <path d="M0 74 Q40 69 80 74 T160 74 T240 74 T320 74" fill="none" stroke="#6aa0c4" stroke-width="1.5"/>
      <!-- Container ship hull -->
      <path d="M26 52 L214 52 L202 72 L36 72 Z" fill="#1b2b3a"/>
      <rect x="34" y="65" width="170" height="6" fill="#b8332a"/>
      <!-- Bridge -->
      <rect x="176" y="24" width="24" height="28" fill="#f5efe3" stroke="#1b2b3a" stroke-width="1.5"/>
      <rect x="180" y="29" width="16" height="6" fill="#26537a"/>
      <!-- Containers with tariff labels -->
      <rect x="44" y="34" width="42" height="18" fill="#b8332a" stroke="#1b2b3a" stroke-width="1"/>
      <text x="65" y="46" text-anchor="middle" fill="#fff" font-family="Segoe UI,sans-serif" font-size="8" font-weight="800">CN 20%</text>
      <rect x="88" y="34" width="42" height="18" fill="#26537a" stroke="#1b2b3a" stroke-width="1"/>
      <text x="109" y="46" text-anchor="middle" fill="#fff" font-family="Segoe UI,sans-serif" font-size="8" font-weight="800">EU 15%</text>
      <rect x="132" y="34" width="42" height="18" fill="#c58826" stroke="#1b2b3a" stroke-width="1"/>
      <text x="153" y="46" text-anchor="middle" fill="#fff" font-family="Segoe UI,sans-serif" font-size="8" font-weight="800">VN 35%</text>
      <rect x="64" y="16" width="42" height="18" fill="#2c7356" stroke="#1b2b3a" stroke-width="1"/>
      <text x="85" y="28" text-anchor="middle" fill="#fff" font-family="Segoe UI,sans-serif" font-size="8" font-weight="800">IN 25%</text>
      <rect x="108" y="16" width="42" height="18" fill="#4c5f82" stroke="#1b2b3a" stroke-width="1"/>
      <text x="129" y="28" text-anchor="middle" fill="#fff" font-family="Segoe UI,sans-serif" font-size="8" font-weight="800">JP 15%</text>
      <!-- Callout seal -->
      <circle cx="268" cy="40" r="30" fill="#a8322a" stroke="#f6f2e8" stroke-width="2.5"/>
      <text x="268" y="33" text-anchor="middle" fill="#ffd9c9" font-family="Segoe UI,sans-serif" font-size="7.5" font-weight="700">SEC. 301</text>
      <text x="268" y="48" text-anchor="middle" fill="#ffffff" font-family="Segoe UI,sans-serif" font-size="14" font-weight="900">14</text>
      <text x="268" y="59" text-anchor="middle" fill="#ffd9c9" font-family="Segoe UI,sans-serif" font-size="6.8" font-weight="700">ECONOMIES</text>
    </svg>`;
  }

  if (key === 'kospi') {
    return `<svg viewBox="0 0 320 92" width="100%" height="92" xmlns="http://www.w3.org/2000/svg">
      <rect width="320" height="92" fill="#16212c"/>
      <!-- Subtle grid lines -->
      <line x1="16" y1="24" x2="188" y2="24" stroke="#283a4c" stroke-width="1"/>
      <line x1="16" y1="48" x2="188" y2="48" stroke="#283a4c" stroke-width="1"/>
      <line x1="16" y1="72" x2="188" y2="72" stroke="#283a4c" stroke-width="1"/>
      <!-- AI Chip motif behind chart -->
      <rect x="28" y="22" width="38" height="38" rx="3" fill="#213447" stroke="#53728f" stroke-width="1.5"/>
      <text x="47" y="45" text-anchor="middle" fill="#89aec9" font-family="Consolas,monospace" font-size="13" font-weight="700">AI</text>
      <!-- Plunging stock line -->
      <polyline points="18,22 52,28 84,25 114,44 146,56 184,78" fill="none" stroke="#e0483a" stroke-width="3.5" stroke-linejoin="round"/>
      <polygon points="184,78 175,75 182,68" fill="#e0483a"/>
      <!-- Scoreboard right -->
      <rect x="196" y="10" width="114" height="72" rx="3" fill="#0f171f" stroke="#31475c" stroke-width="1"/>
      <text x="204" y="26" fill="#d8e3ec" font-family="Consolas,monospace" font-size="9.5" font-weight="700">KOSPI</text>
      <text x="303" y="26" text-anchor="end" fill="#ff6b5e" font-family="Consolas,monospace" font-size="10.5" font-weight="800">−6.2%</text>
      <text x="204" y="43" fill="#b4c6d6" font-family="Consolas,monospace" font-size="9" font-weight="700">SK HYNIX</text>
      <text x="303" y="43" text-anchor="end" fill="#ff6b5e" font-family="Consolas,monospace" font-size="10" font-weight="800">−11.1%</text>
      <text x="204" y="60" fill="#b4c6d6" font-family="Consolas,monospace" font-size="9" font-weight="700">SAMSUNG</text>
      <text x="303" y="60" text-anchor="end" fill="#ff6b5e" font-family="Consolas,monospace" font-size="10" font-weight="800">−9.9%</text>
      <text x="204" y="75" fill="#9eb2c4" font-family="Consolas,monospace" font-size="8.5" font-weight="700">TAIEX</text>
      <text x="303" y="75" text-anchor="end" fill="#f3a656" font-family="Consolas,monospace" font-size="9.5" font-weight="800">−4.8%</text>
    </svg>`;
  }

  return `<svg viewBox="0 0 320 92" width="100%" height="92" xmlns="http://www.w3.org/2000/svg">
    <rect width="320" height="92" fill="#0d192b"/>
    <!-- Earth limb -->
    <ellipse cx="160" cy="118" rx="180" ry="44" fill="#1e5c8a" stroke="#6cc2ef" stroke-width="2"/>
    <!-- Stars -->
    <circle cx="32" cy="18" r="1.3" fill="#fff"/><circle cx="78" cy="12" r="1" fill="#cde8ff"/>
    <circle cx="274" cy="16" r="1.4" fill="#fff"/><circle cx="236" cy="24" r="1" fill="#cde8ff"/>
    <!-- Tiangong station modules -->
    <rect x="132" y="34" width="66" height="14" rx="4" fill="#e8eef3" stroke="#24384d" stroke-width="1.2"/>
    <rect x="114" y="37" width="18" height="8" rx="2" fill="#c9d6e2"/>
    <!-- Solar arrays -->
    <rect x="138" y="10" width="16" height="22" fill="#2c6eb0" stroke="#7fb7e8" stroke-width="1"/>
    <rect x="138" y="50" width="16" height="22" fill="#2c6eb0" stroke="#7fb7e8" stroke-width="1"/>
    <rect x="172" y="10" width="16" height="22" fill="#2c6eb0" stroke="#7fb7e8" stroke-width="1"/>
    <rect x="172" y="50" width="16" height="22" fill="#2c6eb0" stroke="#7fb7e8" stroke-width="1"/>
    <!-- Shenzhou-24 docking capsule -->
    <polygon points="88,41 112,35 112,47" fill="#f3b84b" stroke="#1b2b3a" stroke-width="1"/>
    <rect x="72" y="36" width="16" height="10" rx="2" fill="#f5efe3"/>
    <!-- Pakistan & China flag badges -->
    <rect x="218" y="20" width="26" height="16" fill="#0b6623" stroke="#fff" stroke-width="0.8"/>
    <rect x="218" y="20" width="7" height="16" fill="#ffffff"/>
    <circle cx="234" cy="28" r="4" fill="#ffffff"/><circle cx="235.6" cy="27.2" r="3.2" fill="#0b6623"/>
    <rect x="250" y="20" width="26" height="16" fill="#c92a2a" stroke="#fff" stroke-width="0.8"/>
    <circle cx="256" cy="25" r="2.2" fill="#ffd43b"/>
    <text x="247" y="49" text-anchor="middle" fill="#d9e8f5" font-family="Segoe UI,sans-serif" font-size="8" font-weight="800">SHENZHOU-24</text>
    <text x="247" y="60" text-anchor="middle" fill="#82c0e8" font-family="Segoe UI,sans-serif" font-size="7.5" font-weight="700">TIANGONG</text>
  </svg>`;
}

export function getMiniSvg(key) {
  const scenes = {
    ofgem: `<rect width="190" height="62" fill="#dfe8ef"/>
      <rect x="14" y="6" width="74" height="34" fill="#fffdf7" stroke="#26537a" stroke-width="1.5"/>
      <text x="51" y="17" text-anchor="middle" fill="#4f6070" font-family="Segoe UI,sans-serif" font-size="7" font-weight="700">ENERGY BILL</text>
      <text x="51" y="34" text-anchor="middle" fill="#b8332a" font-family="Segoe UI,sans-serif" font-size="13.5" font-weight="900">£2,166</text>
      <path d="M104 46 L134 28 L154 34 L176 12" fill="none" stroke="#b8332a" stroke-width="3.5"/>
      <polygon points="176,12 167,13 174,20" fill="#b8332a"/>`,
    cairo: `<rect width="190" height="62" fill="#e8dccb"/>
      <rect y="42" width="190" height="20" fill="#4b4f54"/>
      <rect x="66" y="31" width="48" height="13" rx="5" fill="#7d3b4d"/>
      <path d="M84 30 Q94 8 106 18 Q116 6 128 28 Z" fill="#e86a2c"/>
      <path d="M74 22 Q84 3 104 10 Q116 2 132 16" fill="none" stroke="#3c3a3a" stroke-width="6" opacity="0.7"/>`,
    solomons: `<rect width="190" height="62" fill="#d7ecf4"/>
      <rect y="40" width="190" height="22" fill="#25678c"/>
      <path d="M18 40 Q48 24 76 40 Z" fill="#2c7356"/>
      <rect x="104" y="10" width="70" height="26" fill="#fffdf7" stroke="#1f3a52" stroke-width="1.2"/>
      <text x="139" y="21" text-anchor="middle" fill="#1f3a52" font-family="Segoe UI,sans-serif" font-size="8" font-weight="800">AU · SB</text>
      <text x="139" y="32" text-anchor="middle" fill="#2c7356" font-family="Segoe UI,sans-serif" font-size="7.5" font-weight="800">TREATY</text>`,
    bogor: `<rect width="190" height="62" fill="#d6e2cf"/>
      <rect y="22" width="190" height="40" fill="#7b5c3e"/>
      <rect x="74" y="18" width="42" height="44" fill="#2c5b7c"/>
      <path d="M74 28 Q95 24 116 28 L116 62 L74 62 Z" fill="#1e4561"/>
      <line x1="74" y1="18" x2="74" y2="62" stroke="#3c2a1a" stroke-width="3"/>
      <line x1="116" y1="18" x2="116" y2="62" stroke="#3c2a1a" stroke-width="3"/>`,
    dhaka: `<rect width="190" height="62" fill="#e4ece6"/>
      <rect x="16" y="7" width="66" height="28" fill="#2c7356" rx="2"/>
      <text x="49" y="25" text-anchor="middle" fill="#fff" font-family="Segoe UI,sans-serif" font-size="10.5" font-weight="800">৳17,000</text>
      <path d="M114 48 L114 14" stroke="#2c7356" stroke-width="5"/>
      <polygon points="114,8 103,20 125,20" fill="#2c7356"/>
      <text x="154" y="34" text-anchor="middle" fill="#1c4d38" font-family="Segoe UI,sans-serif" font-size="12" font-weight="900">+36%</text>`,
    capetown: `<rect width="190" height="62" fill="#ede5d4"/>
      <polygon points="24,18 96,18 60,6" fill="#4f545c"/>
      <rect x="30" y="18" width="10" height="24" fill="#9a9386"/><rect x="55" y="18" width="10" height="24" fill="#9a9386"/><rect x="80" y="18" width="10" height="24" fill="#9a9386"/>
      <rect x="22" y="42" width="76" height="5" fill="#4f545c"/>
      <circle cx="144" cy="30" r="17" fill="#2c7356"/>
      <polyline points="136,30 142,36 153,24" fill="none" stroke="#fff" stroke-width="3"/>`,
    jerusalem: `<rect width="190" height="62" fill="#ede4d5"/>
      <rect x="30" y="34" width="58" height="10" rx="2" fill="#8b5a2b"/>
      <rect x="52" y="10" width="24" height="14" rx="2" transform="rotate(-22 64 17)" fill="#704214"/>
      <line x1="66" y1="20" x2="96" y2="38" stroke="#704214" stroke-width="5"/>
      <rect x="114" y="14" width="60" height="28" fill="#fffdf7" stroke="#7d3b4d" stroke-width="1.5"/>
      <text x="144" y="31" text-anchor="middle" fill="#7d3b4d" font-family="Segoe UI,sans-serif" font-size="9.5" font-weight="800">RULING</text>`,
    ukraine: `<rect width="190" height="62" fill="#202e3d"/>
      <path d="M24 54 L36 16 L54 16 L66 54 Z" fill="#6f7e8c"/>
      <path d="M74 54 L86 16 L104 16 L116 54 Z" fill="#5e6d7a"/>
      <polygon points="146,10 132,32 144,32 136,52 162,26 149,26" fill="#f3b84b"/>`,
    hodeidah: `<rect width="190" height="62" fill="#e9dcc8"/>
      <rect y="42" width="190" height="20" fill="#2c5b7c"/>
      <line x1="40" y1="42" x2="40" y2="12" stroke="#2c3e50" stroke-width="3"/>
      <line x1="40" y1="14" x2="72" y2="20" stroke="#2c3e50" stroke-width="2.5"/>
      <path d="M102 42 Q114 10 132 24 Q142 10 154 42 Z" fill="#d9532f"/>`,
    cartagena: `<rect width="190" height="62" fill="#e5ecee"/>
      <rect x="26" y="16" width="94" height="30" fill="#fffdf7" stroke="#2c3e50" stroke-width="1.5"/>
      <rect x="26" y="10" width="94" height="9" fill="#d4a017"/>
      <text x="73" y="35" text-anchor="middle" fill="#2c3e50" font-family="Segoe UI,sans-serif" font-size="9.5" font-weight="900">ÉXITO</text>
      <circle cx="152" cy="30" r="16" fill="#26537a"/>
      <text x="152" y="34" text-anchor="middle" fill="#fff" font-family="Segoe UI,sans-serif" font-size="8.5" font-weight="800">FREE</text>`,
  };
  return `<svg viewBox="0 0 190 62" width="100%" height="62" xmlns="http://www.w3.org/2000/svg">${scenes[key] ?? ''}</svg>`;
}

export function getWorldMapSvg(stories, regionColorMap) {
  // Clean original stylized world map (320x145) with numbered story pins 1-13
  const pins = stories
    .map((s) => {
      const [cx, cy] = s.mapPos;
      const col = regionColorMap[s.region] ?? '#1a222b';
      return `<g>
        <circle cx="${cx}" cy="${cy}" r="6.4" fill="${col}" stroke="#fff" stroke-width="1.1"/>
        <text x="${cx}" y="${cy + 2.6}" text-anchor="middle" fill="#fff" font-family="Segoe UI,sans-serif" font-size="7.2" font-weight="800">${s.num}</text>
      </g>`;
    })
    .join('');

  return `<svg viewBox="0 0 310 142" width="100%" height="142" xmlns="http://www.w3.org/2000/svg">
    <rect width="310" height="142" fill="#e5edf1" rx="2"/>
    <!-- Equator & grid -->
    <line x1="0" y1="78" x2="310" y2="78" stroke="#c8d6de" stroke-width="0.8" stroke-dasharray="3,3"/>
    <!-- Stylized continents -->
    <path d="M22,26 L76,22 L106,36 L98,58 L78,66 L64,74 L56,64 L36,52 Z" fill="#c7bfb0" stroke="#9d9586" stroke-width="0.7"/>
    <path d="M84,74 L106,76 L118,96 L104,126 L92,132 L86,108 L80,90 Z" fill="#c7bfb0" stroke="#9d9586" stroke-width="0.7"/>
    <path d="M138,26 L180,22 L192,46 L170,54 L144,52 L136,40 Z" fill="#c7bfb0" stroke="#9d9586" stroke-width="0.7"/>
    <path d="M140,56 L176,56 L186,74 L178,108 L164,116 L154,96 L142,80 Z" fill="#c7bfb0" stroke="#9d9586" stroke-width="0.7"/>
    <path d="M180,30 L264,26 L276,52 L254,74 L224,78 L200,66 L184,56 Z" fill="#c7bfb0" stroke="#9d9586" stroke-width="0.7"/>
    <path d="M236,84 L264,86 L270,94 L240,94 Z" fill="#c7bfb0" stroke="#9d9586" stroke-width="0.7"/>
    <path d="M244,102 L276,100 L282,120 L254,124 L244,114 Z" fill="#c7bfb0" stroke="#9d9586" stroke-width="0.7"/>
    ${pins}
  </svg>`;
}
