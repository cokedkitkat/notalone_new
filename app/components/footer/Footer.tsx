import Link from "next/link";
import Logo from "../ui/Logo";

const groups = [
  {
    heading: "Explore",
    links: [
      { label: "Companions", href: "/#companions" },
      { label: "Games", href: "/#games" },
      { label: "Community", href: "/#community" },
    ],
  },
  {
    heading: "Trust",
    links: [
      { label: "Safety and product status", href: "/safety" },
      { label: "Privacy notice", href: "/privacy" },
      { label: "Terms of use", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-mist">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-6 pt-16 sm:grid-cols-[1.4fr_1fr_1fr] sm:px-8 lg:px-12">
        <div>
          <Link href="/" aria-label="NOT ALONE home">
            <Logo size={30} />
          </Link>
          <p className="mt-4 max-w-[18rem] text-[15px] text-ink-soft">An early preview of a place to talk, play and unwind.</p>
        </div>
        {groups.map((g) => (
          <nav key={g.heading} aria-label={g.heading}>
            <p className="font-extrabold text-ink">{g.heading}</p>
            <ul className="mt-3 space-y-2">
              {g.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[15px] text-ink-soft transition-colors hover:text-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Big tinted wordmark. Decorative only, so screen readers skip it. */}
      <p
        aria-hidden="true"
        className="m-0 select-none whitespace-nowrap pb-2 pt-6 text-center text-[17.6vw] font-extrabold leading-[0.8] tracking-[-0.03em] transition-colors duration-500"
        style={{ color: "var(--c-soft)" }}
      >
        NOT ALONE
      </p>

      <p className="mx-auto max-w-7xl px-5 pb-8 pt-4 text-sm text-ink-soft sm:px-8 lg:px-12">
        © {new Date().getFullYear()} NOT ALONE
      </p>
    </footer>
  );
}
