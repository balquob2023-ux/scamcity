"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

export type OwlMood = "welcome" | "warn" | "celebrate" | "chase";

const OUTLINE = "#0b0a1a";
const FEATHER = "#8d78ff";
const FEATHER_DARK = "#6a52e0";
const CREAM = "#fff1d6";
const COAT = "#e0a45c";
const COAT_DARK = "#b97c3a";

const WING_ANGLES: Record<OwlMood, { left: number; right: number }> = {
  welcome: { left: 58, right: -135 },
  warn: { left: 75, right: -95 },
  celebrate: { left: 140, right: -140 },
  // The left wing is animated by .owl-swing in chase.css
  chase: { left: 0, right: -50 },
};

const LEFT_WING_CLASS: Partial<Record<OwlMood, string>> = {
  celebrate: "owl-flap",
  chase: "owl-swing",
};

const LABELS: Record<OwlMood, string> = {
  welcome: "بومة المحققة ترحب فيك",
  warn: "بومة المحققة تحذرك",
  celebrate: "بومة المحققة تحتفل",
  chase: "بومة المحققة تطارد المحتال",
};

/** Detective owl mascot. Her pupils follow the pointer. */
export function Owl({
  mood = "welcome",
  className,
}: {
  mood?: OwlMood;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 200, damping: 20 });
  const y = useSpring(targetY, { stiffness: 200, damping: 20 });

  useEffect(() => {
    const look = (event: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height * 0.42);
      const distance = Math.hypot(dx, dy) || 1;
      const reach = Math.min(distance / 20, 13);
      targetX.set((dx / distance) * reach);
      targetY.set((dy / distance) * reach);
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, [targetX, targetY]);

  const wings = WING_ANGLES[mood];

  return (
    <svg
      ref={ref}
      viewBox="-50 0 400 370"
      className={className}
      role="img"
      aria-label={LABELS[mood]}
      overflow="visible"
    >
      <g
        stroke={OUTLINE}
        strokeWidth={7}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* Feet */}
        {[105, 195].map((x, index) => (
          <g key={x} transform={`translate(${x} 318)`}>
            <path
              className={
                mood === "chase"
                  ? `run-leg ${index ? "run-leg-delayed" : ""}`
                  : undefined
              }
              d="M0 0v38m-16 0h32"
              fill="none"
              stroke="#ff9d2e"
              strokeWidth={11}
            />
          </g>
        ))}

        {/* Ear tufts and body */}
        <path
          d="M72 130 48 52l66 40ZM228 130l24-78-66 40Z"
          fill={FEATHER_DARK}
        />
        <path
          d="M54 165C54 72 246 72 246 165l8 110c0 85-208 85-208 0Z"
          fill={FEATHER}
        />

        {/* Trench coat */}
        <path
          d="M45 232c54 22 156 22 210 0l7 60c-6 72-218 72-224 0Z"
          fill={COAT}
        />
        <path d="m112 240 38 62 38-62c-24 5-52 5-76 0Z" fill={CREAM} />
        <path
          d="m108 226-28 24 34 34 36 18-30-62ZM192 226l28 24-34 34-36 18 30-62Z"
          fill={COAT_DARK}
        />
        <path d="M150 302v42" />
        <path d="M134 318h.1M134 334h.1" strokeWidth={9} />

        {/* Wings */}
        <g transform={`translate(58 236) rotate(${wings.left})`}>
          <g className={LEFT_WING_CLASS[mood]}>
            <path d="M-20-6C-32 40-18 86 2 94c22-10 32-52 20-100Z" fill={COAT} />
            <path
              d="M-18 60c-2 24 8 42 20 46 12-6 20-24 19-46Z"
              fill={FEATHER_DARK}
            />
            {mood !== "celebrate" && (
              <g transform="translate(0 104)">
                <path d="M0-14v34" strokeWidth={22} />
                <path d="M0-14v34" stroke={COAT_DARK} strokeWidth={10} />
                <circle cy="62" r="42" fill="#bff3ff" fillOpacity={0.8} />
                <circle cy="62" r="42" fill="none" stroke="#ffd23f" strokeWidth={5} />
                <path d="M-22 52q8-18 26-18" stroke="#fff" strokeWidth={8} />
              </g>
            )}
          </g>
        </g>
        <g transform={`translate(242 236) rotate(${wings.right})`}>
          <g
            className={
              mood === "welcome" || mood === "celebrate"
                ? "owl-wave"
                : undefined
            }
          >
            <path d="M-22-6C-32 40-18 86 2 94c22-10 32-52 20-100Z" fill={COAT} />
            <path
              d="M-20 60c-12 22-12 34-4 36 6 0 8-6 10-10-2 18 2 28 10 28s12-10 10-28c4 10 10 14 16 10 6-6 2-22-2-36Z"
              fill={FEATHER_DARK}
            />
          </g>
        </g>

        {/* Face */}
        <circle cx="104" cy="160" r="52" fill={CREAM} />
        <circle cx="196" cy="160" r="52" fill={CREAM} />
        {mood === "celebrate" ? (
          <path
            d="M80 168q24-34 48 0M172 168q24-34 48 0"
            fill="none"
            strokeWidth={11}
          />
        ) : (
          <>
            <circle cx="104" cy="160" r="36" fill="#fff" />
            <circle cx="196" cy="160" r="36" fill="#fff" />
            <motion.g style={{ x, y }} stroke="none">
              <circle cx="104" cy="160" r="20" fill={OUTLINE} />
              <circle cx="196" cy="160" r="20" fill={OUTLINE} />
              <circle cx="111" cy="152" r="7" fill="#fff" />
              <circle cx="203" cy="152" r="7" fill="#fff" />
            </motion.g>
          </>
        )}
        <g fill="none" stroke="#ffd23f" strokeWidth={9}>
          <circle cx="104" cy="160" r="43" />
          <circle cx="196" cy="160" r="43" />
        </g>
        <path d="m150 172-17 15 17 25 17-25Z" fill="#ff9d2e" />
        {(mood === "warn" || mood === "chase") && (
          <path d="m68 112 58 26M232 112l-58 26" strokeWidth={14} />
        )}

        {/* Fedora */}
        <path d="M84 96C84 10 122 4 150 24c28-20 66-14 66 72Z" fill={COAT_DARK} />
        <path d="M84 76c36 14 96 14 132 0v22H84Z" fill={OUTLINE} />
        <path
          d="M30 98c50-16 190-16 240 0 6 22-30 18-120 18S24 120 30 98Z"
          fill={COAT_DARK}
        />
      </g>
    </svg>
  );
}
