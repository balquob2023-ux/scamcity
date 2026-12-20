"use client";

import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";
import { Owl } from "@/components/owl";

const OUTLINE = "#0b0a1a";
const SKIN = "#c98058";

function Panel({
  caption,
  bubble,
  bubbleClassName,
  children,
}: {
  caption: string;
  bubble: string;
  bubbleClassName: string;
  children: ReactNode;
}) {
  return (
    <li className="relative aspect-4/3 w-[84vw] shrink-0 overflow-hidden rounded-lg border-4 border-ink sm:w-[min(52vw,78vh)]">
      {children}
      <p className="absolute top-0 right-0 z-10 rounded-bl-xl bg-ink px-4 py-1 font-display text-xl text-night sm:text-2xl">
        {caption}
      </p>
      <p className={`speech-bubble absolute z-10 ${bubbleClassName}`}>
        {bubble}
      </p>
    </li>
  );
}

function Art({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 800 600"
      className="absolute inset-0 h-full w-full"
      stroke={OUTLINE}
      strokeWidth={8}
      strokeLinejoin="round"
      strokeLinecap="round"
      fill="none"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function MessageArt() {
  return (
    <Art>
      <rect width="800" height="600" fill="#3b1d8f" stroke="none" />
      <path
        d="M0 600 330 250 0 160ZM800 0 480 240 800 330ZM300 0l90 200L520 0Z"
        fill="#5a30c4"
        stroke="none"
      />
      <path d="M590 600c34-70 20-160-40-200-30-12-40 14-24 36l24 44-20 120Z" fill={SKIN} />
      <g transform="rotate(-8 400 330)">
        <rect x="270" y="90" width="270" height="560" rx="38" fill="#17152e" />
        <rect x="290" y="125" width="230" height="500" rx="18" fill="#cfe9ff" />
        <rect x="306" y="160" width="198" height="150" rx="18" fill="#fff" />
        <circle cx="478" cy="190" r="16" fill="#ff3b5c" />
        <path d="M330 190h110M330 225h146M330 260h90" stroke="#8a86ad" strokeWidth={12} />
        <rect x="326" y="335" width="158" height="54" rx="14" fill="#ff3b5c" />
        <path d="M368 362h74" stroke="#fff" strokeWidth={12} />
      </g>
      <path
        d="M235 600c-20-90-10-150 40-190 26-14 42 10 26 34l-22 50 14 106Z"
        fill={SKIN}
      />
      <path
        d="M620 150l60-44M640 220h76M190 250l-70-10"
        stroke="#ffd23f"
        strokeWidth={14}
      />
    </Art>
  );
}

function CallerArt() {
  return (
    <Art>
      <rect width="800" height="600" fill="#0d2b33" stroke="none" />
      <g fill="#134a50">
        <rect x="40" y="70" width="180" height="130" rx="10" />
        <rect x="40" y="225" width="180" height="130" rx="10" />
        <rect x="580" y="90" width="180" height="130" rx="10" />
        <rect x="580" y="245" width="180" height="130" rx="10" />
      </g>
      <path
        d="M65 100h90M65 130h120M65 160h60M65 258h120M65 290h70M605 120h110M605 150h80M605 278h60M605 310h120"
        stroke="#2bf59a"
      />
      <circle cx="400" cy="300" r="230" fill="#2bf59a" opacity="0.16" stroke="none" />
      <path d="m292 190-22-130 96 62ZM508 190l22-130-96 62Z" fill="#2b2350" />
      <path
        d="M150 600c10-150 90-190 150-210C270 160 340 90 400 90s130 70 100 300c60 20 140 60 150 210Z"
        fill="#2b2350"
      />
      <path
        d="M320 330c-20-130 30-185 80-185s100 55 80 185c-20 60-140 60-160 0Z"
        fill="#07060f"
      />
      <path
        d="m342 258 42 18-40 12ZM458 258l-42 18 40 12Z"
        fill="#ff3b5c"
        stroke="#ff3b5c"
      />
      <path d="M352 326q48 34 96 0l-12 22q-36 20-72 0Z" fill="#fff" strokeWidth={5} />
      <g transform="rotate(16 530 300)">
        <rect x="496" y="215" width="58" height="150" rx="14" fill="#8a86ad" />
        <path d="M480 290h74M480 320h74M482 350h70" stroke={SKIN} strokeWidth={26} />
      </g>
    </Art>
  );
}

function CodeArt() {
  return (
    <Art>
      <rect width="800" height="600" fill="#ff7a2e" stroke="none" />
      <path
        d="M400 330 0 120V0h80ZM400 330 260 0h150ZM400 330 620 0h180ZM400 330 800 190v160ZM400 330 800 500v100H700ZM400 330 480 600H320ZM400 330 130 600H0v-80ZM400 330 0 400V260Z"
        fill="#ffb13d"
        stroke="none"
      />
      <g transform="rotate(6 400 340)">
        <rect x="140" y="210" width="520" height="260" rx="36" fill="#17152e" />
        <rect x="168" y="236" width="464" height="208" rx="18" fill="#fff" />
        {["4", "8", "2", "1", "?", "?"].map((digit, index) => (
          <g key={index}>
            <rect
              x={186 + index * 72}
              y="290"
              width="62"
              height="96"
              rx="12"
              fill={digit === "?" ? "#ffd23f" : "#ffc4cf"}
              strokeWidth={6}
            />
            <text
              x={217 + index * 72}
              y="360"
              textAnchor="middle"
              fontSize="62"
              className="font-display"
              fill={OUTLINE}
              stroke="none"
            >
              {digit}
            </text>
          </g>
        ))}
      </g>
      <path
        d="M420 620c-10-70 10-120 40-160l-40-60c-10-30 24-44 44-20l90 110c50 30 60 80 50 130Z"
        fill={SKIN}
      />
    </Art>
  );
}

function StopArt() {
  return (
    <>
      <Art>
        <rect width="800" height="600" fill="#ff3b5c" stroke="none" />
        <path
          d="m400 20 60 120 120-80-10 130 170-10-110 110 130 70-150 40 60 130-140-50-30 110-100-90-100 90-30-110-140 50 60-130-150-40 130-70L60 180l170 10-10-130 120 80Z"
          fill="#ffd23f"
        />
      </Art>
      <Owl
        mood="warn"
        className="absolute bottom-0 left-1/2 h-[82%] -translate-x-1/2"
      />
    </>
  );
}

/** Tilted film strip that plays as the visitor scrolls down. */
export function ComicStrip() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const played = useTransform(scrollYProgress, [0.08, 0.92], [0, 1]);
  const transform = useMotionTemplate`translateX(calc(${played} * max(0px, 100% - 100vw)))`;

  return (
    <section ref={section} className="relative h-[350vh] bg-warning text-night">
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-8 overflow-hidden">
        <h2 className="px-6 text-center font-display text-5xl leading-none sm:text-8xl">
          فيلم يتكرر كل يوم
        </h2>
        <div className="-mx-4 -rotate-2">
          <motion.div className="film-strip w-max" style={{ transform }}>
            <ol className="flex gap-5 px-8">
              <Panel
                caption="٩:١٤ الصبح"
                bubble="شحنتك معلقة! ادفع 1.500 د.ب"
                bubbleClassName="top-[10%] left-[4%] max-w-[42%]"
              >
                <MessageArt />
              </Panel>
              <Panel
                caption="بعد دقيقتين"
                bubble="معك البنك. بطاقتك بتتوقف، عطني الرمز!"
                bubbleClassName="bottom-[5%] left-[5%] max-w-[60%]"
              >
                <CallerArt />
              </Panel>
              <Panel
                caption="وصل الرمز"
                bubble="لحظة... أربعة، ثمانية..."
                bubbleClassName="top-[12%] left-[6%] max-w-[60%]"
              >
                <CodeArt />
              </Panel>
              <Panel
                caption="في آخر ثانية"
                bubble="وقف! سكّر الخط!"
                bubbleClassName="top-[5%] left-[4%] max-w-[46%]"
              >
                <StopArt />
              </Panel>
            </ol>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
