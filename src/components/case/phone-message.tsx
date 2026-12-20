import type { MessagePart, Scenario } from "@/lib/scenarios";

function Part({
  part,
  number,
  revealed,
}: {
  part: MessagePart;
  number: number;
  revealed: boolean;
}) {
  if (typeof part === "string") return part;
  if (!revealed) return <bdi>{part.text}</bdi>;
  return (
    <mark className="case-clue">
      <span className="case-number me-1">{number}</span>
      <bdi>{part.text}</bdi>
    </mark>
  );
}

/** The phone with the message. Clues are numbered once `revealed`. */
export function PhoneMessage({
  scenario,
  revealed,
}: {
  scenario: Scenario;
  revealed: boolean;
}) {
  const parts = [scenario.sender, ...scenario.message];
  // Clues are numbered in reading order, starting with the sender.
  const numberAt = (position: number) =>
    parts.slice(0, position + 1).filter((part) => typeof part !== "string")
      .length;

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
            <Part
              part={scenario.sender}
              number={numberAt(0)}
              revealed={revealed}
            />
          </p>
        </div>
        <p className="case-bubble">
          {scenario.message.map((part, index) => (
            <Part
              key={index}
              part={part}
              number={numberAt(index + 1)}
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
