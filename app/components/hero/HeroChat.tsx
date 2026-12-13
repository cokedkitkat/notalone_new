"use client";

import { useEffect, useState } from "react";
import Glyph from "../companion/Glyph";
import { companions } from "../companion/data";
import { useCompanion } from "../companion/CompanionProvider";

// 0 = nothing yet, 1 = your message, 2 = they are typing, 3 = their reply
type Stage = 0 | 1 | 2 | 3;

export default function HeroChat() {
  const { active, setActive } = useCompanion();
  const [stage, setStage] = useState<Stage>(3);

  // Replays the little conversation whenever a different companion is picked.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStage(3);
      return;
    }
    setStage(0);
    const timers = [
      window.setTimeout(() => setStage(1), 350),
      window.setTimeout(() => setStage(2), 1300),
      window.setTimeout(() => setStage(3), 2500),
    ];
    return () => timers.forEach(window.clearTimeout);
  }, [active.id]);

  return (
    <div className="relative mx-auto w-full max-w-[30rem]">
      {/* A tilted block in the companion's colour sits behind the chat and changes with the pick. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -rotate-3 rounded-[2.25rem] transition-colors duration-500 sm:-inset-x-3"
        style={{ backgroundColor: active.soft }}
      />

      <div className="relative rounded-[2rem] bg-white p-1.5 shadow-[0_30px_60px_-30px_rgba(31,33,96,0.35)]">
        <div className="flex items-center gap-3 px-4 pb-3 pt-4">
          <span
            className="flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-500"
            style={{ backgroundColor: active.soft, color: active.strong }}
          >
            <Glyph id={active.id} size={22} />
          </span>
          <div className="min-w-0 flex-1 leading-tight">
            <p className="font-bold text-ink">{active.name}</p>
            <p className="truncate text-sm text-ink-soft">{active.role}</p>
          </div>
          <p className="text-sm text-ink-soft">2:14 a.m.</p>
        </div>

        <div className="flex min-h-[13rem] flex-col gap-3 px-4 pb-4 pt-2" aria-live="polite">
          {stage >= 1 && (
            <p
              key={`u-${active.id}`}
              className="message-in ml-auto max-w-[85%] rounded-[1.4rem] rounded-br-md bg-ink px-4 py-3 text-[15px] leading-snug text-white"
            >
              {active.user}
            </p>
          )}

          {stage === 2 && (
            <div className="message-in flex w-fit items-center gap-1.5 rounded-[1.4rem] rounded-bl-md bg-mist px-4 py-4" aria-label={`${active.name} is typing`}>
              {[0, 1, 2].map((i) => (
                <span key={i} className="typing-dot h-2 w-2 rounded-full bg-ink-soft" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          )}

          {stage >= 3 && (
            <p
              key={`r-${active.id}`}
              className="voice message-in max-w-[90%] rounded-[1.4rem] rounded-bl-md bg-mist px-4 py-3 text-[18px] leading-snug text-ink"
            >
              {active.reply}
            </p>
          )}
        </div>
      </div>

      <div className="relative mt-7 flex items-center justify-center gap-2.5" role="group" aria-label="Choose a companion">
        {companions.map((c) => {
          const isActive = c.id === active.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setActive(c.id)}
              aria-pressed={isActive}
              aria-label={`${c.name}, ${c.role}`}
              title={c.name}
              className={`flex h-12 w-12 items-center justify-center rounded-full transition-all duration-200 ${
                isActive ? "scale-110 ring-[3px] ring-ink ring-offset-2 ring-offset-mist" : "opacity-80 hover:scale-105 hover:opacity-100"
              }`}
              style={{ backgroundColor: c.soft, color: c.strong }}
            >
              <Glyph id={c.id} size={22} />
            </button>
          );
        })}
      </div>
      <p className="relative mt-4 text-center text-sm text-ink-soft">
        Example chat with {active.name}. Tap a friend to meet another.
      </p>
    </div>
  );
}
