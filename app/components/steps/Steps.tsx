const steps = [
  { title: "Pick someone", body: "Choose the companion whose voice fits tonight." },
  { title: "Say hi", body: "Talk about your day, or about nothing in particular." },
  { title: "Play or unwind", body: "Switch to a game when talking gets heavy, or when it gets quiet." },
];

export default function Steps() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2 className="max-w-[14ch] text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
          It takes a minute to start.
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t-2 border-ink pt-5">
              <span className="text-6xl font-extrabold leading-none tracking-[-0.05em]" style={{ color: "var(--c-strong)" }} aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-ink">{s.title}</h3>
              <p className="mt-2 max-w-[22rem] text-[17px] leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
