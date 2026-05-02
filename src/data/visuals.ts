import type { AstronomyTerm, Category } from '../types';

export type VisualAsset = {
  title: string;
  imageUrl: string;
  sourceUrl?: string;
  credit: string;
  alt: string;
};

export const categoryVisuals: Record<Category, VisualAsset> = {
  '태양계와 천체': {
    title: '태양계 실제 색상 몽타주',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Solar_System_true_color_(planets_and_their_moons).jpg?width=1400',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Solar_System_true_color_(planets_and_their_moons).jpg',
    credit: 'CactiStaccingCrane, NASA, ESA, ISRO 외 / CC BY-SA 4.0',
    alt: '태양계 행성과 위성들이 실제 색상에 가깝게 배열된 몽타주',
  },
  '별과 항성진화': {
    title: '별 탄생 영역 S106',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Star-forming_region_S106_(captured_by_the_Hubble_Space_Telescope).jpg?width=1400',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Star-forming_region_S106_(captured_by_the_Hubble_Space_Telescope).jpg',
    credit: 'NASA, ESA, Hubble Heritage Team, Subaru Telescope',
    alt: '푸른 날개 모양의 가스가 펼쳐진 별 탄생 영역 S106',
  },
  '은하와 성간물질': {
    title: '허블 울트라 딥 필드',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/Hubble_ultra_deep_field.jpg?width=1400',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Hubble_ultra_deep_field.jpg',
    credit: 'NASA, ESA, S. Beckwith and the HUDF Team',
    alt: '수많은 먼 은하들이 빽빽하게 보이는 허블 울트라 딥 필드',
  },
  우주론: {
    title: 'WMAP 우주배경복사 지도',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/WMAP_2012.png?width=1400',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:WMAP_2012.png',
    credit: 'NASA / WMAP Science Team',
    alt: '초기 우주의 미세한 온도 요동을 색으로 나타낸 우주배경복사 전천 지도',
  },
  관측천문학: {
    title: 'ESO 파라날 천문대 VLT',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/The_Very_Large_Telescope.jpg?width=1400',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:The_Very_Large_Telescope.jpg',
    credit: 'Brigitte Bailleul / ESO / CC BY 4.0',
    alt: '산 정상의 Very Large Telescope 관측 시설',
  },
  '천체물리 기본 개념': {
    title: '말굽형 아인슈타인 고리',
    imageUrl:
      'https://commons.wikimedia.org/wiki/Special:FilePath/A_Horseshoe_Einstein_Ring_from_Hubble.JPG?width=1400',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:A_Horseshoe_Einstein_Ring_from_Hubble.JPG',
    credit: 'ESA/Hubble & NASA, derivative Bulwersator',
    alt: '중력렌즈 효과로 푸른 고리처럼 왜곡된 배경 은하',
  },
};

const namedVisuals = {
  solarSystem: categoryVisuals['태양계와 천체'],
  starBirth: categoryVisuals['별과 항성진화'],
  deepField: categoryVisuals['은하와 성간물질'],
  cmb: categoryVisuals.우주론,
  observatory: categoryVisuals.관측천문학,
  lensing: categoryVisuals['천체물리 기본 개념'],
} as const;

