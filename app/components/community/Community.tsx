import { companions } from "../companion/data";
import Button from "../ui/Button";
import { APP_URL } from "../../lib/site";

// Written by us to show the idea. These are not real people or real posts.
const posts = [
  { name: "Alex", who: "luna", text: "Talked to Luna about nothing and everything for two hours. Slept better than I have all week." },
  { name: "Sam", who: "blaze", text: "Four chess rematches against Blaze. I finally won one. Blaze demanded a victory speech." },
  { name: "Jordan", who: "ember", text: "Ember and I wrote a ghost story one line at a time. It's genuinely good. I'm a bit proud." },
] as const;

export default function Community() {
  return (
    <section id="community" className="scroll-mt-16 bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20 lg:px-12">
        <div>
          <h2 className="max-w-[14ch] text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink">
            Then, a room full of people like you.
          </h2>
          <p className="mt-5 max-w-[30rem] text-lg text-ink-soft">
            The community lounge is where people share good days, game streaks and stories.
          </p>
          <Button href={APP_URL} external className="mt-7">
            Visit the lounge
          </Button>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold text-ink-soft">Example posts, written by us to show the idea</p>
          <ul className="border-t-2 border-ink">
            {posts.map((post) => {
              const c = companions.find((x) => x.id === post.who)!;
              return (
                <li key={post.name} className="flex gap-4 border-b border-line py-6">
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-extrabold text-ink"
                    style={{ backgroundColor: c.soft }}
                    aria-hidden="true"
                  >
                    {post.name[0]}
                  </span>
                  <div>
                    <p className="font-bold text-ink">{post.name}</p>
                    <p className="mt-1 max-w-[32rem] text-[17px] leading-relaxed text-ink">{post.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
