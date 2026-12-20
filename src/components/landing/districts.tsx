"use client";

import { useInView } from "motion/react";
import { useRef, type CSSProperties, type ReactNode } from "react";

const OUTLINE = "#0b0a1a";

type District = {
  name: string;
  hook: string;
  color: string;
  wall: string;
  icon: ReactNode;
};

const DISTRICTS: District[] = [
  {
    name: "حي الرسايل",
    hook: "روابط، شحنات معلقة، وجوائز ما شاركت فيها.",
    color: "#8df3ff",
    wall: "#2456a8",
    icon: (
      <>
        <path
          d="M110 60h180q20 0 20 20v80q0 20-20 20H190l-44 38v-38h-36q-20 0-20-20V80q0-20 20-20Z"
          fill="#8df3ff"
        />
        <path d="M150 120h.1M200 120h.1M250 120h.1" strokeWidth={22} />
      </>
    ),
  },
  {
    name: "شارع الاتصالات",
    hook: "صوت واثق يقول لك: معك البنك.",
    color: "#ff9ed2",
    wall: "#6a21a6",
    icon: (
      <path
        d="M140 50c-34 20-36 68 22 122s108 56 126 22l-40-38-28 12c-22-10-40-28-48-50l12-28Z"
        fill="#ff9ed2"
      />
    ),
  },
  {
    name: "سوق المتاجر المزيفة",
    hook: "خصم 90٪ على بضاعة ما بتوصلك.",
    color: "#ffb84d",
    wall: "#a8401f",
    icon: (
      <>
        <path d="M160 100V84c0-50 80-50 80 0v16" fill="none" />
        <path d="M116 98h168l16 120H100Z" fill="#ffb84d" />
        <path d="m172 188 56-58M178 140h.1M222 182h.1" strokeWidth={12} />
      </>
    ),
  },
];

function Building({ district, index }: { district: District; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { margin: "-30% 0px -25% 0px" });

  return (
    <li
      ref={ref}
      data-lit={lit}
      className="building"
      style={
        {
          "--glow": district.color,
          "--delay": `${index * 180}ms`,
        } as CSSProperties
      }
    >
      <svg
        viewBox="0 0 400 520"
        className="w-full"
        aria-hidden="true"
        stroke={OUTLINE}
        strokeWidth={8}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g className="building-icon">{district.icon}</g>
        <rect x="30" y="250" width="340" height="280" fill={district.wall} />
        <rect x="14" y="240" width="372" height="30" fill={district.wall} />
        <g className="building-windows">
          {[0, 1, 2, 3].map((column) => (
            <path key={column} d={`M${58 + column * 76} 350v-30q28-34 56 0v30Z`} />
          ))}
        </g>
        <path d="M30 378h340l20 46H10Z" fill={district.color} />
        <path d="M78 378 64 424M146 378l-8 46M214 378v46M282 378l6 46M338 378l14 46" />
        <path d="M160 530v-76h80v76" fill={OUTLINE} />
        <path
          className="building-windows"
          d="M52 448h84v50H52ZM264 448h84v50h-84Z"
        />
      </svg>
      <div className="border-t-8 border-line pt-5 text-center">
        <h3 className="building-name font-display text-4xl">{district.name}</h3>
        <p className="mt-2 text-lg text-muted">{district.hook}</p>
      </div>
    </li>
  );
}

export function Districts() {
  return (
    <section id="districts" className="bg-night px-6 py-32">
      <h2 className="mx-auto max-w-6xl text-center font-display text-6xl leading-none sm:text-9xl">
        وين تبدأ التحقيق؟
      </h2>
      <p className="mt-6 text-center text-xl text-warning">
        الأبواب تفتح قريباً
      </p>
      <ul className="mx-auto mt-16 grid max-w-6xl gap-16 md:grid-cols-3 md:gap-0">
        {DISTRICTS.map((district, index) => (
          <Building key={district.name} district={district} index={index} />
        ))}
      </ul>
    </section>
  );
}
