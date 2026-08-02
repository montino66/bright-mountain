"use client";

import Link from "next/link";
import { BookOpen, ArrowRight, CalendarDays } from "lucide-react";
import { useTone } from "@/components/tone-provider";
import { getTexts } from "@/lib/texts";
import { MonsterIllustration } from "@/components/monster-illustration";

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00Z");
  const months = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export default function BlogPage() {
  const { tone } = useTone();
  const data = getTexts(tone);

  const sorted = [...data.blogArticles].sort(
    (a, b) =>
      new Date(b.date + "T00:00:00Z").getTime() -
      new Date(a.date + "T00:00:00Z").getTime()
  );

  return (
    <div>
      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-orange-50 opacity-60" />
        <div className="container mx-auto px-4 relative">
          <div className="mx-auto max-w-4xl flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1 text-center md:text-left space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="story-badge story-badge-peach">Блог</span>
              <h1 className="heading-xl text-amber-900">
                {data.blogPageTitle[tone]}
              </h1>
              <p className="text-base md:text-lg text-amber-800/70 leading-relaxed max-w-xl">
                {data.blogPageDesc[tone]}
              </p>
              <div className="flex items-center gap-2 text-sm text-amber-800/60">
                <BookOpen className="h-4 w-4" />
                <span className="font-medium">
                  {data.blogArticles.length} {data.blogPageCount[tone]}
                </span>
              </div>
            </div>
            <div className="shrink-0">
              <MonsterIllustration size="lg" className="drop-shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mx-auto max-w-3xl space-y-6">
          {sorted.map((article, i) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="story-border p-6 md:p-8 block animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${i * 120}ms` }}
            >
              <div className="flex items-center gap-2 text-xs text-amber-800/50 mb-3 font-medium">
                <CalendarDays className="h-3.5 w-3.5 shrink-0" />
                <span>{formatDate(article.date)}</span>
              </div>
              <h2 className="heading-md text-amber-900">
                {article.title[tone]}
              </h2>
              <p className="mt-3 text-sm text-amber-800/60 leading-relaxed">
                {article.description[tone]}
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-amber-700">
                {data.blogReadBtn[tone]}
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
