const OUTLINE = "#0b0a1a";
const FUR = "#ff8a2e";
const CREAM = "#fff1d6";
const HOODIE = "#ff3b5c";
const HOODIE_DARK = "#b9183b";

function Leg({ x, delayed = false }: { x: number; delayed?: boolean }) {
  return (
    <g transform={`translate(${x} 272)`}>
      <g className={delayed ? "run-leg run-leg-delayed" : "run-leg"}>
        <path d="M-15-8h30l2 46h-34Z" fill="#3b2f75" />
        <path d="M17 36v20h-50c0-16 14-20 24-20Z" fill="#fff" />
      </g>
    </g>
  );
}

/** The scammer: a sly fox in a hoodie, facing left. Decorative. */
export function Fox({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 335"
      className={className}
      overflow="visible"
      aria-hidden="true"
    >
      <g
        stroke={OUTLINE}
        strokeWidth={7}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Tail */}
        <g transform="translate(200 250)">
          <g className="fox-tail">
            <path
              d="M0 10C70 20 124-40 100-120 84-84 34-84 2-40Z"
              fill={FUR}
            />
            <path
              d="M100-120c12 40 4 72-14 94-16-8-28-22-32-42 22-10 38-28 46-52Z"
              fill={CREAM}
            />
          </g>
        </g>

        <Leg x={178} delayed />
        <Leg x={122} />

        {/* Hoodie */}
        <path
          d="M190 198c30 14 36 40 24 66l-24-8c4-18 0-28-12-36Z"
          fill={HOODIE_DARK}
        />
        <path
          d="M90 178c-8 44-8 84 0 106h118c10-32 10-72 0-108Z"
          fill={HOODIE}
        />
        <path d="m116 284 12-40h46l12 40" fill={HOODIE_DARK} />
        <path
          d="M58 112C54 20 246 12 244 120c0 52-42 78-94 78s-90-32-92-86Z"
          fill={HOODIE_DARK}
        />

        {/* Head */}
        <path d="M86 70 68-2l66 40ZM176 36l64-40-14 78Z" fill={FUR} />
        <path d="m92 44-10-24 24 14ZM206 30l22-14-6 28Z" fill={OUTLINE} />
        <path
          d="M84 90c14-42 124-44 136 14 6 44-30 76-80 78-38 2-76-8-96-28-6-8 2-16 16-20 16-6 18-26 24-44Z"
          fill={FUR}
        />
        <path
          d="M44 154c-6-8 2-16 16-20 26 8 42 14 64 10 32-6 62-4 92-14-10 36-42 50-76 52-38 2-76-8-96-28Z"
          fill={CREAM}
        />
        <ellipse cx="47" cy="143" rx="13" ry="10" fill={OUTLINE} />
        <path d="M72 162c28 10 58 8 84-10" fill="none" />
        <path d="m100 168 3 12 10-12Z" fill="#ffd23f" strokeWidth={4} />

        {/* Sly eyes */}
        <path d="M88 104q22-8 40 8-4 18-20 18-18-2-20-26Z" fill="#fff" />
        <path d="M150 110q22-16 44-6-4 26-22 26-16 0-22-20Z" fill="#fff" />
        <circle cx="103" cy="117" r="8" fill={OUTLINE} stroke="none" />
        <circle cx="166" cy="116" r="8" fill={OUTLINE} stroke="none" />
        <path d="m80 92 48 14M198 88l-48 16" strokeWidth={11} />

        {/* Stolen phone */}
        <g transform="rotate(-12 50 226)">
          <rect x="18" y="186" width="64" height="94" rx="12" fill={OUTLINE} />
          <rect
            x="26"
            y="196"
            width="48"
            height="72"
            rx="5"
            fill="#8df3ff"
            stroke="none"
          />
          <text
            x="50"
            y="222"
            textAnchor="middle"
            fontSize="25"
            fill={OUTLINE}
            stroke="none"
            className="font-display"
          >
            OTP
          </text>
        </g>
        <path
          d="M116 200c-26 0-44 12-52 28l20 18c10-10 24-12 38-10Z"
          fill={HOODIE}
        />
        <path d="M66 226c-14 4-18 16-12 24 10 8 26 4 32-6Z" fill={FUR} />
      </g>
    </svg>
  );
}
