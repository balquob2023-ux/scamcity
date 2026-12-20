"use client";

import Link from "next/link";
import { useState } from "react";
import { CaseResults } from "@/components/case/case-results";
import { PhoneCall } from "@/components/case/phone-call";
import { PhoneMessage } from "@/components/case/phone-message";
import { Fox } from "@/components/fox";
import { Owl } from "@/components/owl";
import type { District } from "@/lib/districts";
import { saveScore } from "@/lib/progress";
import {
  POINTS_PER_CASE,
  type MessagePart,
  type Scenario,
} from "@/lib/scenarios";
import "./case.css";

/** Moves keyboard and screen-reader focus to a heading when it appears. */
function focusOnMount(element: HTMLElement | null) {
  element?.focus();
}

const VERDICT_TITLES = {
  message: {
    scam: { right: "كشفته!", wrong: "صادك ثعلوب!" },
    real: { right: "صح، هذي صادقة", wrong: "هذي كانت صادقة" },
  },
  call: {
    scam: { right: "سكّرته في وجهه!", wrong: "صادك ثعلوب!" },
    real: { right: "صح، مكالمة عادية", wrong: "سكّرت على مكالمة صادقة" },
  },
};

function cluesOf(scenario: Scenario) {
  const parts: MessagePart[] = [scenario.sender, ...scenario.message];
  return parts.flatMap((part) => (typeof part === "string" ? [] : [part.clue]));
}

export function CaseRunner({
  district,
  scenarios,
}: {
  district: District;
  scenarios: Scenario[];
}) {
  // One entry per answered case: was the player right?
  const [results, setResults] = useState<boolean[]>([]);
  const [index, setIndex] = useState(0);
  // How many lines of the current call the player has listened to.
  const [heard, setHeard] = useState(0);

  const score = results.filter(Boolean).length * POINTS_PER_CASE;
  const scenario = scenarios[index];
  const answered = results.length > index;
  const isCall = scenario?.kind === "call";
  const isLast = index === scenarios.length - 1;

  function answer(saysScam: boolean) {
    if (answered) return;
    setResults([...results, saysScam === scenario.isScam]);
  }

  /** Staying on the line after the last sentence means trusting the caller. */
  function listen() {
    if (heard < scenario.message.length) setHeard(heard + 1);
    else answer(false);
  }

  function next() {
    if (isLast) saveScore(district.id, score);
    setIndex(index + 1);
    setHeard(0);
  }

  function restart() {
    setResults([]);
    setIndex(0);
    setHeard(0);
  }

  return (
    <main className="case-stage flex min-h-svh flex-col">
      <header className="flex items-center justify-between gap-4 border-b-4 border-line bg-night px-5 py-3">
        <Link href="/city" className="font-display text-xl sm:text-2xl">
          <span aria-hidden="true">→ </span>الخريطة
        </Link>
        <ol className="flex gap-1.5 sm:gap-2">
          {scenarios.map(({ id }, step) => (
            <li
              key={id}
              className="case-step"
              data-state={
                step < results.length
                  ? results[step]
                    ? "right"
                    : "wrong"
                  : step === index
                    ? "current"
                    : "waiting"
              }
            >
              <span className="sr-only">
                القضية {step + 1}
                {step < results.length && (results[step] ? ": صح" : ": غلط")}
              </span>
            </li>
          ))}
        </ol>
        <p className="rounded-full border-4 border-warning px-4 font-display text-xl text-warning">
          {score} نقطة
        </p>
      </header>

      {scenario ? (
        <div className="mx-auto grid w-full max-w-6xl flex-1 content-center items-center gap-8 px-5 py-8 md:grid-cols-2 md:gap-14">
          {scenario.kind === "call" ? (
            <PhoneCall
              key={scenario.id}
              scenario={scenario}
              heard={heard}
              revealed={answered}
              onListen={listen}
              onHangUp={() => answer(true)}
            />
          ) : (
            <PhoneMessage
              key={scenario.id}
              scenario={scenario}
              revealed={answered}
            />
          )}

          {answered ? (
            <Verdict
              key={`${scenario.id}-verdict`}
              scenario={scenario}
              correct={results[index]}
              nextLabel={isLast ? "شوف النتيجة" : "القضية الجاية"}
              onNext={next}
            />
          ) : (
            <section
              key={`${scenario.id}-question`}
              className={isCall ? "order-first md:order-none" : undefined}
            >
              <p className="font-display text-2xl text-warning">
                القضية {index + 1} من {scenarios.length}
              </p>
              <p className="mt-2 text-xl leading-8">{scenario.context}</p>
              <h1
                ref={focusOnMount}
                tabIndex={-1}
                className="mt-4 font-display text-5xl leading-none outline-none sm:mt-6 sm:text-7xl"
              >
                {isCall ? "تكمل ولا تسكّر؟" : "احتيال ولا حقيقي؟"}
              </h1>
              {!isCall && (
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    className="comic-button cursor-pointer bg-danger px-2!"
                    onClick={() => answer(true)}
                  >
                    احتيال
                  </button>
                  <button
                    type="button"
                    className="comic-button cursor-pointer bg-safe px-2!"
                    onClick={() => answer(false)}
                  >
                    حقيقي
                  </button>
                </div>
              )}
              <Owl
                mood="welcome"
                className="mx-auto mt-8 hidden w-52 md:block"
              />
            </section>
          )}
        </div>
      ) : (
        <CaseResults
          district={district}
          score={score}
          total={scenarios.length * POINTS_PER_CASE}
          onRestart={restart}
        />
      )}
    </main>
  );
}

function Verdict({
  scenario,
  correct,
  nextLabel,
  onNext,
}: {
  scenario: Scenario;
  correct: boolean;
  nextLabel: string;
  onNext: () => void;
}) {
  const { right, wrong } =
    VERDICT_TITLES[scenario.kind][scenario.isScam ? "scam" : "real"];
  const title = correct ? right : wrong;
  const tricked = scenario.isScam && !correct;

  return (
    <section
      className={`case-verdict rounded-3xl border-4 border-night p-5 text-night sm:p-7 ${
        correct ? "bg-safe" : "bg-danger"
      }`}
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1
            ref={focusOnMount}
            tabIndex={-1}
            className="font-display text-4xl leading-none outline-none sm:text-6xl"
          >
            {title}
          </h1>
          <p className="mt-2 font-display text-2xl">
            {correct ? `+${POINTS_PER_CASE} نقطة` : "ما عليه، شوف العلامات"}
          </p>
        </div>
        {tricked ? (
          <Fox className="case-still w-24 shrink-0 sm:w-32" />
        ) : (
          <Owl
            mood={correct ? "celebrate" : "warn"}
            className="w-28 shrink-0 sm:w-36"
          />
        )}
      </div>

      <ol className="mt-5 space-y-2">
        {cluesOf(scenario).map((clue, index) => (
          <li key={clue} className="flex gap-3 font-medium leading-7">
            <span className="case-number">{index + 1}</span>
            {clue}
          </li>
        ))}
      </ol>

      <p className="mt-5 rounded-2xl bg-night p-4 text-lg font-bold leading-8 text-ink">
        {scenario.lesson}
      </p>
      <button
        type="button"
        className="comic-button mt-5 w-full cursor-pointer bg-warning"
        onClick={onNext}
      >
        {nextLabel}
      </button>
    </section>
  );
}
