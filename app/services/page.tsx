"use client";

import Link from "next/link";
import {
  Wrench,
  Monitor,
  MonitorSmartphone,
  MonitorUp,
  Fan,
  Wifi,
  Router,
  Cable,
  Network,
  Camera,
  Shield,
  Bell,
  Radio,
  ArrowRight,
  FileSpreadsheet,
  Building2,
  HeartPulse,
  Bot,
  Zap,
  Printer,
  HardDrive,
  CreditCard,
} from "lucide-react";
import { useTone } from "@/components/tone-provider";
import { getTexts } from "@/lib/texts";
import type { ServiceCategory } from "@/lib/texts";
import { MonsterIllustration } from "@/components/monster-illustration";

const serviceIconMap: Record<string, typeof Wrench> = {
  Monitor,
  MonitorSmartphone,
  MonitorUp,
  Fan,
  Wifi,
  Router,
  Cable,
  Network,
  Camera,
  Shield,
  Bell,
  FileSpreadsheet,
  Building2,
  HeartPulse,
  Bot,
  Zap,
  Printer,
  HardDrive,
  CreditCard,
};

const categoryIcons: Record<string, typeof Wrench> = {
  Wrench,
  Wifi,
  Shield,
  Monitor: Monitor,
  Building2,
  HeartPulse,
  Bot,
};

const categoryColors: Record<string, string> = {
  repair: "accent-peach",
  network: "accent-lavender",
  security: "accent-mint",
  remote: "accent-honey",
  branches: "accent-peach",
  medtech: "accent-mint",
  automation: "accent-lavender",
};

function CategorySection({
  category,
  index,
  tone,
}: {
  category: ServiceCategory;
  index: number;
  tone: "fairytale" | "business";
}) {
  const CatIcon = categoryIcons[category.icon] ?? Wrench;
  const colorClass = categoryColors[category.id] ?? "accent-peach";

  return (
    <section
      className={`${colorClass} animate-in fade-in slide-in-from-bottom-4 duration-700`}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="story-border p-6 md:p-8">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b-2 border-amber-200/50">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl cat-icon">
            <CatIcon className="h-7 w-7" />
          </div>
          <div>
            <h2 className="heading-md text-amber-900">{category.name[tone]}</h2>
            <p className="text-sm text-amber-800/60 mt-1">
              {category.description[tone]}
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {category.services.map((service, i) => {
            const SvcIcon = serviceIconMap[service.icon] ?? Wrench;
            const cardContent = (
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg cat-icon">
                  <SvcIcon className="h-6 w-6" />
                </div>
                <div className="min-w-0 space-y-2">
                  <h3 className="text-sm font-bold text-amber-900 leading-snug">
                    {service.title[tone]}
                  </h3>
                  <p className="text-sm text-amber-800/60 leading-relaxed">
                    {service.description[tone]}
                  </p>
                  <div className="pt-1">
                    <span className="story-price text-xs">{service.price}</span>
                  </div>
                </div>
              </div>
            );

            if (service.href) {
              return (
                <a
                  key={i}
                  href={service.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border-2 border-amber-200/50 bg-white/80 p-5 md:p-6 transition-transform hover:scale-[1.02]"
                  style={{
                    animationDelay: `${(index * 4 + i) * 100}ms`,
                  }}
                >
                  {cardContent}
                </a>
              );
            }

            return (
              <div
                key={i}
                className="rounded-xl border-2 border-amber-200/50 bg-white/80 p-5 md:p-6"
                style={{
                  animationDelay: `${(index * 4 + i) * 100}ms`,
                }}
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  const { tone } = useTone();
  const data = getTexts(tone);

  return (
    <div>
      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-orange-50 opacity-60" />
        <div className="container mx-auto px-4 relative">
          <div className="mx-auto max-w-4xl flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1 text-center md:text-left space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="story-badge story-badge-peach">Каталог</span>
              <h1 className="heading-xl text-amber-900">
                {data.servicesPageTitle[tone]}
              </h1>
              <p className="text-base md:text-lg text-amber-800/70 leading-relaxed max-w-xl">
                {data.servicesPageDesc[tone]}
              </p>
              <Link href="/request" className="story-btn story-btn-primary">
                <Radio className="h-4 w-4" />
                {data.nav.requestBtn[tone]}
              </Link>
            </div>
            <div className="shrink-0">
              <MonsterIllustration size="lg" className="drop-shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16 space-y-8">
        {data.serviceCategories.map((category, i) => (
          <CategorySection
            key={category.id}
            category={category}
            index={i}
            tone={tone}
          />
        ))}

        <div className="text-center pt-8">
          <div className="story-ornament max-w-xs mx-auto mb-8">
            <span>❦</span>
          </div>
          <p className="text-sm text-amber-800/60 mb-5 font-medium">
            {data.servicesPageCta[tone]}
          </p>
          <Link href="/request" className="story-btn story-btn-primary">
            <Radio className="h-4 w-4" />
            {data.nav.requestBtn[tone]}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
