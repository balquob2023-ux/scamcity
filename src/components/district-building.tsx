import type { ReactNode } from "react";
import type { District, DistrictId } from "@/lib/districts";

const OUTLINE = "#0b0a1a";

const ICONS: Record<DistrictId, (color: string) => ReactNode> = {
  messages: (color) => (
    <>
      <path
        d="M110 60h180q20 0 20 20v80q0 20-20 20H190l-44 38v-38h-36q-20 0-20-20V80q0-20 20-20Z"
        fill={color}
      />
      <path d="M150 120h.1M200 120h.1M250 120h.1" strokeWidth={22} />
    </>
  ),
  calls: (color) => (
    <path
      d="M140 50c-34 20-36 68 22 122s108 56 126 22l-40-38-28 12c-22-10-40-28-48-50l12-28Z"
      fill={color}
    />
  ),
  shops: (color) => (
    <>
      <path d="M160 100V84c0-50 80-50 80 0v16" fill="none" />
      <path d="M116 98h168l16 120H100Z" fill={color} />
      <path d="m172 188 56-58M178 140h.1M222 182h.1" strokeWidth={12} />
    </>
  ),
};

/**
 * Building drawing. Put it inside a `.building` element, which controls
 * whether the lights are on (see globals.css).
 */
export function DistrictBuilding({
  district,
  locked = false,
}: {
  district: District;
  locked?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 400 520"
      className="block w-full"
      aria-hidden="true"
      stroke={OUTLINE}
      strokeWidth={8}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g className="building-icon">{ICONS[district.id](district.color)}</g>
      <rect x="30" y="250" width="340" height="266" fill={district.wall} />
      <rect x="14" y="240" width="372" height="30" fill={district.wall} />
      <g className="building-windows">
        {[0, 1, 2, 3].map((column) => (
          <path key={column} d={`M${58 + column * 76} 350v-30q28-34 56 0v30Z`} />
        ))}
      </g>
      <path d="M30 378h340l20 46H10Z" fill={district.color} />
      <path d="M78 378 64 424M146 378l-8 46M214 378v46M282 378l6 46M338 378l14 46" />
      <path d="M160 516v-62h80v62" fill={OUTLINE} />
      <path
        className="building-windows"
        d="M52 448h84v50H52ZM264 448h84v50h-84Z"
      />
      {locked && (
        <g>
          <path d="M24 300 376 500M376 300 24 500" strokeWidth={26} />
          <path
            d="M24 300 376 500M376 300 24 500"
            stroke="#8a86ad"
            strokeWidth={12}
            strokeDasharray="14 18"
          />
          <path d="M166 384v-26c0-46 68-46 68 0v26" fill="none" strokeWidth={26} />
          <path
            d="M166 384v-26c0-46 68-46 68 0v26"
            fill="none"
            stroke="#b3adcf"
            strokeWidth={11}
          />
          <rect x="142" y="380" width="116" height="92" rx="16" fill="#ffd23f" />
          <path d="M200 418v22" strokeWidth={14} />
        </g>
      )}
    </svg>
  );
}
