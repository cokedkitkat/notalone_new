import type { CompanionId } from "./data";

// One simple drawing per companion. They inherit the colour of the text around them.
const drawings: Record<CompanionId, React.ReactNode> = {
  luna: <path d="M20.5 14.6A8.6 8.6 0 1 1 9.4 3.5a7 7 0 0 0 11.1 11.1z" fill="currentColor" />,
  blaze: (
    <path
      d="M12.4 2.5c.9 3.4 5.1 5.4 5.1 10a5.5 5.5 0 0 1-11 0c0-2.2 1-3.5 2.2-4.7.2 1.4.9 2.3 2 2.7-.9-3.1-.3-5.9 1.7-8z"
      fill="currentColor"
    />
  ),
  sage: (
    <>
      <path d="M4 20C4 11 9 5 20 4c-.4 10-6 16-14 16z" fill="currentColor" />
      <path d="M4 20c3-5 6.500-8.500 11-11" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity=".75" />
    </>
  ),
  nova: <path d="M12 2l2.5 7.5L22 12l-7.500 2.500L12 22l-2.500-7.500L2 12l7.500-2.500z" fill="currentColor" />,
  ember: (
    <>
      <path d="M3 5.500C6 4 9 4.200 12 6.200c3-2 6-2.200 9-.7V19c-3-1.500-6-1.300-9 .7-3-2-6-2.200-9-.7z" fill="currentColor" />
      <path d="M12 6.500v13" stroke="#fff" strokeWidth="1.400" opacity=".75" />
    </>
  ),
  atlas: (
    <>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M16 8l-2.200 5.800L8 16l2.200-5.800z" fill="currentColor" />
    </>
  ),
};

export default function Glyph({ id, size = 24, className = "" }: { id: CompanionId; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
      {drawings[id]}
    </svg>
  );
}
