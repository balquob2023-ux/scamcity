export type DistrictId = "messages" | "calls" | "shops";

export type District = {
  id: DistrictId;
  name: string;
  /** One-line teaser of the trick used here. */
  hook: string;
  /** What the owl says when the player picks this district. */
  briefing: string;
  /** Points the player needs before the district opens. */
  pointsToUnlock: number;
  color: string;
  wall: string;
};

/** In the order the player travels through them. */
export const DISTRICTS: District[] = [
  {
    id: "messages",
    name: "حي الرسايل",
    hook: "روابط، شحنات معلقة، وجوائز ما شاركت فيها.",
    briefing:
      "هني كل تلفون يرن برسالة. وحدة منهم صادقة، والباقي يبون بطاقتك. اقرا زين قبل ما تضغط.",
    pointsToUnlock: 0,
    color: "#8df3ff",
    wall: "#2456a8",
  },
  {
    id: "calls",
    name: "شارع الاتصالات",
    hook: "صوت واثق يقول لك: معك البنك.",
    briefing:
      "هالشارع كله أصوات واثقة. بيخوفونك وبيستعجلونك، وأنت بس عليك تسكر الخط.",
    pointsToUnlock: 100,
    color: "#ff9ed2",
    wall: "#6a21a6",
  },
  {
    id: "shops",
    name: "سوق المتاجر المزيفة",
    hook: "خصم 90٪ على بضاعة ما بتوصلك.",
    briefing:
      "كل شي هني رخيص زيادة عن اللزوم. ثعلوب فاتح نص المحلات، فلا تدفع قبل ما تتأكد.",
    pointsToUnlock: 250,
    color: "#ffb84d",
    wall: "#a8401f",
  },
];
