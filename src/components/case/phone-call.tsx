import { CluePart, clueNumberAt } from "@/components/case/clue-part";
import type { Scenario } from "@/lib/scenarios";

/**
 * A phone call, one line at a time. `heard` is how many lines the caller has
 * said; 0 means the phone is still ringing. Every line shows once `revealed`.
 */
export function PhoneCall({
  scenario,
  heard,
  revealed,
  onListen,
  onHangUp,
}: {
  scenario: Scenario;
  heard: number;
  revealed: boolean;
  onListen: () => void;
  onHangUp: () => void;
}) {
  const parts = [scenario.sender, ...scenario.message];
  const ringing = heard === 0 && !revealed;
  const lines = revealed ? scenario.message : scenario.message.slice(0, heard);

  return (
    <div
      className="case-phone"
      data-tone={revealed ? (scenario.isScam ? "scam" : "real") : undefined}
    >
      <div className="case-screen case-call">
        <div className="text-center">
          <div
            className="case-caller"
            data-ringing={ringing || undefined}
            aria-hidden="true"
          >
            <svg viewBox="0 0 48 48" className="w-9">
              <path
                d="M15 7c-8 5-8 15 5 26s24 11 27 4l-9-8-6 3c-5-2-8-6-10-11l3-6Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <p className="mt-2 text-xl font-bold">
            <CluePart
              part={scenario.sender}
              number={clueNumberAt(parts, 0)}
              revealed={revealed}
            />
          </p>
          <p className="text-sm font-medium opacity-80">
            {ringing ? "يتصل بك..." : revealed ? "انتهت المكالمة" : "على الخط"}
          </p>
        </div>

        <ol className="mt-3 space-y-2" aria-live="polite">
          {lines.map((line, index) => (
            <li key={index} className="case-line">
              <CluePart
                part={line}
                number={clueNumberAt(parts, index + 1)}
                revealed={revealed}
              />
            </li>
          ))}
        </ol>

        {revealed ? (
          <p className="case-stamp font-display">
            {scenario.isScam ? "احتيال" : "حقيقي"}
          </p>
        ) : (
          <div className="mt-4 flex gap-3">
            {/* One button for both steps, so keyboard focus stays on it */}
            <button
              type="button"
              className="case-call-button bg-safe"
              onClick={onListen}
            >
              {ringing ? "رد" : "كمل معاه"}
            </button>
            {!ringing && (
              <button
                type="button"
                className="case-call-button bg-danger"
                onClick={onHangUp}
              >
                سكّر الخط
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
