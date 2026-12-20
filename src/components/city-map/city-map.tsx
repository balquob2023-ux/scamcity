"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { MapGround } from "@/components/city-map/map-ground";
import { DistrictBuilding } from "@/components/district-building";
import { Fox } from "@/components/fox";
import { Owl } from "@/components/owl";
import { DISTRICTS } from "@/lib/districts";
import { usePoints } from "@/lib/progress";
import { SCENARIOS } from "@/lib/scenarios";
import "./city-map.css";

export function CityMap() {
  const points = usePoints();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = DISTRICTS[selectedIndex];
  const missingPoints = selected.pointsToUnlock - points;

  return (
    <main className="flex min-h-svh flex-col bg-night md:h-svh md:min-h-160">
      <header className="z-20 flex items-center justify-between gap-3 border-b-4 border-line px-4 py-3 whitespace-nowrap sm:px-5">
        <Link href="/" className="font-display text-xl sm:text-3xl" dir="ltr">
          ScamCity
        </Link>
        <h1 className="font-display text-xl sm:text-4xl">خريطة المدينة</h1>
        <p className="rounded-full border-4 border-warning px-3 font-display text-lg text-warning sm:px-4 sm:text-xl">
          {points} نقطة
        </p>
      </header>

      <div className="city-map" data-stop={selectedIndex}>
        <MapGround />

        {/* Before the buildings, so she never covers their names */}
        <div className="map-owl">
          {/* The key restarts the walk each time the owl changes stops */}
          <div key={selectedIndex} className="map-owl-walk">
            <Owl mood={missingPoints > 0 ? "warn" : "welcome"} />
          </div>
        </div>

        {DISTRICTS.map((district, index) => {
          const locked = points < district.pointsToUnlock;
          return (
            <button
              key={district.id}
              type="button"
              className="building map-stop"
              data-stop={index}
              data-lit={!locked}
              data-locked={locked || undefined}
              aria-pressed={index === selectedIndex}
              onClick={() => setSelectedIndex(index)}
              style={{ "--glow": district.color, "--delay": "0ms" } as CSSProperties}
            >
              <DistrictBuilding district={district} locked={locked} />
              <span className="map-label font-display">
                {district.name}
                {locked && <span className="sr-only"> (مسكر)</span>}
              </span>
            </button>
          );
        })}

        <div className="map-fox">
          <Fox className="w-full" />
        </div>
      </div>

      <section
        aria-live="polite"
        className="sticky bottom-0 z-20 border-t-4 border-night bg-warning px-5 py-4 text-night md:static md:py-5"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl">
              {selected.name}
            </h2>
            <p className="max-w-3xl font-medium sm:text-lg">
              {missingPoints > 0
                ? `هالحي مسكر للحين. اجمع ${missingPoints} نقطة وأفتحه لك.`
                : selected.briefing}
            </p>
          </div>
          {missingPoints <= 0 && SCENARIOS[selected.id] ? (
            <Link
              href={`/city/${selected.id}`}
              className="comic-button shrink-0 bg-safe text-center"
            >
              ابدأ التحقيق
            </Link>
          ) : (
            <p className="w-fit shrink-0 rounded-xl border-4 border-night px-5 py-1 font-display text-xl sm:text-2xl">
              {missingPoints > 0 ? "مسكر" : "القضايا تفتح قريباً"}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
