import Link from "next/link";
import { Fox } from "@/components/fox";
import { Owl } from "@/components/owl";
import { DISTRICTS, type District } from "@/lib/districts";
import { usePoints } from "@/lib/progress";

function focusOnMount(element: HTMLElement | null) {
  element?.focus();
}

export function CaseResults({
  district,
  score,
  total,
  onRestart,
}: {
  district: District;
  score: number;
  total: number;
  onRestart: () => void;
}) {
  const points = usePoints();
  const position = DISTRICTS.findIndex(({ id }) => id === district.id);
  const nextDistrict: District | undefined = DISTRICTS[position + 1];
  const missing = nextDistrict ? nextDistrict.pointsToUnlock - points : 0;
  const won = score >= total / 2;

  return (
    <section
      className={`flex flex-1 flex-col items-center justify-center px-5 py-10 text-center text-night ${
        won ? "bg-safe" : "bg-danger"
      }`}
    >
      {won ? (
        <Owl mood="celebrate" className="w-56 sm:w-72" />
      ) : (
        <Fox className="case-still w-48 sm:w-60" />
      )}
      <h1
        ref={focusOnMount}
        tabIndex={-1}
        className="mt-6 font-display text-6xl leading-none outline-none sm:text-8xl"
      >
        {score === total
          ? "ما يفوتك شي!"
          : won
            ? "كفو، محقق شاطر"
            : "ثعلوب غلبك هالمرة"}
      </h1>
      <p className="mt-4 font-display text-3xl sm:text-4xl">
        {score} من {total} نقطة
      </p>
      {!nextDistrict && won && (
        <p className="mt-3 text-xl font-bold">وصلت آخر أحياء المدينة!</p>
      )}
      {nextDistrict && (
        <p className="mt-3 text-xl font-bold">
          {missing > 0
            ? `باقي لك ${missing} نقطة وينفتح ${nextDistrict.name}.`
            : `انفتح لك ${nextDistrict.name}!`}
        </p>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/city" className="comic-button bg-warning">
          ارجع للخريطة
        </Link>
        <button
          type="button"
          className="comic-button cursor-pointer bg-ink"
          onClick={onRestart}
        >
          العب مرة ثانية
        </button>
      </div>
    </section>
  );
}
