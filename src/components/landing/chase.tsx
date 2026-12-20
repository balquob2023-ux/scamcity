import type { CSSProperties } from "react";
import { Fox } from "@/components/fox";
import { Owl } from "@/components/owl";
import "./chase.css";

const STOLEN_DIGITS = [
  { digit: "4", x: -0.95, spin: -380 },
  { digit: "8", x: -0.4, spin: 300 },
  { digit: "2", x: 0.5, spin: -260 },
  { digit: "1", x: 1.05, spin: 420 },
];

/**
 * Looping cartoon on the opening screen: the fox sneaks in with a stolen code,
 * the owl bonks him with her magnifier, then runs after him.
 * Timing lives in chase.css; every part shares one loop length.
 */
export function Chase() {
  return (
    <div className="chase" aria-hidden="true">
      <div className="chase-actor chase-fox">
        <div className="chase-fox-spin">
          <Fox className="chase-body" />
        </div>
      </div>

      <div className="chase-actor chase-owl">
        <div className="chase-owl-running">
          <Owl mood="chase" className="chase-body" />
        </div>
        <div className="chase-owl-cheering">
          <Owl mood="celebrate" className="w-full" />
        </div>
      </div>

      {STOLEN_DIGITS.map(({ digit, x, spin }) => (
        <span
          key={digit}
          className="chase-digit font-display"
          style={{ "--x": x, "--spin": `${spin}deg` } as CSSProperties}
        >
          {digit}
        </span>
      ))}

      <p className="chase-bubble chase-fox-line speech-bubble">عطني الرمز!</p>
      <p className="chase-bubble chase-owl-line speech-bubble">
        ما عليك، أنا هني
      </p>

      <div className="chase-bonk">
        <svg viewBox="-160 -120 320 240" overflow="visible">
          <path
            d="m0-112 26 46 58-38-8 56 78-8-54 46 54 42-76 0 14 56-60-32-32 56-32-56-60 32 14-56-76 0 54-42-54-46 78 8-8-56 58 38Z"
            fill="#fff"
            stroke="#0b0a1a"
            strokeWidth={8}
            strokeLinejoin="round"
          />
          <text
            y={18}
            textAnchor="middle"
            fontSize={62}
            fill="#ff3b5c"
            stroke="#0b0a1a"
            strokeWidth={10}
            paintOrder="stroke"
            strokeLinejoin="round"
            className="font-display"
          >
            كشفتك!!
          </text>
        </svg>
      </div>
    </div>
  );
}
