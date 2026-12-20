import type { CSSProperties } from "react";

const OUTLINE = "#0b0a1a";
const WINDOW_COLORS = ["#ffe08a", "#ffb84d", "#8df3ff", "#ff9ed2"];

/** Deterministic noise, so server and client render the same windows. */
function noise(seed: number) {
  const value = Math.sin(seed * 127.1) * 43758.5453;
  return value - Math.floor(value);
}

type TowerProps = {
  x: number;
  top: number;
  width: number;
  fill: string;
  seed: number;
  /** Share of windows with the light on, 0 to 1. */
  lit?: number;
};

function Tower({ x, top, width, fill, seed, lit = 0.5 }: TowerProps) {
  const columns = Math.floor((width - 30) / 26);
  const rows = Math.floor((940 - top) / 34);
  const inset = (width - 14 - columns * 26 + 10) / 2;
  const byColor = WINDOW_COLORS.map(() => "");

  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      if (noise(seed * 97 + row * 13 + column * 7) > lit) continue;
      const color = Math.floor(noise(seed + row * 31 + column * 17) * 4);
      byColor[color] +=
        `M${x + inset + column * 26} ${top + 18 + row * 34}h16v20h-16Z`;
    }
  }

  return (
    <g>
      <rect
        x={x}
        y={top}
        width={width}
        height={1010 - top}
        fill={fill}
        stroke={OUTLINE}
        strokeWidth={6}
      />
      <rect
        x={x + width - 18}
        y={top + 3}
        width={15}
        height={1010 - top}
        fill={OUTLINE}
        opacity={0.3}
      />
      {byColor.map((d, index) => (
        <path key={WINDOW_COLORS[index]} d={d} fill={WINDOW_COLORS[index]} />
      ))}
    </g>
  );
}

/** Traditional Gulf wind tower. */
function WindTower({ x, top }: { x: number; top: number }) {
  return (
    <g stroke={OUTLINE} strokeWidth={6}>
      <rect x={x} y={top} width={130} height={1010 - top} fill="#c9703f" />
      <rect x={x - 10} y={top - 14} width={150} height={22} fill="#e08a4f" />
      {[0, 1, 2, 3].map((slot) => (
        <path
          key={slot}
          d={`M${x + 14 + slot * 27} ${top + 130}V${top + 40}q10-18 20 0v90Z`}
          fill="#3a1433"
        />
      ))}
      <path
        d={`M${x - 24} ${top + 160}h178M${x - 24} ${top + 190}h178`}
        strokeWidth={9}
        stroke="#5d2a2a"
      />
    </g>
  );
}

type NeonSignProps = {
  x: number;
  y: number;
  width: number;
  color: string;
  children: string;
};

function NeonSign({ x, y, width, color, children }: NeonSignProps) {
  return (
    <g
      className="neon-flicker"
      style={{ "--flicker-delay": `${-(x % 5)}s` } as CSSProperties}
    >
      <rect
        x={x - 8}
        y={y - 8}
        width={width + 16}
        height={92}
        rx={18}
        fill={color}
        opacity={0.3}
      />
      <rect
        x={x}
        y={y}
        width={width}
        height={76}
        rx={12}
        fill="#140a2b"
        stroke={color}
        strokeWidth={6}
      />
      <text
        x={x + width / 2}
        y={y + 53}
        textAnchor="middle"
        fontSize={44}
        fill={color}
        className="font-display"
      >
        {children}
      </text>
    </g>
  );
}

function Palm({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      stroke={OUTLINE}
      strokeWidth={5}
      strokeLinejoin="round"
    >
      <path d="M-9 260C-4 160-6 80 0 0l14 2C10 90 12 170 15 260Z" fill="#7a4630" />
      <path
        d="M6 4C-30-50-90-40-112 10-76-12-40-8 6 4ZM6 4C42-50 102-40 124 10 88-12 52-8 6 4ZM6 4C-40-10-84 30-84 82-60 44-30 20 6 4ZM6 4c46-14 90 26 90 78C72 44 42 20 6 4ZM6 4C-14-40-4-84 26-96 16-60 20-30 6 4Z"
        fill="#17a673"
      />
    </g>
  );
}

