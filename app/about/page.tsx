"use client";

import Link from "next/link";
import { Radio, Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { useTone } from "@/components/tone-provider";
import { getTexts } from "@/lib/texts";
import { MonsterIllustration } from "@/components/monster-illustration";

const contactItems = [
  {
    icon: Phone,
    label: "Телефон",
    getValue: (data: ReturnType<typeof getTexts>) => data.contacts.phone,
    href: "+79209065992",
  },
  {
    icon: Mail,
    label: "Email",
    getValue: (data: ReturnType<typeof getTexts>) => data.contacts.email,
    href: "hello@wifimonster.ru",
  },
  {
    icon: MapPin,
    label: "Адрес",
    getValue: (data: ReturnType<typeof getTexts>) => data.contacts.address,
  },
  {
    icon: Clock,
    label: "Режим работы",
    getValue: (data: ReturnType<typeof getTexts>) => data.contacts.schedule,
  },
];

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  delay,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
  delay: number;
}) {
  const inner = (
    <div className="flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100">
        <Icon className="h-6 w-6 text-amber-700" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold text-amber-800/50 uppercase tracking-wider">
          {label}
        </p>
        <p
          className={`mt-1 font-bold text-amber-900 ${href ? "text-amber-700 hover:underline" : ""}`}
        >
          {value}
        </p>
      </div>
    </div>
  );

  if (href) {
    const isEmail = href.includes("@");
    const fullHref = isEmail ? `mailto:${href}` : `tel:${href}`;
    return (
      <Link
        href={fullHref}
        className="story-border p-5 block animate-in fade-in slide-in-from-bottom-4 duration-500"
        style={{ animationDelay: `${delay}ms` }}
      >
        {inner}
      </Link>
    );
  }

  return (
    <div
      className="story-border p-5 animate-in fade-in slide-in-from-bottom-4 duration-500"
      style={{ animationDelay: `${delay}ms` }}
    >
      {inner}
    </div>
  );
}

export default function AboutPage() {
  const { tone } = useTone();
  const data = getTexts(tone);

  return (
    <div>
      <section className="relative overflow-hidden py-14 md:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-orange-50 opacity-60" />
        <div className="container mx-auto px-4 relative">
          <div className="mx-auto max-w-4xl flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1 text-center md:text-left space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="story-badge story-badge-peach">О компании</span>
              <h1 className="heading-xl text-amber-900">
                {data.about.title[tone]}
              </h1>
              <p className="text-base md:text-lg text-amber-800/70 leading-relaxed">
                {data.about.paragraphs[tone][0]}
              </p>
            </div>
            <div className="shrink-0">
              <MonsterIllustration size="lg" className="drop-shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl space-y-6">
          {data.about.paragraphs[tone].slice(1).map((paragraph, i) => (
            <div
              key={i}
              className="story-border p-6 md:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <p className="text-base text-amber-800/70 leading-relaxed drop-cap">
                {paragraph}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Medtech link */}
      <section className="container mx-auto px-4 pb-6">
        <div className="mx-auto max-w-3xl">
          <div className="story-border story-card-honey p-6 text-center">
            <Link
              href="https://инженер-медтехника.рф"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-amber-800 hover:text-amber-700 transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              {data.medtechLink[tone]}
            </Link>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="story-ornament">
            <span>❦</span>
          </div>
        </div>
      </div>

      <section className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="text-center space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <span className="story-badge story-badge-peach">Контакты</span>
            <h2 className="heading-lg text-amber-900">
              {data.contactSectionTitle[tone]}
            </h2>
            <p className="text-base text-amber-800/60 max-w-lg mx-auto">
              {data.contactSectionDesc[tone]}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {contactItems.map((item, i) => (
              <ContactCard
                key={item.label}
                icon={item.icon}
                label={item.label}
                value={item.getValue(data)}
                href={item.href}
                delay={i * 100}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 pb-16 md:pb-24">
        <div className="mx-auto max-w-3xl">
          <div className="story-border story-card-honey p-6 md:p-12 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <MonsterIllustration
              size="md"
              className="mx-auto mb-6 drop-shadow-lg"
            />
            <h2 className="heading-lg text-amber-900 mb-4">
              {data.aboutCtaTitle[tone]}
            </h2>
            <p className="text-base text-amber-800/60 max-w-lg mx-auto mb-8">
              {data.aboutCtaText[tone]}
            </p>
            <Link href="/request" className="story-btn story-btn-primary">
              <Radio className="h-4 w-4" />
              {data.nav.requestBtn[tone]}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
