"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { Chase } from "@/components/landing/chase";
import { Owl } from "@/components/owl";

// The word's drawing area, with room above and below it. The camera flies into the alef, so this
// point must stay inside that letter.
const BOX = { x: 0, y: -75, width: 1000, height: 660 };
const CENTER = { x: BOX.x + BOX.width / 2, y: BOX.y + BOX.height / 2 };
const ALEF = { x: 821, y: 220 };
const MAX_ZOOM = 24;

// "احذر" in Lalezar as outlines: browsers stop drawing real text at the sizes
// this zoom reaches.
const WORD_PATH =
  "M169 488Q151 482 128 466Q104 450 93 437Q117 402 140 353Q164 303 180 252L250 275Q241 325 219 384Q205 420 190 449Q175 478 169 488ZM507 267Q515 267 518 279Q521 290 521 314Q521 338 518 349Q515 360 507 360Q488 360 468 350Q447 341 430 321Q424 331 411 349Q398 355 377 359Q356 363 331 363Q301 363 277 356Q279 310 294 267Q320 270 338 270Q368 270 393 264Q366 216 333 174L402 115Q420 141 432 164Q443 187 458 223Q466 241 472 250Q478 259 486 263Q494 267 507 267ZM371 82Q361 78 344 66Q327 54 320 46Q322 39 328 28Q334 17 342 7Q350 -2 356 -3Q362 -4 373 2Q384 8 394 17Q404 26 405 31Q407 38 394 57Q380 76 371 82ZM654 169Q696 196 718 208Q739 221 748 221Q747 250 742 269Q737 289 726 315Q713 314 707 314Q678 314 642 326Q629 331 617 336Q587 348 563 354Q539 360 507 360Q500 360 497 349Q494 338 494 314Q494 290 497 279Q499 267 507 267Q534 267 554 264Q573 260 604 253L617 250L648 243Q629 232 616 227Q602 222 586 219Q570 217 544 216L533 215L531 213Q533 194 539 171Q545 148 550 137Q561 135 570 135Q588 135 604 141Q620 147 637 157ZM780 359Q783 319 783 276Q783 196 777 82L858 77Q864 173 864 259Q864 314 862 348Q852 354 829 357Q806 361 783 362Z";

function zoomTransform(progress: number) {
  const zoom = Math.min(progress / 0.6, 1);
  const scale = MAX_ZOOM ** zoom;
  const pull = 1 - (1 - zoom) ** 3;
  const x = ALEF.x + (CENTER.x - ALEF.x) * pull;
  const y = ALEF.y + (CENTER.y - ALEF.y) * pull;
  return `translate(${x} ${y}) scale(${scale}) translate(${-ALEF.x} ${-ALEF.y})`;
}

/** `city` is seen through the giant word, then fills the screen on scroll. */
export function Hero({ city }: { city: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const word = useRef<SVGGElement>(null);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    word.current?.setAttribute("transform", zoomTransform(progress));
  });

  const cityScale = useTransform(scrollYProgress, [0, 0.7], [1.3, 1]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const nightOpacity = useTransform(scrollYProgress, [0, 0.14], [0.92, 0]);
  const introVisibility = useTransform(introOpacity, (opacity) =>
    opacity === 0 ? "hidden" : "visible",
  );
  const wallOpacity = useTransform(scrollYProgress, [0.55, 0.62], [1, 0]);
  const arrivalOpacity = useTransform(scrollYProgress, [0.55, 0.68], [0, 1]);
  const arrivalY = useTransform(scrollYProgress, [0.55, 0.75], ["40%", "0%"]);

  return (
    <section ref={section} className="relative h-[320vh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          className="absolute inset-0 motion-reduce:transform-none!"
          style={{ scale: cityScale }}
        >
          {city}
        </motion.div>

        {/* Keeps the word dark and readable until the camera moves in */}
        <motion.div
          className="absolute inset-0 bg-night motion-reduce:hidden"
          style={{ opacity: nightOpacity }}
        />

        <motion.div
          className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night via-night/25 to-transparent pt-24 motion-reduce:transform-none! motion-reduce:opacity-100!"
          style={{ opacity: arrivalOpacity, y: arrivalY }}
        >
          <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-2 px-6 pb-8 md:flex-row md:items-end md:justify-between">
            <div className="text-center md:pb-8 md:text-start">
              <h1 className="comic-outline font-display text-[clamp(4rem,11vw,10rem)] leading-[0.85]">
                مدينة <span className="block text-danger">الاحتيال</span>
              </h1>
              <Link href="/city" className="comic-button mt-8 bg-warning">
                ادخل المدينة
              </Link>
            </div>
            <div className="relative w-56 shrink-0 md:w-[min(30vw,26rem)]">
              <p className="speech-bubble absolute -top-16 left-1/2 w-max max-w-64 -translate-x-1/2 md:-top-24">
                هلا! أنا بومة المحققة. خلك قريب مني.
              </p>
              <Owl mood="welcome" className="w-full" />
            </div>
          </div>
        </motion.div>

        {/* Yellow wall with the word cut out of it. It is oversized so the
            shake never shows its edges. */}
        <motion.div
          className="pointer-events-none absolute inset-0 motion-reduce:hidden"
          style={{ opacity: wallOpacity }}
        >
          <svg className="chase-shake h-full w-full overflow-visible" aria-hidden="true">
            <defs>
              <mask id="hero-word" x="-5%" y="-5%" width="110%" height="110%">
                <rect x="-5%" y="-5%" width="110%" height="110%" fill="#fff" />
                <svg
                  viewBox={`${BOX.x} ${BOX.y} ${BOX.width} ${BOX.height}`}
                  width="100%"
                  height="100%"
                  overflow="visible"
                >
                  <g ref={word}>
                    <path d={WORD_PATH} fill="#000" />
                  </g>
                </svg>
              </mask>
            </defs>
            <rect
              x="-5%"
              y="-5%"
              width="110%"
              height="110%"
              className="fill-warning"
              mask="url(#hero-word)"
            />
          </svg>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between px-6 py-6 text-center text-night motion-reduce:hidden"
          style={{ opacity: introOpacity, visibility: introVisibility }}
        >
          <p className="font-display text-5xl leading-none" dir="ltr">
            <span className="sr-only">ScamCity</span>
            {[..."ScamCity"].map((letter, index) => (
              <span
                key={index}
                aria-hidden="true"
                className="brand-letter"
                style={{ "--i": index } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </p>
          <Chase />
          <div>
            <p className="font-display text-3xl sm:text-5xl">
              في هالمدينة، كل رسالة ممكن تكون فخ
            </p>
            <p className="mt-3 animate-bounce text-lg font-bold">
              انزل تحت وادخل ↓
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
