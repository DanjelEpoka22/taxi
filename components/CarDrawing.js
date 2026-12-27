// Sedan klasik në profil, me dritë studioje. Zëvendësohet vetë kur shton public/images/makina.jpg.
const BODY = 'M34 262C24 240 21 214 24 190C26 166 33 149 48 142C94 132 152 128 206 123C252 91 316 50 386 36C440 26 520 24 570 32C640 44 706 85 753 120C832 126 906 138 950 160C968 170 977 190 978 212C979 236 975 253 966 265L889 266A77 77 0 0 0 743 266L319 268A77 77 0 0 0 173 268L44 268Q37 268 34 262Z';
const GLASS = 'M234 121C277 90 332 58 394 47C440 39 520 37 562 44C624 56 678 88 720 119Z';

function Wheel({ cx }) {
  return (
    <g transform={`translate(${cx} 245)`}>
      <circle r="67" fill="#05070c" /><circle r="66" fill="none" stroke="#2b3648" strokeWidth="1.500" />
      <circle r="49" fill="url(#rim)" /><circle r="49" fill="none" stroke="#c8d6e2" strokeOpacity=".55" strokeWidth="1.500" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M-7-13L-10-45H10L7-13Z" fill="url(#spoke)" stroke="#0a0f18" strokeWidth="1.500" />)}
      <circle r="14" fill="#8b9bab" stroke="#0a0f18" strokeWidth="2" /><circle r="6" fill="#28323f" />
    </g>
  );
}

export default function CarDrawing({ lit }) {
  return (
    <svg viewBox="-20 -34 1190 390" className="block w-full h-auto overflow-visible" role="img" aria-label="Taxi Luli">
      <defs>
        <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a6d84" /><stop offset=".16" stopColor="#26344a" /><stop offset=".40" stopColor="#141d2d" /><stop offset=".47" stopColor="#475b73" /><stop offset=".56" stopColor="#1b273a" /><stop offset=".82" stopColor="#0c121e" /><stop offset="1" stopColor="#1c2737" /></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stopColor="#6d8ba3" /><stop offset=".3" stopColor="#1b2a3b" /><stop offset="1" stopColor="#070b13" /></linearGradient>
        <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7f92a5" /><stop offset=".45" stopColor="#f2f8fb" /><stop offset="1" stopColor="#8fa3b5" /></linearGradient>
        <linearGradient id="spoke" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d5dfe7" /><stop offset="1" stopColor="#7c8b9a" /></linearGradient>
        <radialGradient id="rim"><stop offset="0" stopColor="#1a2230" /><stop offset="1" stopColor="#0a0e16" /></radialGradient>
        <radialGradient id="lamp"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor="#d4e2ec" /><stop offset="1" stopColor="#6f8496" /></radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff3cf" stopOpacity=".85" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></linearGradient>
        <linearGradient id="sign" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe8ad" /><stop offset="1" stopColor="#ffb531" /></linearGradient>
        <radialGradient id="floor"><stop offset="0" stopColor="#000" stopOpacity=".85" /><stop offset=".7" stopColor="#000" stopOpacity=".5" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        <radialGradient id="halo"><stop offset="0" stopColor="#ffbe4b" stopOpacity=".5" /><stop offset="1" stopColor="#ffbe4b" stopOpacity="0" /></radialGradient>
        <clipPath id="body"><path d={BODY} /></clipPath><clipPath id="win"><path d={GLASS} /></clipPath>
      </defs>
      <ellipse cx="502" cy="314" rx="560" ry="22" fill="url(#floor)" />
      <path d="M940 160L1170 78V330L950 190Z" fill="url(#beam)" className="car-beam" style={{ opacity: lit ? 1 : 0 }} />
      <ellipse cx="478" cy="4" rx="170" ry="80" fill="url(#halo)" />
      <path d="M150 230H900V282H150Z" fill="#04060a" />
      <path d={BODY} fill="url(#paint)" />
      <g clipPath="url(#body)">
        <path d="M20 156C220 140 560 136 760 136C860 140 930 156 985 184" fill="none" stroke="#a9c3d6" strokeOpacity=".55" strokeWidth="3" />
        <path d="M20 232C300 238 700 238 985 226V280H20Z" fill="#05080e" opacity=".5" />
        <path d="M300 268C420 236 640 236 760 268Z" fill="#2DD4BF" opacity=".10" />
      </g>
      <path d={GLASS} fill="url(#glass)" />
      <g clipPath="url(#win)">
        <path d="M300 122C300 98 314 90 336 90S370 98 372 122ZM560 122C560 98 574 90 594 90S626 98 628 122Z" fill="#04070c" /><path d="M322 90V74q0-8 14-8t14 8V90ZM580 90V74q0-8 14-8t14 8V90Z" fill="#04070c" />
        <path d="M330 130L420 30H470L380 130ZM600 130L650 60H676L640 130Z" fill="#cfe6f2" opacity=".10" />
        <path d="M474 30H496V125H470Z" fill="#080d16" /><path d="M306 50L292 125H282L296 50Z" fill="#080d16" />
      </g>
      <path d={GLASS} fill="none" stroke="url(#chrome)" strokeWidth="4" />
      <path d="M206 123C252 91 316 50 386 36C440 26 520 24 570 32C640 44 706 85 753 120" fill="none" stroke="#9be7e0" strokeOpacity=".6" strokeWidth="2" />
      <path d="M484 122C482 170 484 220 488 262M722 121C742 150 748 180 742 198M250 124C262 150 300 168 318 210M753 120C790 128 800 150 806 170" fill="none" stroke="#04070c" strokeWidth="2.500" />
      <path d="M410 158H458M650 156H698" stroke="url(#chrome)" strokeWidth="7" strokeLinecap="round" />
      <path d="M30 214L168 218M326 219H738M896 218L976 212" stroke="url(#chrome)" strokeWidth="3.500" opacity=".85" />
      <path d="M700 116q-5-22 16-22l16 2q6 1 6 8v14z" fill="#1c2839" stroke="#05080e" strokeWidth="2" /><path d="M704 98q4-4 14-4l14 2" stroke="#a9c3d6" strokeWidth="2" fill="none" />
      <path d="M27 178C29 160 36 150 48 146L88 142C86 160 80 174 68 184Z" fill="#a5161a" /><path d="M30 172L78 166" stroke="#ff8d78" strokeWidth="4" opacity=".8" />
      <path d="M884 150C916 148 946 158 962 172C968 182 966 192 956 194C926 196 900 186 886 168Z" fill="#0b111b" />
      <ellipse cx="936" cy="174" rx="19" ry="14" transform="rotate(16 936 174)" fill="url(#lamp)" /><ellipse cx="906" cy="165" rx="12" ry="10" transform="rotate(16 906 165)" fill="url(#lamp)" />
      {lit && <circle cx="940" cy="174" r="46" fill="#fff6dc" opacity=".55" style={{ filter: 'blur(14px)' }} />}
      <Wheel cx={246} /><Wheel cx={816} />
      <path d="M414 26h128l-3 6H417z" fill="#070b12" /><path d="M424 26L430-6Q432-14 440-14H516Q524-14 526-6L532 26Z" fill="url(#sign)" />
      <text x="478" y="16" textAnchor="middle" fontSize="25" fontWeight="700" fill="#241604" fontFamily="var(--font-display)">Taxi Luli</text>
    </svg>
  );
}
