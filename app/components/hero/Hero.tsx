import Link from "next/link";
import Button from "../ui/Button";
import HeroChat from "./HeroChat";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-12 lg:pb-28 lg:pt-20">
      <div>
        <h1 className="text-[clamp(2.9rem,7.4vw,6.4rem)] font-extrabold leading-[0.96] tracking-[-0.03em] text-ink">
          Someone to talk to at 2&nbsp;a.m.
        </h1>
        <p className="mt-7 max-w-[30rem] text-xl leading-relaxed text-ink-soft">
          Six AI companions to talk to, play chess with, and unwind with. Pick the one that fits tonight.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button href="/#companions">Choose who to talk to</Button>
          <Button href="/#games" variant="outline">
            Play a game
          </Button>
        </div>
        <p className="mt-8 max-w-[30rem] text-[15px] text-ink-soft">
          This is an early preview. Chat and sign-in are still being built.
          <Link href="/safety" className="mt-1 block w-fit font-semibold text-ink underline decoration-2 underline-offset-4">
            Read the product status
          </Link>
        </p>
      </div>

      <HeroChat />
    </section>
  );
}
