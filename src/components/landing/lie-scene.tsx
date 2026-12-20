"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";

const WORDS =
  "المحتال ما يكسر بابك. يتصل عليك، يخوفك، يستعجلك، وينتظرك تفتح له بنفسك. كل اللي يبيه منك ستة أرقام.".split(
    " ",
  );

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export function LieScene() {
  const text = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: text,
    offset: ["start 0.85", "end 0.5"],
  });

  return (
    <section className="overflow-hidden bg-danger px-6 pt-44 pb-48 text-center text-night">
      <motion.h2
        className="relative mx-auto w-fit font-display text-[clamp(5.5rem,21vw,20rem)] leading-[0.95]"
        initial="clean"
        whileInView="sprayed"
        viewport={{ once: true, amount: 0.6 }}
      >
        مبروك
        <br />
        فزت!
        <motion.span
          className="spray absolute inset-0 flex items-center justify-center text-[1.15em] text-ink"
          variants={{
            clean: { opacity: 0, scale: 1.7, rotate: -22 },
            sprayed: { opacity: 1, scale: 1, rotate: -10 },
          }}
          transition={{ type: "spring", stiffness: 260, damping: 17, delay: 0.35 }}
        >
          كذب
          {/* Paint drips */}
          <span className="absolute top-[62%] left-[34%] h-[0.42em] w-[0.035em] rounded-full bg-ink" />
          <span className="absolute top-[60%] left-[47%] h-[0.26em] w-[0.03em] rounded-full bg-ink" />
          <span className="absolute top-[58%] left-[66%] h-[0.5em] w-[0.035em] rounded-full bg-ink" />
        </motion.span>
      </motion.h2>

      <p
        ref={text}
        className="relative mx-auto mt-28 max-w-5xl font-display text-4xl leading-tight sm:text-7xl sm:leading-[1.15]"
      >
        {WORDS.map((word, index) => (
          <Word
            key={index}
            progress={scrollYProgress}
            range={[index / WORDS.length, (index + 1) / WORDS.length]}
          >
            {word}
          </Word>
        ))}
      </p>
    </section>
  );
}
