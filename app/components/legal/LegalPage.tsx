import Link from "next/link";

export default function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
      <Link href="/" className="text-[15px] font-semibold text-ink underline decoration-2 underline-offset-4">
        Back to NOT ALONE
      </Link>
      <h1 className="mt-10 text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1] tracking-[-0.03em] text-ink">{title}</h1>
      {intro && <p className="mt-6 max-w-[40rem] text-xl leading-relaxed text-ink-soft">{intro}</p>}
      <div className="mt-10 space-y-5 text-[17px] leading-relaxed text-ink [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:tracking-tight [&_p]:max-w-[40rem]">
        {children}
      </div>
    </main>
  );
}
