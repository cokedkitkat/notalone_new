import Link from "next/link";

const points = [
  {
    title: "They're AI.",
    body: "Companions can be warm and they can be wrong. Treat what they say as company, not as expert advice.",
  },
  {
    title: "Not a replacement for help.",
    body: "If you're in danger or thinking about hurting yourself, contact local emergency services or a crisis line right away.",
  },
  {
    title: "Keep it light for now.",
    body: "This is an early preview. Please don't share passwords, ID numbers or other sensitive details.",
  },
  {
    title: "Before anything goes live.",
    body: "We'll publish the privacy notice, the moderation rules and a way to delete your data before any account or chat opens.",
  },
];

export default function Trust() {
  return (
    <section id="trust" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2 className="max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
          Kind, and honest about what it is.
        </h2>

        <dl className="mt-12 grid gap-x-16 border-t-2 border-ink md:grid-cols-2">
          {points.map((p) => (
            <div key={p.title} className="border-b border-line py-7">
              <dt className="text-xl font-extrabold tracking-tight text-ink">{p.title}</dt>
              <dd className="mt-2 max-w-[28rem] text-[17px] leading-relaxed text-ink-soft">{p.body}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-8">
          <Link href="/safety" className="text-[17px] font-semibold text-ink underline decoration-2 underline-offset-4">
            Read the full safety and product status
          </Link>
        </p>
      </div>
    </section>
  );
}
