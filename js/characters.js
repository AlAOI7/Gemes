// =============================================
// SUGARY HERO - Character Definitions (Full Body SVG)
// =============================================

const CHARACTERS = [
  {
    id: 'hero_boy',
    name: 'البطل الأزرق',
    color: '#2255CC',
    bg: 'linear-gradient(135deg,#1a3a8c,#4470dd)',
    svg: `<svg viewBox="0 0 80 130" xmlns="http://www.w3.org/2000/svg">
      <polygon points="42,52 60,50 66,118 38,118" fill="#CC2200"/>
      <rect x="20" y="52" width="40" height="48" rx="10" fill="#2255CC"/>
      <rect x="20" y="92" width="40" height="8" fill="#0A1A6A"/>
      <rect x="34" y="90" width="12" height="12" rx="3" fill="#FFD700"/>
      <text x="40" y="80" text-anchor="middle" font-size="18" fill="#FFD700">★</text>
      <rect x="5" y="52" width="15" height="32" rx="7" fill="#2255CC"/>
      <rect x="60" y="52" width="15" height="32" rx="7" fill="#2255CC"/>
      <ellipse cx="12" cy="88" rx="9" ry="7" fill="#FDBCB4"/>
      <ellipse cx="68" cy="88" rx="9" ry="7" fill="#FDBCB4"/>
      <rect x="22" y="98" width="15" height="28" rx="7" fill="#0A1A6A"/>
      <rect x="43" y="98" width="15" height="28" rx="7" fill="#0A1A6A"/>
      <ellipse cx="29" cy="128" rx="13" ry="6" fill="#111"/>
      <ellipse cx="51" cy="128" rx="13" ry="6" fill="#111"/>
      <rect x="33" y="48" width="14" height="10" rx="5" fill="#FDBCB4"/>
      <circle cx="40" cy="28" r="26" fill="#FDBCB4"/>
      <ellipse cx="40" cy="8" rx="22" ry="13" fill="#5D2E0C"/>
      <rect x="18" y="8" width="44" height="12" fill="#5D2E0C"/>
      <circle cx="30" cy="26" r="7" fill="white"/>
      <circle cx="50" cy="26" r="7" fill="white"/>
      <circle cx="31" cy="27" r="4" fill="#1a0a00"/>
      <circle cx="51" cy="27" r="4" fill="#1a0a00"/>
      <circle cx="33" cy="25" r="1.5" fill="white"/>
      <circle cx="53" cy="25" r="1.5" fill="white"/>
      <path d="M23,18 Q30,14 37,18" stroke="#5D2E0C" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M43,18 Q50,14 57,18" stroke="#5D2E0C" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M31,38 Q40,46 49,38" stroke="#CC5533" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="22" cy="34" rx="5" ry="3" fill="#FFB0A0" opacity="0.6"/>
      <ellipse cx="58" cy="34" rx="5" ry="3" fill="#FFB0A0" opacity="0.6"/>
    </svg>`
  },

  {
    id: 'hero_girl',
    name: 'البطلة الوردية',
    color: '#CC44AA',
    bg: 'linear-gradient(135deg,#8c1a6c,#dd44bb)',
    svg: `<svg viewBox="0 0 80 130" xmlns="http://www.w3.org/2000/svg">
      <polygon points="20,78 60,78 72,128 8,128" fill="#DD44BB"/>
      <rect x="22" y="52" width="36" height="30" rx="10" fill="#FF77CC"/>
      <text x="40" y="74" text-anchor="middle" font-size="14" fill="white">✦</text>
      <rect x="7" y="54" width="15" height="28" rx="7" fill="#FF77CC"/>
      <rect x="58" y="54" width="15" height="28" rx="7" fill="#FF77CC"/>
      <rect x="70" y="42" width="5" height="46" rx="2" fill="#C8A000"/>
      <text x="72" y="42" text-anchor="middle" font-size="16" fill="#FFD700">★</text>
      <circle cx="12" cy="86" r="8" fill="#FDBCB4"/>
      <circle cx="65" cy="82" r="8" fill="#FDBCB4"/>
      <rect x="25" y="108" width="12" height="20" rx="6" fill="#FF77CC"/>
      <rect x="43" y="108" width="12" height="20" rx="6" fill="#FF77CC"/>
      <ellipse cx="31" cy="129" rx="11" ry="5" fill="#FF44AA"/>
      <ellipse cx="49" cy="129" rx="11" ry="5" fill="#FF44AA"/>
      <rect x="33" y="50" width="14" height="8" rx="4" fill="#FDBCB4"/>
      <circle cx="40" cy="27" r="25" fill="#FDBCB4"/>
      <polygon points="22,12 26,2 33,12 40,2 47,12 54,2 58,12" fill="#FFD700"/>
      <rect x="22" y="10" width="36" height="7" rx="3" fill="#FFD700"/>
      <ellipse cx="40" cy="10" rx="5" ry="4" fill="#FF44AA"/>
      <ellipse cx="18" cy="32" rx="9" ry="22" fill="#1a0a00"/>
      <ellipse cx="62" cy="32" rx="9" ry="22" fill="#1a0a00"/>
      <circle cx="19" cy="48" r="4" fill="#FF44AA"/>
      <circle cx="61" cy="48" r="4" fill="#FF44AA"/>
      <circle cx="30" cy="27" r="7" fill="white"/>
      <circle cx="50" cy="27" r="7" fill="white"/>
      <circle cx="31" cy="28" r="4" fill="#6633AA"/>
      <circle cx="51" cy="28" r="4" fill="#6633AA"/>
      <circle cx="33" cy="26" r="1.5" fill="white"/>
      <circle cx="53" cy="26" r="1.5" fill="white"/>
      <path d="M33,37 Q40,44 47,37" stroke="#CC5533" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="22" cy="33" rx="5" ry="3" fill="#FFB0A0" opacity="0.6"/>
      <ellipse cx="58" cy="33" rx="5" ry="3" fill="#FFB0A0" opacity="0.6"/>
    </svg>`
  },

  {
    id: 'astronaut',
    name: 'رائد الفضاء',
    color: '#556699',
    bg: 'linear-gradient(135deg,#000022,#001155)',
    svg: `<svg viewBox="0 0 80 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="48" y="58" width="14" height="35" rx="5" fill="#888"/>
      <rect x="49" y="66" width="12" height="8" rx="3" fill="#446"/>
      <rect x="16" y="52" width="48" height="50" rx="14" fill="#DDDDDD"/>
      <rect x="26" y="60" width="28" height="22" rx="6" fill="#AAAAFF"/>
      <rect x="28" y="63" width="8" height="4" rx="2" fill="#FF4444"/>
      <rect x="38" y="63" width="8" height="4" rx="2" fill="#44FF44"/>
      <rect x="28" y="70" width="18" height="4" rx="2" fill="#FFFFFF"/>
      <rect x="16" y="96" width="48" height="6" fill="#AAAAAA"/>
      <rect x="1" y="52" width="18" height="38" rx="9" fill="#DDDDDD"/>
      <rect x="61" y="52" width="18" height="38" rx="9" fill="#DDDDDD"/>
      <ellipse cx="10" cy="93" rx="9" ry="7" fill="#888"/>
      <ellipse cx="70" cy="93" rx="9" ry="7" fill="#888"/>
      <rect x="18" y="100" width="18" height="26" rx="8" fill="#DDDDDD"/>
      <rect x="44" y="100" width="18" height="26" rx="8" fill="#DDDDDD"/>
      <ellipse cx="27" cy="128" rx="13" ry="6" fill="#555"/>
      <ellipse cx="53" cy="128" rx="13" ry="6" fill="#555"/>
      <circle cx="40" cy="26" r="26" fill="#EEEEEE"/>
      <ellipse cx="40" cy="28" rx="17" ry="15" fill="#223366"/>
      <ellipse cx="33" cy="21" rx="6" ry="4" fill="white" opacity="0.25"/>
      <ellipse cx="36" cy="28" rx="4" ry="3" fill="#FDBCB4" opacity="0.6"/>
      <ellipse cx="46" cy="28" rx="4" ry="3" fill="#FDBCB4" opacity="0.6"/>
      <circle cx="40" cy="26" r="26" fill="none" stroke="#CCCCCC" stroke-width="3"/>
      <text x="22" y="76" font-size="9" fill="#FFCC00">★</text>
      <text x="50" y="76" font-size="9" fill="#FFCC00">★</text>
    </svg>`
  },

  {
    id: 'ninja',
    name: 'النينجا الأسود',
    color: '#CC2200',
    bg: 'linear-gradient(135deg,#0a0a0a,#222244)',
    svg: `<svg viewBox="0 0 80 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="52" width="40" height="50" rx="10" fill="#1a1a1a"/>
      <rect x="20" y="80" width="40" height="6" fill="#CC0000"/>
      <rect x="30" y="76" width="20" height="14" rx="4" fill="#CC0000"/>
      <text x="58" y="80" font-size="18" fill="#AAAAAA">✦</text>
      <rect x="5" y="52" width="15" height="30" rx="7" fill="#1a1a1a"/>
      <rect x="60" y="52" width="15" height="30" rx="7" fill="#1a1a1a"/>
      <circle cx="12" cy="85" r="8" fill="#2a2a2a"/>
      <circle cx="68" cy="85" r="8" fill="#2a2a2a"/>
      <rect x="21" y="100" width="16" height="28" rx="7" fill="#1a1a1a"/>
      <rect x="43" y="100" width="16" height="28" rx="7" fill="#1a1a1a"/>
      <ellipse cx="29" cy="130" rx="12" ry="5" fill="#111"/>
      <ellipse cx="51" cy="130" rx="12" ry="5" fill="#111"/>
      <circle cx="40" cy="27" r="24" fill="#2a2a2a"/>
      <rect x="15" y="24" width="50" height="8" rx="2" fill="#CC0000"/>
      <rect x="15" y="22" width="6" height="14" rx="3" fill="#CC0000"/>
      <rect x="15" y="32" width="50" height="18" rx="5" fill="#111"/>
      <ellipse cx="29" cy="28" rx="7" ry="4.5" fill="#FFFFFF"/>
      <ellipse cx="51" cy="28" rx="7" ry="4.5" fill="#FFFFFF"/>
      <ellipse cx="30" cy="29" rx="4.5" ry="3" fill="#CC0000"/>
      <ellipse cx="52" cy="29" rx="4.5" ry="3" fill="#CC0000"/>
      <circle cx="31" cy="28" r="1.5" fill="white"/>
      <circle cx="53" cy="28" r="1.5" fill="white"/>
      <rect x="33" y="50" width="14" height="8" rx="3" fill="#1a1a1a"/>
    </svg>`
  },

  {
    id: 'knight',
    name: 'فارس الدرع',
    color: '#AAAAAA',
    bg: 'linear-gradient(135deg,#444411,#998822)',
    svg: `<svg viewBox="0 0 80 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="54" width="18" height="26" rx="6" fill="#CC0000"/>
      <rect x="2" y="56" width="14" height="22" rx="5" fill="#884400"/>
      <text x="9" y="72" text-anchor="middle" font-size="12" fill="#FFD700">★</text>
      <rect x="66" y="24" width="5" height="62" rx="2" fill="#CCCCCC"/>
      <rect x="58" y="44" width="22" height="5" rx="2" fill="#FFD700"/>
      <rect x="18" y="52" width="44" height="50" rx="8" fill="#AAAAAA"/>
      <rect x="22" y="56" width="36" height="32" rx="6" fill="#CCCCCC"/>
      <line x1="22" y1="72" x2="58" y2="72" stroke="#999" stroke-width="2"/>
      <text x="40" y="70" text-anchor="middle" font-size="16" fill="#FFD700">⚔</text>
      <rect x="18" y="97" width="44" height="5" fill="#888"/>
      <rect x="34" y="94" width="12" height="11" rx="2" fill="#FFD700"/>
      <rect x="3" y="52" width="15" height="32" rx="8" fill="#AAAAAA"/>
      <rect x="62" y="52" width="15" height="32" rx="8" fill="#AAAAAA"/>
      <rect x="3" y="78" width="15" height="10" rx="5" fill="#888"/>
      <rect x="62" y="78" width="15" height="10" rx="5" fill="#888"/>
      <rect x="19" y="100" width="17" height="28" rx="7" fill="#AAAAAA"/>
      <rect x="44" y="100" width="17" height="28" rx="7" fill="#AAAAAA"/>
      <ellipse cx="28" cy="130" rx="13" ry="5" fill="#555"/>
      <ellipse cx="52" cy="130" rx="13" ry="5" fill="#555"/>
      <rect x="33" y="50" width="14" height="8" rx="3" fill="#AAAAAA"/>
      <path d="M14,22 Q14,3 40,2 Q66,3 66,22 L66,40 Q66,52 40,52 Q14,52 14,40 Z" fill="#AAAAAA"/>
      <rect x="20" y="30" width="40" height="13" rx="4" fill="#223366"/>
      <rect x="24" y="34" width="32" height="5" rx="1" fill="#001133"/>
      <path d="M36,2 Q40,-8 44,2" stroke="#CC0000" stroke-width="4" fill="none"/>
    </svg>`
  },

  {
    id: 'wizard',
    name: 'الساحر العظيم',
    color: '#6633AA',
    bg: 'linear-gradient(135deg,#220044,#6633AA)',
    svg: `<svg viewBox="0 0 80 130" xmlns="http://www.w3.org/2000/svg">
      <polygon points="16,52 64,52 72,128 8,128" fill="#5522AA"/>
      <rect x="18" y="52" width="44" height="50" rx="10" fill="#6633CC"/>
      <text x="28" y="72" font-size="12" fill="#FFD700">✦</text>
      <text x="48" y="86" font-size="12" fill="#FFD700">✦</text>
      <text x="32" y="96" font-size="10" fill="#FFD700">★</text>
      <rect x="18" y="90" width="44" height="8" fill="#440088"/>
      <rect x="3" y="30" width="6" height="92" rx="3" fill="#7a5230"/>
      <circle cx="6" cy="28" r="11" fill="#AA44FF" opacity="0.9"/>
      <circle cx="4" cy="25" r="4" fill="white" opacity="0.35"/>
      <path d="M18,52 L0,76 L8,86 L18,76 Z" fill="#6633CC"/>
      <path d="M62,52 L80,76 L72,86 L62,76 Z" fill="#6633CC"/>
      <circle cx="12" cy="86" r="8" fill="#FDBCB4"/>
      <circle cx="55" cy="80" r="8" fill="#FDBCB4"/>
      <rect x="33" y="50" width="14" height="8" rx="4" fill="#FDBCB4"/>
      <circle cx="40" cy="27" r="22" fill="#FDBCB4"/>
      <path d="M40,0 L16,24 L64,24 Z" fill="#440088"/>
      <rect x="12" y="22" width="56" height="7" rx="4" fill="#5522AA"/>
      <text x="40" y="18" text-anchor="middle" font-size="10" fill="#FFD700">★</text>
      <path d="M28,40 Q32,56 36,70 L44,70 Q48,56 52,40 Q44,35 36,35 Z" fill="white"/>
      <circle cx="30" cy="29" r="6" fill="white"/>
      <circle cx="50" cy="29" r="6" fill="white"/>
      <circle cx="31" cy="30" r="3.5" fill="#333399"/>
      <circle cx="51" cy="30" r="3.5" fill="#333399"/>
      <circle cx="33" cy="29" r="1.5" fill="white"/>
      <circle cx="53" cy="29" r="1.5" fill="white"/>
      <path d="M24,22 Q31,19 38,22" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M42,22 Q49,19 56,22" stroke="white" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`
  },

  {
    id: 'doctor',
    name: 'طبيب الأبطال',
    color: '#00AA66',
    bg: 'linear-gradient(135deg,#004422,#00AA66)',
    svg: `<svg viewBox="0 0 80 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="52" width="52" height="56" rx="10" fill="#FFFFFF"/>
      <rect x="22" y="52" width="36" height="30" rx="8" fill="#00AA66"/>
      <rect x="44" y="58" width="16" height="16" rx="4" fill="white"/>
      <rect x="50" y="60" width="4" height="12" fill="#CC0000"/>
      <rect x="46" y="64" width="12" height="4" fill="#CC0000"/>
      <path d="M30,52 L22,66 L30,72 Z" fill="white"/>
      <path d="M50,52 L58,66 L50,72 Z" fill="white"/>
      <circle cx="40" cy="74" r="2" fill="#DDD"/>
      <circle cx="40" cy="83" r="2" fill="#DDD"/>
      <path d="M24,68 Q16,82 22,92 Q26,100 35,96" stroke="#555" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="36" cy="95" r="6" fill="#888" stroke="#555" stroke-width="2"/>
      <rect x="22" y="74" width="16" height="12" rx="3" fill="#e8f8f0"/>
      <rect x="28" y="70" width="3" height="17" rx="1" fill="#FF4444"/>
      <rect x="4" y="52" width="14" height="36" rx="7" fill="#FFFFFF"/>
      <rect x="62" y="52" width="14" height="36" rx="7" fill="#FFFFFF"/>
      <circle cx="11" cy="91" r="8" fill="#FDBCB4"/>
      <circle cx="69" cy="91" r="8" fill="#FDBCB4"/>
      <rect x="14" y="106" width="52" height="5" fill="#2255CC"/>
      <rect x="20" y="109" width="16" height="19" rx="7" fill="#2255CC"/>
      <rect x="44" y="109" width="16" height="19" rx="7" fill="#2255CC"/>
      <ellipse cx="28" cy="130" rx="12" ry="5" fill="#222"/>
      <ellipse cx="52" cy="130" rx="12" ry="5" fill="#222"/>
      <rect x="33" y="50" width="14" height="8" rx="4" fill="#FDBCB4"/>
      <circle cx="40" cy="27" r="24" fill="#FDBCB4"/>
      <ellipse cx="40" cy="9" rx="20" ry="12" fill="#2d1b0e"/>
      <rect x="20" y="9" width="40" height="10" fill="#2d1b0e"/>
      <circle cx="30" cy="27" r="8" fill="none" stroke="#555" stroke-width="2"/>
      <circle cx="50" cy="27" r="8" fill="none" stroke="#555" stroke-width="2"/>
      <line x1="38" y1="27" x2="42" y2="27" stroke="#555" stroke-width="2"/>
      <circle cx="30" cy="27" r="4" fill="#1a0a00"/>
      <circle cx="50" cy="27" r="4" fill="#1a0a00"/>
      <circle cx="32" cy="26" r="1.5" fill="white"/>
      <circle cx="52" cy="26" r="1.5" fill="white"/>
      <path d="M32,37 Q40,44 48,37" stroke="#CC5533" stroke-width="2" fill="none" stroke-linecap="round"/>
      <ellipse cx="22" cy="33" rx="5" ry="3" fill="#FFB0A0" opacity="0.5"/>
      <ellipse cx="58" cy="33" rx="5" ry="3" fill="#FFB0A0" opacity="0.5"/>
    </svg>`
  },

  {
    id: 'robot',
    name: 'الروبوت الصديق',
    color: '#446688',
    bg: 'linear-gradient(135deg,#112233,#446688)',
    svg: `<svg viewBox="0 0 80 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="37" y="0" width="6" height="12" rx="3" fill="#AAAAAA"/>
      <circle cx="40" cy="0" r="6" fill="#FF4444"/>
      <rect x="14" y="52" width="52" height="52" rx="8" fill="#556677"/>
      <rect x="18" y="56" width="44" height="40" rx="5" fill="#445566"/>
      <rect x="22" y="60" width="36" height="22" rx="4" fill="#001133"/>
      <text x="40" y="76" text-anchor="middle" font-size="22" fill="#FF4444">♥</text>
      <circle cx="28" cy="90" r="4" fill="#FF4444"/>
      <circle cx="40" cy="90" r="4" fill="#44FF44"/>
      <circle cx="52" cy="90" r="4" fill="#FFCC00"/>
      <rect x="25" y="97" width="30" height="4" rx="2" fill="#334"/>
      <rect x="2" y="52" width="14" height="40" rx="5" fill="#556677"/>
      <rect x="64" y="52" width="14" height="40" rx="5" fill="#556677"/>
      <rect x="2" y="68" width="14" height="6" fill="#334"/>
      <rect x="64" y="68" width="14" height="6" fill="#334"/>
      <rect x="0" y="90" width="7" height="12" rx="3" fill="#445"/>
      <rect x="9" y="90" width="7" height="12" rx="3" fill="#445"/>
      <rect x="64" y="90" width="7" height="12" rx="3" fill="#445"/>
      <rect x="73" y="90" width="7" height="12" rx="3" fill="#445"/>
      <rect x="20" y="102" width="16" height="26" rx="5" fill="#556677"/>
      <rect x="44" y="102" width="16" height="26" rx="5" fill="#556677"/>
      <rect x="20" y="114" width="16" height="5" fill="#334"/>
      <rect x="44" y="114" width="16" height="5" fill="#334"/>
      <rect x="14" y="124" width="26" height="8" rx="4" fill="#445"/>
      <rect x="40" y="124" width="26" height="8" rx="4" fill="#445"/>
      <rect x="29" y="44" width="22" height="12" rx="4" fill="#778899"/>
      <rect x="12" y="14" width="56" height="34" rx="8" fill="#778899"/>
      <rect x="16" y="17" width="48" height="28" rx="6" fill="#556677"/>
      <rect x="20" y="21" width="40" height="16" rx="4" fill="#001133"/>
      <circle cx="30" cy="29" r="7" fill="#00CCFF"/>
      <circle cx="50" cy="29" r="7" fill="#00CCFF"/>
      <circle cx="30" cy="29" r="4" fill="#00EEFF"/>
      <circle cx="50" cy="29" r="4" fill="#00EEFF"/>
      <circle cx="28" cy="27" r="1.5" fill="white" opacity="0.8"/>
      <circle cx="48" cy="27" r="1.5" fill="white" opacity="0.8"/>
      <rect x="23" y="39" width="34" height="5" rx="2" fill="#001133"/>
      <rect x="25" y="40" width="5" height="3" rx="1" fill="#00FF00"/>
      <rect x="32" y="40" width="5" height="3" rx="1" fill="#00FF00"/>
      <rect x="39" y="40" width="5" height="3" rx="1" fill="#00FF00"/>
      <rect x="46" y="40" width="5" height="3" rx="1" fill="#00FF00"/>
    </svg>`
  },

  {
    id: 'explorer',
    name: 'المستكشف الشجاع',
    color: '#997722',
    bg: 'linear-gradient(135deg,#3d2800,#997722)',
    svg: `<svg viewBox="0 0 80 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="52" width="15" height="30" rx="7" fill="#5c8a2e"/>
      <rect x="60" y="52" width="15" height="30" rx="7" fill="#5c8a2e"/>
      <circle cx="12" cy="86" r="8" fill="#FDBCB4"/>
      <circle cx="68" cy="86" r="8" fill="#FDBCB4"/>
      <rect x="55" y="44" width="6" height="62" rx="3" fill="#7a5230"/>
      <path d="M40,24 L14,20 Q12,32 18,44 L40,46 L62,44 Q68,32 66,20 Z" fill="#CC9922"/>
      <rect x="10" y="19" width="60" height="8" rx="4" fill="#AA7700"/>
      <text x="40" y="26" text-anchor="middle" font-size="9" fill="#FFD700">⚡ مستكشف ⚡</text>
      <rect x="20" y="52" width="40" height="48" rx="10" fill="#5c8a2e"/>
      <rect x="22" y="60" width="36" height="20" rx="6" fill="#4a7a22"/>
      <rect x="18" y="94" width="44" height="6" fill="#8B6914"/>
      <rect x="34" y="92" width="12" height="10" rx="3" fill="#CC9922"/>
      <rect x="46" y="58" width="20" height="24" rx="5" fill="#8B6914"/>
      <rect x="47" y="59" width="18" height="22" rx="4" fill="#7a5230"/>
      <circle cx="56" cy="70" r="5" fill="#5c8a2e"/>
      <rect x="21" y="98" width="16" height="28" rx="7" fill="#4a6e3f"/>
      <rect x="43" y="98" width="16" height="28" rx="7" fill="#4a6e3f"/>
      <ellipse cx="29" cy="128" rx="13" ry="6" fill="#5D3A1A"/>
      <ellipse cx="51" cy="128" rx="13" ry="6" fill="#5D3A1A"/>
      <rect x="33" y="50" width="14" height="8" rx="4" fill="#FDBCB4"/>
      <circle cx="40" cy="28" r="24" fill="#FDBCB4"/>
      <path d="M23,20 Q30,16 37,20" stroke="#5D2E0C" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M43,20 Q50,16 57,20" stroke="#5D2E0C" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <circle cx="30" cy="28" r="7" fill="white"/>
      <circle cx="50" cy="28" r="7" fill="white"/>
      <circle cx="31" cy="29" r="4" fill="#2d5a00"/>
      <circle cx="51" cy="29" r="4" fill="#2d5a00"/>
      <circle cx="33" cy="27" r="1.5" fill="white"/>
      <circle cx="53" cy="27" r="1.5" fill="white"/>
      <path d="M31,38 Q40,46 49,38" stroke="#CC5533" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="22" cy="34" rx="5" ry="3" fill="#FFB0A0" opacity="0.6"/>
      <ellipse cx="58" cy="34" rx="5" ry="3" fill="#FFB0A0" opacity="0.6"/>
    </svg>`
  },

  {
    id: 'dragon',
    name: 'تنين النار',
    color: '#228844',
    bg: 'linear-gradient(135deg,#003311,#228844)',
    svg: `<svg viewBox="0 0 80 130" xmlns="http://www.w3.org/2000/svg">
      <path d="M60,60 Q80,50 78,75 Q76,88 60,85 Z" fill="#33AA55"/>
      <path d="M62,68 Q75,62 74,78 Q72,86 62,82" fill="#44CC66" opacity="0.5"/>
      <path d="M20,60 Q0,50 2,75 Q4,88 20,85 Z" fill="#33AA55"/>
      <path d="M18,68 Q5,62 6,78 Q8,86 18,82" fill="#44CC66" opacity="0.5"/>
      <rect x="18" y="52" width="44" height="50" rx="12" fill="#33AA55"/>
      <path d="M18,72 Q10,66 8,80 Q7,88 18,90" fill="#33AA55"/>
      <path d="M62,72 Q70,66 72,80 Q73,88 62,90" fill="#33AA55"/>
      <path d="M25,102 L20,118 L30,108 Z" fill="#228844"/>
      <path d="M55,102 L60,118 L50,108 Z" fill="#228844"/>
      <rect x="24" y="98" width="14" height="30" rx="7" fill="#33AA55"/>
      <rect x="42" y="98" width="14" height="30" rx="7" fill="#33AA55"/>
      <ellipse cx="31" cy="130" rx="12" ry="5" fill="#1a6633"/>
      <ellipse cx="49" cy="130" rx="12" ry="5" fill="#1a6633"/>
      <ellipse cx="30" cy="64" rx="5" ry="4" fill="#66DD77" opacity="0.5"/>
      <ellipse cx="50" cy="64" rx="5" ry="4" fill="#66DD77" opacity="0.5"/>
      <ellipse cx="40" cy="70" rx="4" ry="3" fill="#66DD77" opacity="0.4"/>
      <rect x="33" y="48" width="14" height="10" rx="5" fill="#33AA55"/>
      <circle cx="40" cy="28" r="26" fill="#33AA55"/>
      <circle cx="28" cy="6" r="8" fill="#228844"/>
      <circle cx="52" cy="6" r="8" fill="#228844"/>
      <circle cx="28" cy="9" r="4" fill="#FF8800"/>
      <circle cx="52" cy="9" r="4" fill="#FF8800"/>
      <circle cx="30" cy="27" r="8" fill="#FFDD00"/>
      <circle cx="50" cy="27" r="8" fill="#FFDD00"/>
      <circle cx="31" cy="28" r="5" fill="#FF8800"/>
      <circle cx="51" cy="28" r="5" fill="#FF8800"/>
      <circle cx="30" cy="27" r="2" fill="#1a0a00"/>
      <circle cx="50" cy="27" r="2" fill="#1a0a00"/>
      <circle cx="31" cy="26" r="1" fill="white"/>
      <circle cx="51" cy="26" r="1" fill="white"/>
      <path d="M30,38 Q40,46 50,38 Q46,44 40,46 Q34,44 30,38 Z" fill="#FF6600"/>
      <path d="M35,42 L40,56 L45,42 Z" fill="#FF4400" opacity="0.8"/>
    </svg>`
  }
];

function getCharacterById(id) {
  return CHARACTERS.find(c => c.id === id) || CHARACTERS[0];
}

function getCharacterSVG(id) {
  return getCharacterById(id).svg;
}

function getCharacterName(id) {
  return getCharacterById(id).name;
}
