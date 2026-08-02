"use client";

import {
  BadgeCheck,
  Building2,
  Clock,
  HeartPulse,
  Monitor,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useTone } from "@/components/tone-provider";
import { getTexts } from "@/lib/texts";

const iconMap: Record<string, LucideIcon> = {
  BadgeCheck,
  Building2,
  Clock,
  HeartPulse,
  Monitor,
  Users,
};

export function WhyTrust() {
  const { tone } = useTone();
  const data = getTexts(tone);

  return (
    <section className="container mx-auto px-4 pb-16 md:pb-24">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <span className="story-badge story-badge-honey">Преимущества</span>
          <h2 className="heading-lg text-amber-900">Почему нам доверяют</h2>
          <p className="text-base text-amber-800/60 max-w-xl mx-auto">
            Мы не просто чиним технику — мы строим доверительные отношения с
            каждым клиентом
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.whyTrust.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Users;
            return (
              <div
                key={i}
                className="story-border p-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100">
                    <Icon className="h-7 w-7 text-amber-700" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="heading-md text-amber-900">
                      {item.title[tone]}
                    </h3>
                    <p className="text-sm text-amber-800/60 leading-relaxed">
                      {item.description[tone]}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
