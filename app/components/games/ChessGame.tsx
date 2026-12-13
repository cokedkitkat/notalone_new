"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Chess, type Move, type Square } from "chess.js";
import ChessPiece, { pieceNames } from "./ChessPieces";
import { useCompanion } from "../companion/CompanionProvider";

const VALUES: Record<string, number> = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];

/** Score for the computer (black). Counts material and gives a small bonus for the middle of the board. */
function evaluate(game: Chess): number {
  if (game.isCheckmate()) return game.turn() === "b" ? -100000 : 100000;
  if (game.isDraw()) return 0;
  let score = 0;
  const board = game.board();
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const piece = board[r][f];
      if (!piece) continue;
      const centre = 3.5 - Math.max(Math.abs(3.5 - r), Math.abs(3.5 - f));
      const value = VALUES[piece.type] + (piece.type === "p" || piece.type === "n" ? centre * 8 : centre * 2);
      score += piece.color === "b" ? value : -value;
    }
  }
  return score;
}

function search(game: Chess, depth: number, alpha: number, beta: number): number {
  if (depth === 0 || game.isGameOver()) return evaluate(game);
  const moves = game.moves({ verbose: true }) as Move[];
  moves.sort((a, b) => Number(!!b.captured) - Number(!!a.captured));
  const blackToMove = game.turn() === "b";
  let best = blackToMove ? -Infinity : Infinity;
  for (const m of moves) {
    game.move(m);
    const score = search(game, depth - 1, alpha, beta);
    game.undo();
    if (blackToMove) {
      best = Math.max(best, score);
      alpha = Math.max(alpha, best);
    } else {
      best = Math.min(best, score);
      beta = Math.min(beta, best);
    }
    if (beta <= alpha) break;
  }
  return best;
}

function pickComputerMove(game: Chess): Move | null {
  const moves = game.moves({ verbose: true }) as Move[];
  if (moves.length === 0) return null;
  let best: Move[] = [];
  let bestScore = -Infinity;
  for (const m of moves) {
    game.move(m);
    const score = search(game, 1, -Infinity, Infinity) + Math.random() * 6;
    game.undo();
    if (score > bestScore) {
      bestScore = score;
      best = [m];
    } else if (score === bestScore) best.push(m);
  }
  return best[Math.floor(Math.random() * best.length)];
}

export default function ChessGame() {
  const { active } = useCompanion();
  const gameRef = useRef<Chess | null>(null);
  if (gameRef.current === null) gameRef.current = new Chess();
  const game = gameRef.current;

  const [, setVersion] = useState(0);
  const [selected, setSelected] = useState<Square | null>(null);
  const [thinking, setThinking] = useState(false);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const refresh = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const targets = useMemo(() => {
    if (!selected) return new Map<string, Move>();
    return new Map((game.moves({ square: selected, verbose: true }) as Move[]).map((m) => [m.to, m]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, game.fen()]);

  const gameOver = game.isGameOver();
  const playerTurn = game.turn() === "w";

  const status = (() => {
    if (game.isCheckmate()) return game.turn() === "w" ? `Checkmate. ${active.name} wins.` : "Checkmate. You win!";
    if (game.isStalemate()) return "Stalemate. It's a draw.";
    if (game.isDraw()) return "It's a draw.";
    if (thinking) return `${active.name} is thinking…`;
    if (game.inCheck()) return "Check! Protect your king.";
    return "Your move. You play white.";
  })();

  function playComputer() {
    setThinking(true);
    timer.current = window.setTimeout(() => {
      const move = pickComputerMove(game);
      if (move) {
        game.move(move);
        setLastMove({ from: move.from, to: move.to });
      }
      setThinking(false);
      refresh();
    }, 550);
  }

  function onSquare(square: Square) {
    if (gameOver || thinking || !playerTurn) return;
    const target = targets.get(square);
    if (selected && target) {
      game.move({ from: selected, to: square, promotion: "q" });
      setLastMove({ from: selected, to: square });
      setSelected(null);
      refresh();
      if (!game.isGameOver()) playComputer();
      return;
    }
    const piece = game.get(square);
    setSelected(piece && piece.color === "w" && selected !== square ? square : null);
  }

  function newGame() {
    window.clearTimeout(timer.current);
    game.reset();
    setSelected(null);
    setLastMove(null);
    setThinking(false);
    refresh();
  }

  function undo() {
    if (thinking) return;
    window.clearTimeout(timer.current);
    game.undo();
    if (game.turn() === "b") game.undo();
    setSelected(null);
    setLastMove(null);
    refresh();
  }

  const board = game.board();
  const canUndo = game.history().length >= (game.turn() === "w" ? 2 : 1) && !thinking;
  const movable = new Set(
    playerTurn && !gameOver ? (game.moves({ verbose: true }) as Move[]).map((m) => m.from as string) : [],
  );

  return (
    <div>
      <div
        className="grid aspect-square w-full max-w-[36rem] grid-cols-8 grid-rows-[repeat(8,minmax(0,1fr))] overflow-hidden rounded-2xl border-[3px] border-ink"
        role="group"
        aria-label="Chess board"
      >
        {board.flatMap((row, r) =>
          row.map((cell, f) => {
            const square = `${FILES[f]}${8 - r}` as Square;
            const dark = (r + f) % 2 === 1;
            const isSelected = selected === square;
            const target = targets.get(square);
            const isLast = lastMove?.from === square || lastMove?.to === square;
            const label = cell ? `${square}, ${cell.color === "w" ? "white" : "black"} ${pieceNames[cell.type]}` : `${square}, empty`;
            const interactive = isSelected || !!target || movable.has(square);

            return (
              <button
                key={square}
                type="button"
                aria-label={label}
                onClick={() => onSquare(square)}
                tabIndex={interactive ? 0 : -1}
                className="relative flex items-center justify-center transition-colors duration-300 focus-visible:z-10"
                style={{
                  backgroundColor: dark
                    ? "color-mix(in srgb, var(--c-strong) 42%, white)"
                    : "color-mix(in srgb, var(--c-soft) 55%, white)",
                }}
              >
                {isLast && <span className="absolute inset-0 bg-[color:var(--c-strong)] opacity-30" aria-hidden="true" />}
                {isSelected && <span className="absolute inset-0 ring-[3px] ring-inset ring-ink" aria-hidden="true" />}
                {f === 0 && (
                  <span className="pointer-events-none absolute left-1 top-0.5 text-[10px] font-bold text-ink/60" aria-hidden="true">
                    {8 - r}
                  </span>
                )}
                {r === 7 && (
                  <span className="pointer-events-none absolute bottom-0.5 right-1 text-[10px] font-bold text-ink/60" aria-hidden="true">
                    {FILES[f]}
                  </span>
                )}
                {cell && <ChessPiece type={cell.type} white={cell.color === "w"} />}
                {target && (
                  <span
                    aria-hidden="true"
                    className={`absolute rounded-full ${
                      cell ? "inset-1 border-[3px] border-ink/60" : "h-[26%] w-[26%] bg-ink/45"
                    }`}
                  />
                )}
              </button>
            );
          }),
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <p className="w-full text-[17px] font-semibold text-ink sm:w-auto sm:min-w-0 sm:flex-1" role="status" aria-live="polite">
          {status}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={undo}
            disabled={!canUndo}
            className="rounded-full border-2 border-ink/25 px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            Undo
          </button>
          <button
            type="button"
            onClick={newGame}
            className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2d3085]"
          >
            New game
          </button>
        </div>
      </div>
      <p className="mt-2 text-sm text-ink-soft">Full chess rules. Pawns that reach the end become queens.</p>
    </div>
  );
}
