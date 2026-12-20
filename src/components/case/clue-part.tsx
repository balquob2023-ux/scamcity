import type { MessagePart } from "@/lib/scenarios";

/** Clues are numbered in reading order across all the parts of a case. */
export function clueNumberAt(parts: MessagePart[], position: number) {
  return parts.slice(0, position + 1).filter((part) => typeof part !== "string")
    .length;
}

/** A piece of a message or call; its clue is highlighted once `revealed`. */
export function CluePart({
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
