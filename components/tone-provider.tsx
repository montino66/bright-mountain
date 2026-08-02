"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { Book, Briefcase } from "lucide-react";
import type { Tone } from "@/lib/texts";

interface ToneContextValue {
  tone: Tone;
  setTone: (tone: Tone) => void;
  toggleTone: () => void;
}

const ToneContext = createContext<ToneContextValue | null>(null);

function getInitialTone(): Tone {
  if (typeof window !== "undefined") {
    const stored = localStorage.getItem("wifi-monster-tone") as Tone | null;
    if (stored === "fairytale" || stored === "business") return stored;
  }
  return "fairytale";
}

export function ToneProvider({ children }: { children: ReactNode }) {
  const [tone, setToneState] = useState<Tone>(getInitialTone);

  const setTone = useCallback((newTone: Tone) => {
    setToneState(newTone);
    localStorage.setItem("wifi-monster-tone", newTone);
  }, []);

  const toggleTone = useCallback(() => {
    setTone(tone === "fairytale" ? "business" : "fairytale");
  }, [tone, setTone]);

  return (
    <ToneContext.Provider value={{ tone, setTone, toggleTone }}>
      {children}
    </ToneContext.Provider>
  );
}

export function useTone(): ToneContextValue {
  const ctx = useContext(ToneContext);
  if (!ctx) throw new Error("useTone must be used within ToneProvider");
  return ctx;
}

export function ToneToggle() {
  const { tone, toggleTone } = useTone();
  const isFairytale = tone === "fairytale";

  return (
    <button
      onClick={toggleTone}
      className="relative inline-flex items-center gap-2 rounded-full border-2 border-amber-300 bg-amber-50 px-4 py-1.5 text-xs font-bold tracking-wide transition-all duration-300 hover:shadow-md hover:shadow-amber-200/50"
      aria-label={
        isFairytale
          ? "Переключить на деловой тон"
          : "Переключить на сказочный тон"
      }
      title={isFairytale ? "Сказка" : "Быль"}
    >
      <span
        className={`flex items-center gap-1 transition-all duration-300 ${
          isFairytale ? "text-amber-700 scale-100" : "text-amber-300 scale-75"
        }`}
      >
        <Book className="h-3.5 w-3.5" />
        <span>Сказка</span>
      </span>
      <span
        className={`absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-all duration-300 ${
          isFairytale
            ? "border-amber-400 bg-amber-300 translate-x-[-12px]"
            : "border-slate-400 bg-slate-300 translate-x-[12px]"
        }`}
      />
      <span
        className={`flex items-center gap-1 transition-all duration-300 ${
          !isFairytale ? "text-slate-700 scale-100" : "text-slate-300 scale-75"
        }`}
      >
        <Briefcase className="h-3.5 w-3.5" />
        <span>Быль</span>
      </span>
    </button>
  );
}
