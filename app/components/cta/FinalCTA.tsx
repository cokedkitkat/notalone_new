import Glyph from "../companion/Glyph";
import { companions } from "../companion/data";
import Button from "../ui/Button";
import { APP_URL } from "../../lib/site";

export default function FinalCTA() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="flex -space-x-3" aria-hidden="true">
          {companions.map((c) => (
            <span
              key={c.id}
              className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-ink"
              style={{ backgroundColor: c.soft, color: c.strong }}
            >
              <Glyph id={c.id} size={24} />
            </span>
          ))}
        </div>
        <h2 className="max-w-[12ch] text-[clamp(2.8rem,8vw,6.5rem)] font-extrabold leading-[0.96] tracking-[-0.035em]">
          Say hi tonight.
        </h2>
        <p className="max-w-[30rem] text-xl leading-relaxed text-white/80">
          Pick a companion and start with whatever is on your mind. Or start with a game.
        </p>
        <Button href={APP_URL} external variant="light" className="px-8 py-4 text-base">
          Start chatting
        </Button>
      </div>
    </section>
  );
}
