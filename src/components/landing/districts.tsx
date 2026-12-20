"use client";

import { useInView } from "motion/react";
import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { DistrictBuilding } from "@/components/district-building";
import { DISTRICTS, type District } from "@/lib/districts";

function DistrictPreview({
  district,
  index,
}: {
  district: District;
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { margin: "-30% 0px -25% 0px" });

  return (
    <li
      ref={ref}
      data-lit={lit}
      className="building"
      style={
        {
          "--glow": district.color,
          "--delay": `${index * 180}ms`,
        } as CSSProperties
      }
    >
      <DistrictBuilding district={district} />
      <div className="border-t-8 border-line pt-5 text-center">
        <h3 className="building-name font-display text-4xl">{district.name}</h3>
        <p className="mt-2 text-lg text-muted">{district.hook}</p>
      </div>
    </li>
  );
}

export function Districts() {
  return (
    <section className="bg-night px-6 py-32 text-center">
      <h2 className="mx-auto max-w-6xl font-display text-6xl leading-none sm:text-9xl">
        وين تبدأ التحقيق؟
      </h2>
      <ul className="mx-auto mt-16 grid max-w-6xl gap-16 md:grid-cols-3 md:gap-0">
        {DISTRICTS.map((district, index) => (
          <DistrictPreview key={district.id} district={district} index={index} />
        ))}
      </ul>
      <Link href="/city" className="comic-button mt-16 bg-warning">
        افتح الخريطة
      </Link>
    </section>
  );
}
