import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseRunner } from "@/components/case/case-runner";
import { DISTRICTS } from "@/lib/districts";
import { SCENARIOS } from "@/lib/scenarios";

export function generateStaticParams() {
  return DISTRICTS.filter(({ id }) => SCENARIOS[id]).map(({ id }) => ({
    district: id,
  }));
}

function findDistrict(id: string) {
  return DISTRICTS.find((district) => district.id === id);
}

export async function generateMetadata({
  params,
}: PageProps<"/city/[district]">): Promise<Metadata> {
  const district = findDistrict((await params).district);
  return { title: `${district?.name ?? "حي غير موجود"} | ScamCity` };
}

export default async function DistrictPage({
  params,
}: PageProps<"/city/[district]">) {
  const district = findDistrict((await params).district);
  const scenarios = district && SCENARIOS[district.id];
  if (!scenarios) notFound();

  return <CaseRunner district={district} scenarios={scenarios} />;
}
