type PieceType = "p" | "n" | "b" | "r" | "q" | "k";

// Simple flat pieces drawn for this site. They are shapes, so they look the same on every phone.
const shapes: Record<PieceType, React.ReactNode> = {
  p: (
    <>
      <circle cx="20" cy="11.5" r="5.500" />
      <path d="M14.500 20.500h11l1.500 7.500H13z" />
      <path d="M11 28h18v4.500H11z" />
    </>
  ),
  r: <path d="M10 6h5v3.500h3.500V6h3V9.500H25V6h5v9l-3 3v11.500h3.500V34h-21v-4.500H13V18l-3-3z" />,
  n: (
    <>
      <path d="M11 34v-3c0-6 2.500-9.500 6.500-12.500-2.800.3-4.800 1.600-6.500 3.500L7.500 18.500 16 8.500 16.500 5l3.500 2.500c7 .8 11.500 7 11.500 15.500V34z" />
      <circle cx="21.500" cy="13" r="1.500" className="eye" />
    </>
  ),
  b: (
    <>
      <path d="M20 4.500c3.500 3 8 7.500 8 12.500 0 3.500-2.500 6-5 7.500V27h4v3.500H13V27h4v-3c-2.500-1.500-5-4-5-7 0-5 4.500-9.500 8-12.500z" />
      <path d="M10.500 31h19v3.500h-19z" />
      <path d="M17.500 12.500h5M20 10v5" className="cut" />
    </>
  ),
  q: (
    <>
      <path d="M8.500 13.500l4 14.500h15l4-14.500-6 6.500-5.500-11-5.500 11z" />
      <path d="M11 29h18v5H11z" />
      <circle cx="8.500" cy="12" r="2" />
      <circle cx="31.500" cy="12" r="2" />
      <circle cx="20" cy="7.500" r="2.200" />
    </>
  ),
  k: (
    <>
      <path d="M18.500 3h3v3.500H25v3h-3.500V13h-3V9.500H15v-3h3.500z" />
      <path d="M20 14c-6.500 0-11 4.200-11 9.500 0 3.500 2.500 5.500 5 6.500V34h12v-4c2.500-1 5-3 5-6.500C31 18.200 26.500 14 20 14z" />
    </>
  ),
};

export const pieceNames: Record<PieceType, string> = {
  p: "pawn",
  n: "knight",
  b: "bishop",
  r: "rook",
  q: "queen",
  k: "king",
};

export default function ChessPiece({ type, white }: { type: PieceType; white: boolean }) {
  return (
    <svg
      viewBox="0 0 40 40"
      className="h-[84%] w-[84%] drop-shadow-[0_1.5px_0_rgba(31,33,96,0.25)]"
      aria-hidden="true"
      focusable="false"
      fill={white ? "#ffffff" : "#1f2160"}
      stroke="#1f2160"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g className={white ? "[&_.eye]:fill-ink [&_.cut]:stroke-ink" : "[&_.eye]:fill-white [&_.cut]:stroke-white"}>{shapes[type]}</g>
    </svg>
  );
}