const directTermVisuals: Record<string, VisualAsset> = {
  planet: namedVisuals.solarSystem,
  'dwarf-planet': namedVisuals.solarSystem,
  asteroid: namedVisuals.solarSystem,
  comet: namedVisuals.solarSystem,
  'kuiper-belt': namedVisuals.solarSystem,
  'oort-cloud': namedVisuals.solarSystem,
  meteoroid: namedVisuals.solarSystem,
  exoplanet: namedVisuals.solarSystem,
  moon: namedVisuals.solarSystem,
  'extra-moon': namedVisuals.solarSystem,
  protostar: namedVisuals.starBirth,
  'stellar-nursery': namedVisuals.starBirth,
  'extra-stellar-nursery': namedVisuals.starBirth,
  nebula: namedVisuals.starBirth,
  'molecular-cloud': namedVisuals.starBirth,
  'hii-region': namedVisuals.starBirth,
  'planetary-nebula': namedVisuals.starBirth,
  galaxy: namedVisuals.deepField,
  'milky-way': namedVisuals.deepField,
  'spiral-galaxy': namedVisuals.deepField,
  'elliptical-galaxy': namedVisuals.deepField,
  'irregular-galaxy': namedVisuals.deepField,
  quasar: namedVisuals.deepField,
  'active-galactic-nucleus': namedVisuals.deepField,
  'cosmic-microwave-background': namedVisuals.cmb,
  'extra-b-mode-polarization': namedVisuals.cmb,
  'extra-tensor-mode': namedVisuals.cmb,
  'extra-reionization': namedVisuals.cmb,
  'radio-telescope': namedVisuals.observatory,
  telescope: namedVisuals.observatory,
  'space-telescope': namedVisuals.observatory,
  interferometry: namedVisuals.observatory,
  'sky-survey': namedVisuals.observatory,
  'gravitational-lensing': namedVisuals.lensing,
  'weak-lensing': namedVisuals.lensing,
  'strong-lensing': namedVisuals.lensing,
  'extra-weak-lensing': namedVisuals.lensing,
  'extra-strong-lensing': namedVisuals.lensing,
};

const themePalette = {
  orbit: ['#101820', '#e2b447', '#5c6fb0'],
  spectrum: ['#11131a', '#d85c45', '#1f7a6d'],
  blackHole: ['#09090d', '#f4c95d', '#7f5a92'],
  hr: ['#111820', '#d85c45', '#4f82c0'],
  web: ['#101820', '#7f5a92', '#1f7a6d'],
  telescope: ['#121718', '#8fa5b1', '#e2b447'],
  wave: ['#101820', '#5c6fb0', '#d85c45'],
  plasma: ['#101318', '#1f7a6d', '#d85c45'],
  transit: ['#101820', '#e2b447', '#1f7a6d'],
  default: ['#171915', '#5f7f3c', '#e2b447'],
} as const;

function escapeSvgText(value: string) {
  return value
    .split('&')
    .join('&amp;')
    .split('<')
    .join('&lt;')
    .split('>')
    .join('&gt;')
    .split('"')
    .join('&quot;');
}

function termTheme(term: AstronomyTerm) {
  const text = `${term.id} ${term.enName} ${term.koName} ${term.tags.join(' ')}`.toLowerCase();

  if (text.includes('redshift') || text.includes('doppler') || text.includes('spectrum') || text.includes('line')) {
    return 'spectrum';
  }

  if (text.includes('black-hole') || text.includes('event-horizon') || text.includes('schwarzschild') || text.includes('ergosphere')) {
    return 'blackHole';
  }

  if (text.includes('orbit') || text.includes('resonance') || text.includes('lagrange') || text.includes('tidal') || text.includes('roche') || text.includes('hill')) {
    return 'orbit';
  }

  if (text.includes('hertzsprung') || text.includes('main-sequence') || text.includes('giant') || text.includes('dwarf') || text.includes('stellar')) {
    return 'hr';
  }

  if (text.includes('cosmic-web') || text.includes('cluster') || text.includes('filament') || text.includes('void') || text.includes('galaxy')) {
    return 'web';
  }

  if (text.includes('telescope') || text.includes('ccd') || text.includes('photometry') || text.includes('survey') || text.includes('seeing')) {
    return 'telescope';
  }

  if (text.includes('transit') || text.includes('exoplanet') || text.includes('radial-velocity')) {
    return 'transit';
  }

  if (text.includes('wave') || text.includes('gravitational-wave') || text.includes('chirp')) {
    return 'wave';
  }

  if (text.includes('plasma') || text.includes('magnetic') || text.includes('synchrotron') || text.includes('compton')) {
    return 'plasma';
  }

  return 'default';
}

