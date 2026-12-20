import { CityScene } from "@/components/city-scene";
import { ComicStrip } from "@/components/landing/comic-strip";
import { Districts } from "@/components/landing/districts";
import { Finale } from "@/components/landing/finale";
import { Hero } from "@/components/landing/hero";
import { LieScene } from "@/components/landing/lie-scene";
import { WarningTape } from "@/components/landing/warning-tape";

/** Roughens edges and adds overspray, so text looks spray-painted. */
function SprayFilter() {
  return (
    <svg className="absolute size-0" aria-hidden="true">
      <filter id="spray" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.035"
          numOctaves="3"
          seed="4"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="13"
          result="rough"
        />
        <feGaussianBlur in="rough" stdDeviation="11" result="mist" />
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.7"
          numOctaves="1"
          seed="9"
        />
        <feColorMatrix
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -14 7.4"
          result="specks"
        />
        <feComposite in="mist" in2="specks" operator="in" result="dust" />
        <feMerge>
          <feMergeNode in="dust" />
          <feMergeNode in="rough" />
        </feMerge>
      </filter>
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <SprayFilter />
      <Hero city={<CityScene />} />
      <WarningTape />
      <LieScene />
      <ComicStrip />
      <Districts />
      <Finale />
    </main>
  );
}
