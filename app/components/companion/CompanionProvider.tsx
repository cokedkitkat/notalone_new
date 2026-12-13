"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { companions, defaultCompanion, type Companion, type CompanionId } from "./data";

type Ctx = { active: Companion; setActive: (id: CompanionId) => void };

const CompanionContext = createContext<Ctx | null>(null);

export function useCompanion() {
  const ctx = useContext(CompanionContext);
  if (!ctx) throw new Error("useCompanion must be used inside CompanionProvider");
  return ctx;
}

/**
 * Remembers which companion the visitor picked and shares its two colours with the whole page
 * through CSS variables (--c-strong and --c-soft).
 */
export default function CompanionProvider({ children }: { children: React.ReactNode }) {
  const [activeId, setActiveId] = useState<CompanionId>(defaultCompanion.id);
  const active = companions.find((c) => c.id === activeId) ?? defaultCompanion;

  const value = useMemo<Ctx>(() => ({ active, setActive: setActiveId }), [active]);

  return (
    <CompanionContext.Provider value={value}>
      <div
        className="flex min-h-screen flex-col"
        style={{ "--c-strong": active.strong, "--c-soft": active.soft } as React.CSSProperties}
      >
        {children}
      </div>
    </CompanionContext.Provider>
  );
}