function themeShape(theme: keyof typeof themePalette, accent: string, secondary: string) {
  if (theme === 'spectrum') {
    return `
      <rect x="70" y="118" width="500" height="84" rx="18" fill="url(#spectrum)" opacity="0.94"/>
      <line x1="182" y1="114" x2="182" y2="206" stroke="#fff" stroke-width="6" opacity="0.7"/>
      <line x1="314" y1="114" x2="314" y2="206" stroke="#fff" stroke-width="4" opacity="0.55"/>
      <line x1="452" y1="114" x2="452" y2="206" stroke="#fff" stroke-width="7" opacity="0.65"/>
      <path d="M110 268 C220 222 326 302 520 246" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="520" cy="246" r="12" fill="${secondary}"/>
    `;
  }

  if (theme === 'blackHole') {
    return `
      <ellipse cx="320" cy="180" rx="190" ry="54" fill="none" stroke="${accent}" stroke-width="18" opacity="0.9"/>
      <ellipse cx="320" cy="180" rx="120" ry="34" fill="none" stroke="${secondary}" stroke-width="8" opacity="0.76"/>
      <circle cx="320" cy="180" r="62" fill="#020203"/>
      <circle cx="320" cy="180" r="92" fill="none" stroke="#fff" stroke-width="2" opacity="0.18"/>
      <path d="M128 278 C220 316 410 230 516 284" fill="none" stroke="#fff" stroke-width="3" opacity="0.28"/>
    `;
  }

  if (theme === 'orbit') {
    return `
      <circle cx="320" cy="180" r="32" fill="${accent}"/>
      <ellipse cx="320" cy="180" rx="220" ry="94" fill="none" stroke="#fff" stroke-width="3" opacity="0.34"/>
      <ellipse cx="320" cy="180" rx="140" ry="58" fill="none" stroke="#fff" stroke-width="2" opacity="0.24"/>
      <circle cx="508" cy="228" r="18" fill="${secondary}"/>
      <circle cx="188" cy="134" r="10" fill="#fff" opacity="0.78"/>
      <path d="M320 42 L332 73 L365 72 L338 92 L349 124 L320 105 L292 124 L302 92 L275 72 L308 73 Z" fill="#fff" opacity="0.18"/>
    `;
  }

  if (theme === 'hr') {
    return `
      <line x1="118" y1="286" x2="540" y2="286" stroke="#fff" stroke-width="3" opacity="0.34"/>
      <line x1="118" y1="286" x2="118" y2="72" stroke="#fff" stroke-width="3" opacity="0.34"/>
      <path d="M142 98 C230 118 330 168 514 262" fill="none" stroke="${accent}" stroke-width="18" stroke-linecap="round" opacity="0.9"/>
      <circle cx="212" cy="218" r="34" fill="${secondary}" opacity="0.85"/>
      <circle cx="474" cy="100" r="24" fill="#fff" opacity="0.72"/>
    `;
  }

  if (theme === 'web') {
    return `
      <path d="M96 98 L220 152 L336 88 L520 140 L448 264 L274 238 L144 292 Z" fill="none" stroke="#fff" stroke-width="3" opacity="0.24"/>
      <path d="M220 152 L274 238 L336 88 L448 264" fill="none" stroke="${accent}" stroke-width="5" opacity="0.76"/>
      <circle cx="96" cy="98" r="16" fill="${secondary}"/>
      <circle cx="220" cy="152" r="23" fill="${accent}"/>
      <circle cx="336" cy="88" r="18" fill="#fff" opacity="0.74"/>
      <circle cx="520" cy="140" r="28" fill="${secondary}"/>
      <circle cx="448" cy="264" r="20" fill="${accent}"/>
      <circle cx="274" cy="238" r="14" fill="#fff" opacity="0.66"/>
    `;
  }

  if (theme === 'telescope') {
    return `
      <path d="M180 226 L356 132 L382 182 L206 276 Z" fill="${accent}" opacity="0.92"/>
      <circle cx="372" cy="157" r="52" fill="none" stroke="#fff" stroke-width="8" opacity="0.76"/>
      <path d="M278 238 L230 310 M278 238 L328 310 M278 238 L278 316" stroke="${secondary}" stroke-width="7" stroke-linecap="round"/>
      <path d="M424 112 L532 58" stroke="#fff" stroke-width="3" opacity="0.5"/>
      <circle cx="548" cy="50" r="7" fill="#fff"/>
    `;
  }

  if (theme === 'transit') {
    return `
      <circle cx="210" cy="150" r="62" fill="${accent}"/>
      <circle cx="252" cy="150" r="18" fill="#11131a"/>
      <path d="M108 270 L176 270 C210 270 210 232 244 232 L308 232 C342 232 342 270 376 270 L532 270" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="388" cy="150" rx="126" ry="52" fill="none" stroke="${secondary}" stroke-width="4" opacity="0.76"/>
    `;
  }

  if (theme === 'wave') {
    return `
      <path d="M82 172 C134 84 186 260 238 172 C290 84 342 260 394 172 C446 84 498 260 550 172" fill="none" stroke="${accent}" stroke-width="10" stroke-linecap="round"/>
      <path d="M82 222 C134 134 186 310 238 222 C290 134 342 310 394 222 C446 134 498 310 550 222" fill="none" stroke="${secondary}" stroke-width="4" stroke-linecap="round" opacity="0.78"/>
      <circle cx="150" cy="104" r="20" fill="#fff" opacity="0.72"/>
      <circle cx="492" cy="238" r="28" fill="${accent}" opacity="0.74"/>
    `;
  }

  if (theme === 'plasma') {
    return `
      <path d="M126 268 C194 84 278 286 356 102 C420 -28 494 138 526 72" fill="none" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>
      <path d="M116 116 C206 250 304 74 410 244 C470 338 520 246 550 202" fill="none" stroke="${secondary}" stroke-width="6" stroke-linecap="round" opacity="0.78"/>
      <circle cx="208" cy="156" r="16" fill="#fff" opacity="0.72"/>
      <circle cx="392" cy="202" r="20" fill="${accent}"/>
      <circle cx="500" cy="126" r="11" fill="${secondary}"/>
    `;
  }

  return `
    <circle cx="230" cy="160" r="88" fill="${accent}" opacity="0.92"/>
    <circle cx="396" cy="190" r="112" fill="${secondary}" opacity="0.58"/>
    <path d="M116 278 C224 204 364 326 528 236" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.42"/>
    <circle cx="488" cy="94" r="18" fill="#fff" opacity="0.72"/>
  `;
}

