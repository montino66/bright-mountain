"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Radio } from "lucide-react";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(true)}
        className="flex h-9 w-9 items-center justify-center rounded-lg text-amber-800/70 hover:text-amber-900 hover:bg-amber-100/50 transition-colors"
        aria-label="Открыть меню"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative flex w-full max-w-sm flex-col items-center rounded-2xl bg-amber-50 p-8 shadow-2xl mx-4 animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg text-amber-800/50 hover:text-amber-900 hover:bg-amber-100/50 transition-colors"
              aria-label="Закрыть меню"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="text-sm font-extrabold text-amber-900 mb-6">
              Меню
            </span>

            <nav className="flex w-full flex-col items-center gap-3">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="w-full rounded-xl px-4 py-3 text-center text-sm font-bold text-amber-800/70 hover:text-amber-900 hover:bg-amber-100/50 transition-colors"
              >
                Главная
              </Link>
              <Link
                href="/services"
                onClick={() => setOpen(false)}
                className="w-full rounded-xl px-4 py-3 text-center text-sm font-bold text-amber-800/70 hover:text-amber-900 hover:bg-amber-100/50 transition-colors"
              >
                Услуги
              </Link>
              <Link
                href="/about"
                onClick={() => setOpen(false)}
                className="w-full rounded-xl px-4 py-3 text-center text-sm font-bold text-amber-800/70 hover:text-amber-900 hover:bg-amber-100/50 transition-colors"
              >
                О нас
              </Link>
              <Link
                href="/blog"
                onClick={() => setOpen(false)}
                className="w-full rounded-xl px-4 py-3 text-center text-sm font-bold text-amber-800/70 hover:text-amber-900 hover:bg-amber-100/50 transition-colors"
              >
                Блог
              </Link>
              <hr className="my-2 w-full border-amber-200/60" />
              <Link
                href="/request"
                onClick={() => setOpen(false)}
                className="story-btn story-btn-accent w-full justify-center text-sm"
              >
                <Radio className="h-4 w-4" />
                Вызвать монстра
              </Link>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
