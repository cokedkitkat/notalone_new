"use client";

import Glyph from "../companion/Glyph";
import { companions } from "../companion/data";
import { useCompanion } from "../companion/CompanionProvider";
import Button from "../ui/Button";
import { APP_URL } from "../../lib/site";

export default function CompanionStrip() {
  const { active, setActive } = useCompanion();

  return (
    <section id="companions" className="scroll-mt-16 bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2 className="max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
          Six companions, six ways to spend an evening.
        </h2>
        <p className="mt-5 max-w-[34rem] text-lg text-ink-soft">
          Tap one to meet them. Each has its own voice, its own colour, and its own idea of what helps.
        </p>

        <div className="mt-12 flex flex-col gap-3 md:h-[33rem] md:flex-row">
          {companions.map((c) => {
            const isActive = c.id === active.id;
            return (
              <article
                key={c.id}
                className={`relative overflow-hidden rounded-[1.75rem] transition-[flex-grow,background-color] duration-500 ease-out md:min-w-[4.25rem] ${
                  isActive ? "md:flex-[7_1_0%]" : "md:flex-[1_1_0%]"
                }`}
                style={{ backgroundColor: c.soft }}
              >
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => setActive(c.id)}
                    aria-expanded={isActive}
                    aria-controls={`companion-${c.id}`}
                    className="flex w-full items-center gap-4 p-4 text-left md:absolute md:left-0 md:top-0 md:flex-col md:items-start md:gap-5 md:p-3 lg:p-5"
                  >
                    <span
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/70 md:h-12 md:w-12 lg:h-14 lg:w-14"
                      style={{ color: c.strong }}
                    >
                      <Glyph id={c.id} size={28} />
                    </span>
                    <span
                      className={`text-2xl font-extrabold tracking-tight text-ink md:[writing-mode:vertical-rl] md:text-3xl md:transition-opacity md:duration-300 ${
                        isActive ? "md:opacity-0" : "md:opacity-100"
                      }`}
                    >
                      {c.name}
                    </span>
                    <span className="ml-auto text-sm font-medium text-ink-soft md:hidden">{isActive ? "Hide" : "Meet"}</span>
                  </button>
                </h3>

                <div
                  id={`companion-${c.id}`}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out md:absolute md:bottom-0 md:left-0 md:top-24 md:block md:w-[clamp(18rem,40vw,36rem)] md:transition-opacity md:duration-500 ${
                    isActive ? "grid-rows-[1fr] md:opacity-100 md:delay-150" : "grid-rows-[0fr] md:pointer-events-none md:opacity-0"
                  }`}
                  inert={!isActive}
                >
                  <div className="overflow-hidden md:h-full">
                    <div className="flex h-full flex-col px-5 pb-6 md:px-8 md:pb-8">
                      <p className="hidden font-extrabold tracking-[-0.03em] text-ink md:block md:text-6xl">{c.name}</p>
                      <p className="text-base font-semibold text-ink md:mt-1">
                        {c.role}
                      </p>
                      <p className="mt-4 max-w-[26rem] text-lg text-ink-soft">{c.tagline}</p>

                      <div className="mt-6 md:mt-auto">
                        <p className="voice max-w-[28rem] text-[21px] leading-snug text-ink md:text-2xl">
                          &ldquo;{c.reply}&rdquo;
                        </p>
                        <Button href={APP_URL} external className="mt-6">
                          Chat with {c.name}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
