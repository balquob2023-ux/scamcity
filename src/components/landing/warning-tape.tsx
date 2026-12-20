const WARNINGS = [
  "لا تعطيهم الـ OTP!",
  "البنك ما يطلب رمزك",
  "لا تضغط الرابط",
];

function TapeRun({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0" aria-hidden={hidden || undefined}>
      {WARNINGS.map((warning) => (
        <li key={warning} className="flex items-center whitespace-nowrap">
          <span className="px-8">{warning}</span>
          <span aria-hidden="true">✖</span>
        </li>
      ))}
    </ul>
  );
}

/** Endless police-tape strip between scenes. */
export function WarningTape() {
  return (
    <div className="relative z-10 -my-14 overflow-x-clip">
      <div className="-mx-4 -rotate-2 border-y-8 border-night bg-warning py-3 text-night">
        {/* Four equal runs; the animation shifts by exactly two of them */}
        <div className="tape-track flex w-max font-display text-5xl sm:text-7xl">
          <TapeRun />
          <TapeRun hidden />
          <TapeRun hidden />
          <TapeRun hidden />
        </div>
      </div>
    </div>
  );
}
