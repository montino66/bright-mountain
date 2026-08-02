"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileSpreadsheet,
  HeartPulse,
  Monitor,
  Network,
  Package,
  Radio,
  Wrench,
} from "lucide-react";
import { useTone } from "@/components/tone-provider";
import { getTexts } from "@/lib/texts";
import type { ServiceItem } from "@/lib/texts";
import { ReviewsSection } from "@/components/reviews-section";
import { WhyTrust } from "@/components/why-trust";
import { MonsterIllustration } from "@/components/monster-illustration";

const iconMap: Record<string, typeof Wrench> = {
  Building2,
  FileSpreadsheet,
  HeartPulse,
  Monitor,
  Network,
  Package,
  Wrench,
};

function getHomeServices(
  categories: ReturnType<typeof getTexts>["serviceCategories"]
): ServiceItem[] {
  const findService = (catId: string, idx: number) =>
    categories.find((c) => c.id === catId)?.services[idx];
  return [
    findService("remote", 0)!,
    findService("remote", 1)!,
    findService("remote", 2)!,
    findService("network", 4)!,
    findService("branches", 0)!,
    findService("medtech", 0)!,
  ];
}

export default function HomePage() {
  const { tone } = useTone();
  const data = getTexts(tone);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-orange-50 opacity-60" />
        <div className="container mx-auto px-4 relative">
          <div className="mx-auto max-w-5xl flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <div className="flex-1 space-y-6 text-center md:text-left animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="story-badge story-badge-peach">Главная</span>
              <h1 className="heading-xl text-amber-900">
                {data.hero.title[tone]}
              </h1>
              <p className="text-base md:text-lg text-amber-800/70 leading-relaxed max-w-xl">
                {data.hero.subtitle[tone]}
              </p>
              <div className="flex flex-col sm:flex-row items-center md:items-start gap-4 pt-2">
                <Link href="/request" className="story-btn story-btn-primary">
                  <Radio className="h-4 w-4" />
                  {data.homeHeroBtn[tone]}
                </Link>
                <Link href="#services" className="story-btn story-btn-outline">
                  {data.homeLearnBtn[tone]}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <div className="shrink-0 animate-in fade-in slide-in-from-right-4 duration-700 delay-200">
              <MonsterIllustration size="xl" className="drop-shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Tagline */}
      <section className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="story-border p-6 md:p-10 text-center">
            <p className="text-base md:text-lg text-amber-800/70 leading-relaxed max-w-2xl mx-auto">
              {data.tagline[tone]}
            </p>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section id="services" className="container mx-auto px-4 pb-16 md:pb-24">
        <div className="mx-auto max-w-5xl space-y-12">
          <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <span className="story-badge story-badge-peach">Услуги</span>
            <h2 className="heading-lg text-amber-900">
              {data.homeServicesTitle[tone]}
            </h2>
            <p className="text-base text-amber-800/60 max-w-xl mx-auto">
              {data.homeServicesDesc[tone]}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {getHomeServices(data.serviceCategories).map((service, i) => {
              const Icon = iconMap[service.icon] ?? Wrench;
              return (
                <div
                  key={i}
                  className="story-border p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-amber-100">
                      <Icon className="h-7 w-7 text-amber-700" />
                    </div>
                    <div className="min-w-0 space-y-3">
                      <h3 className="heading-md text-amber-900">
                        {service.title[tone]}
                      </h3>
                      <p className="text-sm text-amber-800/60 leading-relaxed">
                        {service.description[tone]}
                      </p>
                      <div className="flex items-center gap-4 pt-1">
                        <span className="story-price">{service.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link href="/services" className="story-btn story-btn-outline">
              {data.homeAllServicesBtn[tone]}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Почему нам доверяют */}
      <WhyTrust />

      {/* Reviews */}
      <ReviewsSection />
    </div>
  );
}
