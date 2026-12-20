import type { ReactNode } from "react";
import type { Product } from "@/lib/scenarios";

const OUTLINE = "#0b0a1a";

const ART: Record<Product, { background: string; drawing: ReactNode }> = {
  phone: {
    background: "#8d78ff",
    drawing: (
      <>
        <rect x="122" y="14" width="76" height="132" rx="14" fill="#17152e" />
        <rect x="131" y="26" width="58" height="104" rx="5" fill="#8df3ff" />
        <path d="M140 110c12-34 28-34 40-70" fill="none" stroke="#fff" />
      </>
    ),
  },
  cake: {
    background: "#ff9ed2",
    drawing: (
      <>
        <path d="M96 78h128v56H96Z" fill="#b97c3a" />
        <path
          d="M90 62h140v24c-12 18-24 18-35 0-12 18-24 18-35 0-12 18-24 18-35 0-11 18-23 18-35 0Z"
          fill="#fff1d6"
        />
        <path d="M76 138h168" />
        <path d="M160 60V38" />
        <circle cx="160" cy="28" r="9" fill="#ff3b5c" />
      </>
    ),
  },
  perfume: {
    background: "#ffd23f",
    drawing: (
      <>
        <path
          d="M112 66q48-22 96 0v66q0 10-10 10h-76q-10 0-10-10Z"
          fill="#ffb84d"
        />
        <path d="M142 34h36v24h-36Z" fill="#fff1d6" />
        <path d="M134 14h52v20h-52Z" fill="#17152e" />
        <path d="M132 86h56v32h-56Z" fill="#fff" />
        <path d="M204 22h12M204 10l10-6M204 34l10 6" />
      </>
    ),
  },
  headphones: {
    background: "#20c2b2",
    drawing: (
      <>
        <path d="M108 98c-10-100 114-100 104 0" fill="none" strokeWidth={18} />
        <path
          d="M108 98c-10-100 114-100 104 0"
          fill="none"
          stroke="#ff3b5c"
          strokeWidth={7}
        />
        <rect x="92" y="82" width="34" height="58" rx="14" fill="#ff3b5c" />
        <rect x="194" y="82" width="34" height="58" rx="14" fill="#ff3b5c" />
      </>
    ),
  },
  glasses: {
    background: "#8df3ff",
    drawing: (
      <>
        <path
          d="M78 58h72v30c0 46-72 46-72 0ZM170 58h72v30c0 46-72 46-72 0Z"
          fill="#17152e"
        />
        <path d="M150 68q10-10 20 0M78 62 60 50M242 62l18-12" fill="none" />
        <path d="m92 92 22-22M184 92l22-22" stroke="#8d78ff" />
      </>
    ),
  },
  chalet: {
    background: "#ffa65c",
    drawing: (
      <>
        <circle cx="242" cy="40" r="18" fill="#fff0c9" />
        <path d="M100 70h110v62H100Z" fill="#fff1d6" />
        <path d="m84 74 71-48 71 48Z" fill="#ff3b5c" />
        <path d="M142 132V94h28v38" fill="#6a21a6" />
        <path
          d="M40 132q20-14 40 0t40 0 40 0 40 0 40 0 40 0v28H40Z"
          fill="#2456a8"
        />
      </>
    ),
  },
};

export function ProductArt({ product }: { product: Product }) {
  const { background, drawing } = ART[product];
  return (
    <svg
      viewBox="0 0 320 160"
      className="block h-24 w-full rounded-xl sm:h-36 border-4 border-night"
      style={{ background }}
      stroke={OUTLINE}
      strokeWidth={6}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {drawing}
    </svg>
  );
}
