"use client";

import Link from "next/link";
import { ArrowLeft, CalendarDays, Lightbulb } from "lucide-react";
import { useTone } from "@/components/tone-provider";
import { getTexts, type Tone } from "@/lib/texts";

interface BlogArticleContentProps {
  slug: string;
  title: Record<Tone, string>;
  description: Record<Tone, string>;
  date: string;
  paragraphs: Record<Tone, string[]>;
  moral: Record<Tone, string>;
}

export function BlogArticleContent(props: BlogArticleContentProps) {
  const { tone } = useTone();
  const data = getTexts(tone);
  const { title, description, date, paragraphs, moral } = props;

  return (
    <div>
      <section className="container mx-auto px-4 pt-10 pb-8 md:pt-16 md:pb-10">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-800/60 hover:text-amber-700 transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            {data.blogBackBtn[tone]}
          </Link>

          <div className="story-border story-card-honey p-6 md:p-10 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-center gap-2 text-xs text-amber-800/50 mb-4 font-medium">
              <CalendarDays className="h-3.5 w-3.5" />
              <span>{date}</span>
            </div>
            <span className="story-badge story-badge-peach mb-4 inline-block">
              {tone === "fairytale" ? "Сказка" : "Статья"}
            </span>
            <h1 className="heading-lg text-amber-900 mt-4">{title[tone]}</h1>
            <p className="mt-4 text-base text-amber-800/60 leading-relaxed">
              {description[tone]}
            </p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-12">
        <div className="mx-auto max-w-3xl space-y-6">
          {paragraphs[tone].map((paragraph, i) => (
            <div
              key={i}
              className="story-border p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <p className="text-base text-amber-800/70 leading-relaxed drop-cap">
                {paragraph}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-16 md:pb-24">
        <div className="mx-auto max-w-3xl">
          <div className="story-ornament max-w-xs mx-auto mb-6">
            <span>❦</span>
          </div>
          <div className="story-border story-card-honey p-6 md:p-10 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center gap-2 mb-4">
              <Lightbulb className="h-5 w-5 text-amber-700" />
              <span className="story-badge story-badge-honey">
                {tone === "fairytale" ? "Мораль" : "Вывод"}
              </span>
            </div>
            <p className="text-base md:text-lg text-amber-900 leading-relaxed font-bold">
              &ldquo;{moral[tone]}&rdquo;
            </p>
          </div>
          <div className="story-ornament max-w-xs mx-auto mt-6">
            <span>❦</span>
          </div>

          <div className="mt-8 text-center">
            <Link href="/blog" className="story-btn story-btn-outline">
              <ArrowLeft className="h-4 w-4" />
              {data.blogBackBtn[tone]}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
