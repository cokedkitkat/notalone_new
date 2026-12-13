"use client";

import dynamic from "next/dynamic";
import TicTacToe from "./TicTacToe";
import Glyph from "../companion/Glyph";
import { useCompanion } from "../companion/CompanionProvider";

// The chess rules library is only downloaded when this section is on its way into view.
const ChessGame = dynamic(() => import("./ChessGame"), {
  ssr: false,
  loading: () => (
    <div className="aspect-square w-full max-w-[36rem] rounded-2xl border-[3px] border-ink bg-white/60" aria-hidden="true" />
  ),
});

export default function Games() {
  const { active } = useCompanion();

  return (
    <section id="games" className="scroll-mt-16 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <h2 className="max-w-[16ch] text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
          Play something together.
        </h2>
        <p className="mt-5 max-w-[34rem] text-lg text-ink-soft">
          Take on {active.name} at chess or Tic Tac Toe. Both games run right here on this page, so go ahead and try.
        </p>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
          <div className="rounded-[2rem] bg-white p-5 sm:p-8">
            <h3 className="mb-5 text-2xl font-extrabold tracking-tight text-ink">Chess</h3>
            <ChessGame />
          </div>

          <div className="flex flex-col gap-6">
            <div
              className="flex items-start gap-4 rounded-[2rem] p-5 transition-colors duration-500 sm:p-7"
              style={{ backgroundColor: active.soft }}
            >
              <span
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/70"
                style={{ color: active.strong }}
              >
                <Glyph id={active.id} size={28} />
              </span>
              <div>
                <p className="text-lg font-extrabold leading-tight text-ink">You&apos;re playing {active.name}</p>
                <p className="voice mt-2 text-[21px] leading-snug text-ink">&ldquo;{active.gameLine}&rdquo;</p>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-5 sm:p-8">
              <h3 className="mb-5 text-2xl font-extrabold tracking-tight text-ink">Tic Tac Toe</h3>
              <TicTacToe />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
