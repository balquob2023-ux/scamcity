import type { Metadata } from "next";
import { CityMap } from "@/components/city-map/city-map";

export const metadata: Metadata = {
  title: "خريطة المدينة | ScamCity",
  description: "اختر الحي اللي تبدأ منه التحقيق.",
};

export default function CityPage() {
  // Scores arrive with accounts in phase 4; until then everyone starts at zero.
  return <CityMap points={0} />;
}
