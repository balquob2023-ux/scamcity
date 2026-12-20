import { Owl } from "@/components/owl";

export function Finale() {
  return (
    <section className="overflow-hidden bg-safe px-6 pt-28 text-center text-night">
      <h2 className="font-display text-[clamp(4.5rem,17vw,16rem)] leading-[0.9]">
        سكّر الخط.
        <br />
        كفو عليك!
      </h2>
      <p className="mx-auto mt-8 max-w-xl text-xl font-medium">
        البنك ما يطلب رمزك. أبد. وإذا شكيت، اتصل أنت على الرقم الرسمي.
      </p>
      <Owl mood="celebrate" className="mx-auto mt-24 -mb-4 w-72 sm:w-96" />
    </section>
  );
}
