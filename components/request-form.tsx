"use client";

import { useState } from "react";
import { SendHorizonal, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useTone } from "@/components/tone-provider";
import { getTexts } from "@/lib/texts";
import { MonsterIllustration } from "@/components/monster-illustration";

interface FormData {
  service: string;
  name: string;
  phone: string;
  address: string;
  comment: string;
}

const initialForm: FormData = {
  service: "",
  name: "",
  phone: "",
  address: "",
  comment: "",
};

export function RequestForm() {
  const { tone } = useTone();
  const data = getTexts(tone);

  const services = data.serviceCategories.flatMap((cat) =>
    cat.services.map((s) => ({
      title: s.title[tone],
      price: s.price,
      category: cat.name[tone],
    }))
  );

  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate(): boolean {
    const errs: Partial<Record<keyof FormData, string>> = {};
    if (!form.service) errs.service = "Выбери услугу";
    if (!form.name.trim()) errs.name = "Напиши своё имя";
    if (!form.phone.trim()) errs.phone = "Укажи телефон";
    if (!form.address.trim()) errs.address = "Напиши адрес";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof FormData];
        return next;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const id = toast.loading("Отправляем письмо монстру…");

    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Ошибка отправки");
      }

      toast.success("Монстр получил твой сигнал! Скоро свяжется", { id });
      setSubmitted(true);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Что-то пошло не так", {
        id,
      });
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="story-border story-card-honey p-6 md:p-12 text-center max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
        <MonsterIllustration
          size="md"
          className="mx-auto mb-6 drop-shadow-lg"
        />
        <span className="story-badge story-badge-peach mb-4 inline-block">
          Сигнал получен!
        </span>
        <h2 className="heading-lg text-amber-900 mb-4">
          {data.form.successTitle[tone]}
        </h2>
        <p className="text-base text-amber-800/60 leading-relaxed mb-6">
          {data.form.successText[tone]}
        </p>
        <div className="story-ornament max-w-xs mx-auto mb-6">
          <span>❦</span>
        </div>
        <button
          onClick={() => {
            setForm(initialForm);
            setSubmitted(false);
          }}
          className="story-btn story-btn-outline"
        >
          <ArrowLeft className="h-4 w-4" />
          {data.form.anotherBtn[tone]}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="story-border p-6 md:p-10 space-y-5 md:space-y-6 max-w-xl mx-auto"
      noValidate
    >
      <div className="text-center mb-2">
        <span className="story-badge story-badge-peach mb-2 inline-block">
          {data.form.title[tone]}
        </span>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="service" className="text-xs font-bold text-amber-900">
          {data.form.serviceLabel[tone]}
        </label>
        <select
          id="service"
          name="service"
          value={form.service}
          onChange={handleChange}
          className={cn("story-select", errors.service && "story-input-error")}
        >
          <option value="">— Выбери услугу —</option>
          {services.map((s, i) => (
            <option key={i} value={s.title}>
              {s.title} ({s.price})
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="text-xs text-destructive font-medium">
            {errors.service}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="name" className="text-xs font-bold text-amber-900">
          {data.form.nameLabel[tone]}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder={tone === "fairytale" ? "Иван" : "Иван"}
          value={form.name}
          onChange={handleChange}
          className={cn("story-input", errors.name && "story-input-error")}
        />
        {errors.name && (
          <p className="text-xs text-destructive font-medium">{errors.name}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="phone" className="text-xs font-bold text-amber-900">
          {data.form.phoneLabel[tone]}
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+7 (999) 123-45-67"
          value={form.phone}
          onChange={handleChange}
          className={cn("story-input", errors.phone && "story-input-error")}
        />
        {errors.phone && (
          <p className="text-xs text-destructive font-medium">{errors.phone}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="address" className="text-xs font-bold text-amber-900">
          {data.form.addressLabel[tone]}
        </label>
        <input
          id="address"
          name="address"
          type="text"
          placeholder={
            tone === "fairytale"
              ? "ул. Лесная, д. 7, кв. 42"
              : "ул. Лесная, д. 7, кв. 42"
          }
          value={form.address}
          onChange={handleChange}
          className={cn("story-input", errors.address && "story-input-error")}
        />
        {errors.address && (
          <p className="text-xs text-destructive font-medium">
            {errors.address}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="comment" className="text-xs font-bold text-amber-900">
          {data.form.commentLabel[tone]}
          <span className="text-amber-800/40 font-normal">
            {" "}
            (можно не писать)
          </span>
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={3}
          placeholder={
            tone === "fairytale"
              ? "Опиши проблему — я приеду уже подготовленным"
              : "Опишите проблему"
          }
          value={form.comment}
          onChange={handleChange}
          className="story-input resize-y min-h-[80px]"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="story-btn story-btn-primary w-full justify-center text-sm disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>Отправляем…</>
        ) : (
          <>
            <SendHorizonal className="h-4 w-4" />
            {data.form.submitBtn[tone]}
          </>
        )}
      </button>
    </form>
  );
}
