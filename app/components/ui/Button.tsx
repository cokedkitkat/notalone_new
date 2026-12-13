import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "light" | "outline";
  className?: string;
  external?: boolean;
};

const variants = {
  primary: "bg-ink text-white hover:bg-[#2d3085]",
  light: "bg-white text-ink hover:bg-[#eceefb]",
  outline: "border-2 border-ink/25 text-ink hover:border-ink hover:bg-white/60",
};

export default function Button({ children, href, variant = "primary", className = "", external = false }: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-colors duration-150 active:scale-[0.98] ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
