"use client";

import { useTone } from "@/components/tone-provider";
import { getTexts } from "@/lib/texts";
import { RequestForm } from "@/components/request-form";
import { MonsterIllustration } from "@/components/monster-illustration";

export default function RequestPage() {
  const { tone } = useTone();
  const data = getTexts(tone);

  return (
    <div>
      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-orange-50 opacity-60" />
        <div className="container mx-auto px-4 relative">
          <div className="mx-auto max-w-4xl flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1 text-center md:text-left space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="story-badge story-badge-peach">Заявка</span>
              <h1 className="heading-xl text-amber-900">
                {data.form.title[tone]}
              </h1>
              <p className="text-base md:text-lg text-amber-800/70 leading-relaxed max-w-xl">
                {data.form.subtitle[tone]}
              </p>
            </div>
            <div className="shrink-0">
              <MonsterIllustration size="lg" className="drop-shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <RequestForm />
      </section>
    </div>
  );
}
