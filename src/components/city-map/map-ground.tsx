const OUTLINE = "#0b0a1a";

// Each road passes the three stops placed in city-map.css.
const WIDE_ROAD =
  "M1680 560C1480 600 1330 560 1180 530S980 450 800 470 520 590 336 560 60 520-80 580";
const TALL_ROAD =
  "M340-40C420 120 330 290 260 330S20 420 60 560s240 60 280 190-60 190-160 290";

const WIDE_HOUSES = [
  [60, 130], [190, 90], [520, 110], [640, 170], [960, 160], [1080, 90],
  [1420, 110], [1530, 190], [560, 300], [1030, 300], [90, 330], [1500, 360],
];
const TALL_HOUSES = [
  [60, 60], [50, 190], [330, 430], [340, 560],
];
const ROOFS = ["#7a2aa8", "#2456a8", "#4b2fa8", "#1f6aa5"];

function House({ x, y, index }: { x: number; y: number; index: number }) {
  return (
    <g
      transform={`translate(${x} ${y})`}
      stroke={OUTLINE}
      strokeWidth={4}
      strokeLinejoin="round"
    >
      <path d="M-34 0h68v46h-68Z" fill="#2c1763" />
      <path d="m-42 0 16-26h52L42 0Z" fill={ROOFS[index % ROOFS.length]} />
      <path
        d="M-22 14h14v14h-14ZM8 14h14v14H8Z"
        fill={index % 3 === 0 ? "#17152e" : "#ffe08a"}
      />
    </g>
  );
}

function Ground({
  width,
  height,
  road,
  houses,
  className,
}: {
  width: number;
  height: number;
  road: string;
  houses: number[][];
  className: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={`absolute inset-0 h-full w-full ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {houses.map(([x, y], index) => (
        <House key={index} x={x} y={y} index={index} />
      ))}
      <path d={road} stroke={OUTLINE} strokeWidth={84} />
      <path d={road} stroke="#34305c" strokeWidth={70} />
      <path d={road} stroke="#ffd23f" strokeWidth={5} strokeDasharray="26 24" />
      {/* Headlights and tail lights driving past */}
      <g strokeWidth={9} strokeLinecap="round">
        <path
          className="map-traffic"
          d={road}
          pathLength={100}
          stroke="#fff0c9"
          strokeDasharray="1.2 32.133"
          transform="translate(0 -20)"
        />
        <path
          className="map-traffic map-traffic-back"
          d={road}
          pathLength={100}
          stroke="#ff3b5c"
          strokeDasharray="1.2 48.8"
          transform="translate(0 20)"
        />
      </g>
    </svg>
  );
}

/** Streets and houses under the map; one drawing per screen shape. */
export function MapGround() {
  return (
    <>
      <Ground
        width={1600}
        height={640}
        road={WIDE_ROAD}
        houses={WIDE_HOUSES}
        className="hidden md:block"
      />
      <Ground
        width={400}
        height={1040}
        road={TALL_ROAD}
        houses={TALL_HOUSES}
        className="md:hidden"
      />
    </>
  );
}
