import type { Metadata } from "next";
import { CityMap } from "@/components/city-map/city-map";

export const metadata: Metadata = {
  title: "خريطة المدينة | ScamCity",
  description: "اختر الحي اللي تبدأ منه التحقيق.",
};

export default function CityPage() {
  return <CityMap />;
}
