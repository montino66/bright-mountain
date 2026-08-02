import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Nunito } from "next/font/google";
import { cn } from "@/lib/utils";
import { Radio } from "lucide-react";
import { BridgeProvider } from "@/components/bridge-provider";
import { Toaster } from "@/components/ui/sonner";
import { MonsterIllustration } from "@/components/monster-illustration";
import { ToneProvider, ToneToggle } from "@/components/tone-provider";
import { MobileNav } from "@/components/mobile-nav";

const nunito = Nunito({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const appName = "WiFi Monster";

export const metadata: Metadata = {
  title: appName,
  description: appName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={cn(
        "font-sans",
        nunito.variable,
        nunito.variable.replace("--font-sans", "--font-display")
      )}
    >
      <body className="antialiased min-h-screen flex flex-col">
        <BridgeProvider />
        <ToneProvider>
          <header className="sticky top-0 z-50 w-full bg-amber-50/90 backdrop-blur-md border-b-2 border-amber-200/60">
            <div className="container mx-auto px-4 h-16 flex items-center gap-2">
              <Link href="/" className="flex items-center gap-2 group shrink-0">
                <div className="flex flex-col leading-tight">
                  <span className="text-base sm:text-lg font-extrabold tracking-tight text-amber-900 group-hover:text-amber-700 transition-colors">
                    {appName}
                  </span>
                  <span className="text-[10px] sm:text-xs font-bold text-amber-700/60 whitespace-nowrap">
                    IT-аутсорсинг
                  </span>
                </div>
              </Link>
              <div className="ml-auto flex items-center gap-2">
                <div className="hidden lg:flex items-center gap-6">
                  <Link
                    href="/services"
                    className="text-sm font-bold text-amber-800/70 hover:text-amber-700 transition-colors"
                  >
                    Услуги
                  </Link>
                  <Link
                    href="/about"
                    className="text-sm font-bold text-amber-800/70 hover:text-amber-700 transition-colors"
                  >
                    О нас
                  </Link>
                  <Link
                    href="/blog"
                    className="text-sm font-bold text-amber-800/70 hover:text-amber-700 transition-colors"
                  >
                    Блог
                  </Link>
                  <Link
                    href="/request"
                    className="story-btn story-btn-accent text-sm"
                  >
                    <Radio className="h-4 w-4" />
                    Вызвать монстра
                  </Link>
                </div>
                <ToneToggle />
                <MobileNav />
              </div>
            </div>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t-2 border-amber-200/60 bg-amber-50/50">
            <div className="container mx-auto px-4 py-8 md:py-10">
              <div className="grid gap-8 sm:grid-cols-3">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <MonsterIllustration size="sm" className="shrink-0" />
                    <span className="text-base font-extrabold tracking-tight text-amber-900">
                      {appName}
                    </span>
                  </div>
                  <p className="text-sm text-amber-800/60 leading-relaxed">
                    Добрый монстр из проводов, который чинит технику и наводит
                    порядок в цифровом мире.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-amber-900 mb-3">
                    Навигация
                  </h4>
                  <div className="space-y-2">
                    <Link
                      href="/services"
                      className="block text-sm text-amber-800/60 hover:text-amber-700 transition-colors"
                    >
                      Услуги
                    </Link>
                    <Link
                      href="/about"
                      className="block text-sm text-amber-800/60 hover:text-amber-700 transition-colors"
                    >
                      О нас
                    </Link>
                    <Link
                      href="/blog"
                      className="block text-sm text-amber-800/60 hover:text-amber-700 transition-colors"
                    >
                      Блог
                    </Link>
                    <Link
                      href="/request"
                      className="block text-sm text-amber-800/60 hover:text-amber-700 transition-colors"
                    >
                      Вызвать монстра
                    </Link>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-amber-900 mb-3">
                    Контакты
                  </h4>
                  <div className="space-y-2 text-sm text-amber-800/60">
                    <p>+7 (920) 906-59-92</p>
                    <p>hello@wifimonster.ru</p>
                    <p>г. Владимир и Владимирская область</p>
                  </div>
                </div>
              </div>
              <div className="story-ornament my-8">
                <span>❦</span>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
                <p className="text-sm text-amber-800/60">
                  &copy; {new Date().getFullYear()} {appName} — сказки о
                  цифровом мире
                </p>
                <p className="text-xs text-amber-800/40">
                  Сделано с любовью к технологиям
                </p>
              </div>
              <p className="text-xs text-amber-800/40 text-center mt-4">
                В разработке логотипа принимала участие Лиза, 4 года
              </p>
            </div>
          </footer>
        </ToneProvider>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