function makeDiagram(term: AstronomyTerm): VisualAsset {
  const theme = termTheme(term) as keyof typeof themePalette;
  const [background, accent, secondary] = themePalette[theme];
  const title = escapeSvgText(term.koName);
  const subtitle = escapeSvgText(term.enName);
  const category = escapeSvgText(term.category);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="${title} 개념도">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${background}"/>
          <stop offset="1" stop-color="#2b332b"/>
        </linearGradient>
        <linearGradient id="spectrum" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#5c6fb0"/>
          <stop offset="0.28" stop-color="#1f7a6d"/>
          <stop offset="0.58" stop-color="#e2b447"/>
          <stop offset="1" stop-color="#d85c45"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#bg)"/>
      <circle cx="92" cy="72" r="2" fill="#fff" opacity="0.7"/>
      <circle cx="548" cy="76" r="2" fill="#fff" opacity="0.55"/>
      <circle cx="582" cy="246" r="2" fill="#fff" opacity="0.45"/>
      ${themeShape(theme, accent, secondary)}
      <rect x="32" y="292" width="576" height="46" rx="14" fill="#ffffff" opacity="0.92"/>
      <text x="54" y="321" font-family="Arial, sans-serif" font-size="23" font-weight="700" fill="#171915">${title}</text>
      <text x="586" y="321" font-family="Arial, sans-serif" font-size="14" font-weight="700" text-anchor="end" fill="#59615a">${subtitle}</text>
      <text x="54" y="56" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#ffffff" opacity="0.82">${category}</text>
    </svg>
  `;

  return {
    title: `${term.koName} 개념도`,
    imageUrl: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    credit: '사전 항목 내용을 바탕으로 생성한 개념도',
    alt: `${term.koName}의 핵심 물리 개념을 도식화한 그림`,
  };
}

export function getTermVisual(term: AstronomyTerm): VisualAsset {
  return directTermVisuals[term.id] ?? makeDiagram(term);
}
