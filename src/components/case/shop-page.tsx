import { CluePart, clueNumberAt } from "@/components/case/clue-part";
import { ProductArt } from "@/components/case/product-art";
import type { MessagePart, ShopScenario } from "@/lib/scenarios";

/** What each entry of a shop's `message` is about, in order. */
const ROW_LABELS = ["الحساب", "السعر", "الشروط", "التقييمات", "الدفع"];

/**
 * A shop page the player inspects. Tapping a row marks it as suspicious;
 * `flagged` holds the marked positions (0 is the shop's name).
 */
export function ShopPage({
  scenario,
  flagged,
  revealed,
  onToggle,
  onBuy,
  onSkip,
}: {
  scenario: ShopScenario;
  flagged: number[];
  revealed: boolean;
  onToggle: (position: number) => void;
  onBuy: () => void;
  onSkip: () => void;
}) {
  const parts: MessagePart[] = [scenario.sender, ...scenario.message];

  function row(position: number, label?: string) {
    const content = (
      <>
        {label && <span className="case-row-label">{label}</span>}
        <span className={label ? undefined : "font-display text-2xl"}>
          <CluePart
            part={parts[position]}
            number={clueNumberAt(parts, position)}
            revealed={revealed}
          />
        </span>
      </>
    );
    if (revealed) return <div className="case-row">{content}</div>;
    return (
      <button
        type="button"
        className="case-row"
        aria-pressed={flagged.includes(position)}
        onClick={() => onToggle(position)}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className="case-phone"
      data-tone={revealed ? (scenario.isScam ? "scam" : "real") : undefined}
    >
      <div className="case-screen case-shop">
        {row(0)}
        <ProductArt product={scenario.product} />
        <div className="mt-2 space-y-1.5">
          {ROW_LABELS.map((label, index) => (
            <div key={label}>{row(index + 1, label)}</div>
          ))}
        </div>

        {revealed ? (
          <p className="case-stamp font-display">
            {scenario.isScam ? "احتيال" : "حقيقي"}
          </p>
        ) : (
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              className="case-call-button bg-safe"
              onClick={onBuy}
            >
              أشتري
            </button>
            <button
              type="button"
              className="case-call-button bg-danger"
              onClick={onSkip}
            >
              ما أشتري
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