/** The illustrated night city behind the hero. Purely decorative. */
export function CityScene() {
  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="city-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c1058" />
          <stop offset="0.35" stopColor="#6a21a6" />
          <stop offset="0.65" stopColor="#f0468f" />
          <stop offset="1" stopColor="#ffa65c" />
        </linearGradient>
        <pattern
          id="city-halftone"
          width="18"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="9" cy="9" r="4" fill="#ffbf6b" />
        </pattern>
      </defs>

      <rect width="1600" height="1000" fill="url(#city-sky)" />
      {Array.from({ length: 60 }, (_, star) => (
        <circle
          key={star}
          cx={Math.round(noise(star + 1) * 1600)}
          cy={Math.round(noise(star + 80) * 330)}
          r={star % 5 === 0 ? 4 : 2}
          fill="#fff"
        />
      ))}

      <circle cx="800" cy="380" r="290" fill="#ffe9b8" opacity="0.18" />
      <circle cx="800" cy="380" r="235" fill="#fff0c9" stroke={OUTLINE} strokeWidth="6" />
      <path
        d="M800 148a232 232 0 0 1 0 464 300 300 0 0 0 0-464Z"
        fill="url(#city-halftone)"
      />
      <path
        d="M120 300h210q30-60 90-34 40-60 100-8 50-14 60 42h130v16H120ZM980 440h110q30-50 84-28 50-46 96 8 50-10 56 20h160v16H980Z"
        fill="#ffd0ec"
        opacity="0.85"
      />

      {/* Far skyline */}
      <path
        d="M0 1000V560h90v-90h80v130h70V420l45-70 45 70v160h90V480h110v140h70V380h26l14-130 14 130h26v230h100V520h120v90h70V400q70-90 90-200 24 120 20 420h90V470h100v120h80V430h110v130h90V500h130v500Z"
        fill="#7a2aa8"
        stroke={OUTLINE}
        strokeWidth="5"
      />

      {/* Middle blocks */}
      <Tower x={30} top={500} width={170} fill="#3c2a9c" seed={3} />
      <Tower x={330} top={430} width={150} fill="#2456a8" seed={8} />
      <Tower x={600} top={560} width={190} fill="#4a2a9c" seed={13} />
      <Tower x={960} top={470} width={160} fill="#1f6aa5" seed={21} />
      <Tower x={1290} top={410} width={170} fill="#4b2fa8" seed={34} />

      {/* Mosque */}
      <g stroke={OUTLINE} strokeWidth="6" fill="#f2d3a0">
        <path d="M795 720q0-110 85-140 85 30 85 140Z" fill="#20c2b2" />
        <path d="M880 580v-34" />
        <rect x="785" y="715" width="190" height="290" />
        <path d="M985 1000V560l18-44 18 44v440Z" />
        <path d="M974 620h58" strokeWidth="12" />
        <path d="M840 1000V810q40-50 80 0v190Z" fill="#4a1d4f" />
      </g>

      {/* Near blocks */}
      <Tower x={-20} top={690} width={210} fill="#231a6b" seed={55} lit={0.6} />
      <WindTower x={215} top={590} />
      <Tower x={385} top={640} width={230} fill="#2c1763" seed={89} lit={0.6} />
      <Tower x={1060} top={650} width={220} fill="#271a70" seed={144} lit={0.6} />
      <WindTower x={1300} top={620} />
      <Tower x={1450} top={580} width={190} fill="#2c1763" seed={233} lit={0.6} />

      <NeonSign x={372} y={670} width={256} color="#ff3b5c">
        مبروك! ربحت
      </NeonSign>
      <NeonSign x={1065} y={690} width={210} color="#ffd23f">
        شحن سريع
      </NeonSign>
      <NeonSign x={20} y={540} width={190} color="#8df3ff">
        بنك الواحة
      </NeonSign>
      <NeonSign x={1290} y={480} width={172} color="#ff3b5c">
        آخر فرصة
      </NeonSign>

      <Palm x={690} y={760} scale={1.1} />
      <Palm x={1040} y={800} scale={0.9} />
      <Palm x={180} y={790} />

      {/* Rooftop in front, where the owl stands */}
      <path d="M0 905h1600v95H0Z" fill="#1a1140" stroke={OUTLINE} strokeWidth="8" />
      <path d="M0 930h1600" stroke="#4b2fa8" strokeWidth="8" />
    </svg>
  );
}
