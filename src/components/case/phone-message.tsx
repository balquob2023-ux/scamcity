import { CluePart, clueNumberAt } from "@/components/case/clue-part";
import type { Scenario } from "@/lib/scenarios";

/** The phone with the message. Clues are numbered once `revealed`. */
export function PhoneMessage({
  scenario,
  revealed,
}: {
  scenario: Scenario;
  revealed: boolean;
}) {
  const parts = [scenario.sender, ...scenario.message];

  return (
    <div
      className="case-phone"
      data-tone={revealed ? (scenario.isScam ? "scam" : "real") : undefined}
    >
      <div className="case-screen">
        <div className="flex items-center gap-3 border-b-2 border-night/15 pb-3">
          <span
            className="grid size-11 shrink-0 place-items-center rounded-full bg-night font-display text-2xl text-ink"
            aria-hidden="true"
          >
            ؟
          </span>
          <p className="text-lg font-bold">
            <CluePart
              part={scenario.sender}
              number={clueNumberAt(parts, 0)}
              revealed={revealed}
            />
          </p>
        </div>
        <p className="case-bubble">
          {scenario.message.map((part, index) => (
            <CluePart
              key={index}
              part={part}
              number={clueNumberAt(parts, index + 1)}
              revealed={revealed}
            />
          ))}
        </p>
        {revealed && (
          <p className="case-stamp font-display">
            {scenario.isScam ? "احتيال" : "حقيقي"}
          </p>
        )}
      </div>
    </div>
  );
}
