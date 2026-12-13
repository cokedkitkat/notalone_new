"use client";

import { useEffect, useRef, useState } from "react";
import { useCompanion } from "../companion/CompanionProvider";

type Cell = "X" | "O" | null;
const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function winnerOf(board: Cell[]): { who: "X" | "O"; line: number[] } | null {
  for (const line of LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return { who: board[a] as "X" | "O", line };
  }
  return null;
}

/** Perfect play for O. */
function minimax(board: Cell[], oTurn: boolean): number {
  const w = winnerOf(board);
  if (w) return w.who === "O" ? 1 : -1;
  if (board.every(Boolean)) return 0;
  const scores: number[] = [];
  board.forEach((cell, i) => {
    if (cell) return;
    board[i] = oTurn ? "O" : "X";
    scores.push(minimax(board, !oTurn));
    board[i] = null;
  });
  return oTurn ? Math.max(...scores) : Math.min(...scores);
}

function computerMove(board: Cell[]): number {
  const free = board.map((c, i) => (c ? -1 : i)).filter((i) => i >= 0);
  // Plays well most of the time, but misses now and then so you can win.
  if (Math.random() < 0.25) return free[Math.floor(Math.random() * free.length)];
  let best = free[0];
  let bestScore = -Infinity;
  for (const i of free) {
    board[i] = "O";
    const score = minimax(board, false);
    board[i] = null;
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  }
  return best;
}

export default function TicTacToe() {
  const { active } = useCompanion();
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [thinking, setThinking] = useState(false);
  const [score, setScore] = useState({ you: 0, them: 0, draws: 0 });
  const timer = useRef<number | undefined>(undefined);

  const result = winnerOf(board);
  const full = board.every(Boolean);
  const over = !!result || full;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function finish(next: Cell[]) {
    const w = winnerOf(next);
    if (w) setScore((s) => (w.who === "X" ? { ...s, you: s.you + 1 } : { ...s, them: s.them + 1 }));
    else if (next.every(Boolean)) setScore((s) => ({ ...s, draws: s.draws + 1 }));
  }

  function play(i: number) {
    if (board[i] || over || thinking) return;
    const next = [...board];
    next[i] = "X";
    setBoard(next);
    if (winnerOf(next) || next.every(Boolean)) {
      finish(next);
      return;
    }
    setThinking(true);
    timer.current = window.setTimeout(() => {
      const after = [...next];
      after[computerMove([...after])] = "O";
      setBoard(after);
      setThinking(false);
      finish(after);
    }, 500);
  }

  function reset() {
    window.clearTimeout(timer.current);
    setBoard(Array(9).fill(null));
    setThinking(false);
  }

  const status = result
    ? result.who === "X"
      ? "Three in a row. You win!"
      : `${active.name} takes this one.`
    : full
      ? "A draw. Evenly matched."
      : thinking
        ? `${active.name} is thinking…`
        : "Your move. You are X.";

  return (
    <div>
      <div className="grid w-full max-w-[24rem] grid-cols-3 gap-2" role="group" aria-label="Tic Tac Toe board">
        {board.map((cell, i) => {
          const inLine = result?.line.includes(i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => play(i)}
              disabled={!!cell || over || thinking}
              aria-label={`Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}, ${cell ?? "empty"}`}
              className={`flex aspect-square items-center justify-center rounded-2xl text-5xl font-extrabold transition-colors duration-150 ${
                inLine ? "bg-ink" : cell || over || thinking ? "bg-mist" : "bg-mist hover:bg-[color:var(--c-soft)]"
              } disabled:cursor-default`}
            >
              {cell === "X" && <span className={inLine ? "text-white" : "text-ink"}>X</span>}
              {cell === "O" && (
                <span style={{ color: inLine ? "#fff" : "var(--c-strong)" }} className="transition-colors duration-500">
                  O
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-[17px] font-semibold text-ink" role="status" aria-live="polite">
        {status}
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-soft">
          You {score.you}, {active.name} {score.them}, draws {score.draws}
        </p>
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#2d3085]"
        >
          {over ? "Play again" : "Restart"}
        </button>
      </div>
    </div>
  );
}
