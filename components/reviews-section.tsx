"use client";

import type { Review } from "@/lib/models";
import { useState, useEffect } from "react";
import { Plus, X, SendHorizonal, Quote, MapPin } from "lucide-react";
import { toast } from "sonner";
import { useTone } from "@/components/tone-provider";
import { getTexts } from "@/lib/texts";

interface FormData {
  name: string;
  city: string;
  text: string;
}

const initialForm: FormData = { name: "", city: "", text: "" };

export function ReviewsSection() {
  const { tone } = useTone();
  const data = getTexts(tone);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {}
  );
  const [loading, setLoading] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    fetch("/api/reviews")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setReviews(data);
        }
      })
      .catch(() => toast.error("Не удалось загрузить отзывы"));
  }, []);

  function validate(): boolean {
    const errs: Partial<Record<keyof FormData, string>> = {};
    if (!form.name.trim()) errs.name = "Напиши своё имя";
    if (!form.city.trim()) errs.city = "Напиши, откуда ты";
    if (!form.text.trim()) errs.text = "Напиши свой отзыв";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
    const id = toast.loading("Отправляем отзыв…");

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Ошибка отправки");
      }

      const newReview: Review = await res.json();
      setReviews((prev) => [newReview, ...prev]);
      toast.success(data.reviews.successMsg[tone], { id });
      setForm(initialForm);
      setShowForm(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Что-то пошло не так", {
        id,
      });
    } finally {
      setLoading(false);
    }
  }

  function getReviewText(review: Review): string {
    if (tone === "fairytale" && review.text_fairytale) {
      return review.text_fairytale;
    }
    if (tone === "business" && review.text_business) {
      return review.text_business;
    }
    return review.text;
  }

  return (
    <section className="container mx-auto px-4 pb-16 md:pb-24">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-12 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <span className="story-badge story-badge-peach">Отзывы</span>
          <h2 className="heading-lg text-amber-900">
            {data.reviews.title[tone]}
          </h2>
          <p className="text-base text-amber-800/60 max-w-lg mx-auto">
            {data.reviews.subtitle[tone]}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-10">
          {reviews.slice(0, visibleCount).map((review, i) => (
            <div
              key={review.id}
              className="story-border p-6 animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100">
                  <Quote className="h-5 w-5 text-amber-700" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-amber-900">
                    {review.name}
                  </h3>
                  <div className="flex items-center gap-1 text-xs text-amber-800/50 mt-1">
                    <MapPin className="h-3 w-3" />
                    <span>{review.city}</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-amber-800/60 leading-relaxed">
                &ldquo;{getReviewText(review)}&rdquo;
              </p>
            </div>
          ))}
        </div>

        {visibleCount < reviews.length && (
          <div className="text-center mb-10">
            <button
              onClick={() => setVisibleCount(reviews.length)}
              className="story-btn story-btn-outline"
            >
              Показать ещё — {reviews.length - visibleCount}
            </button>
          </div>
        )}

        {!showForm && (
          <div className="text-center">
            <button
              onClick={() => setShowForm(true)}
              className="story-btn story-btn-primary"
            >
              <Plus className="h-4 w-4" />
              {data.reviews.addBtn[tone]}
            </button>
          </div>
        )}

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="story-border max-w-lg mx-auto p-6 space-y-5"
            noValidate
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-bold text-amber-900">
                {data.reviews.formTitle[tone]}
              </h3>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-amber-800/40 hover:text-amber-900 hover:bg-amber-100 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="review-name"
                className="text-xs font-bold text-amber-900"
              >
                {data.reviews.nameLabel[tone]}
              </label>
              <input
                id="review-name"
                name="name"
                type="text"
                placeholder="Иван"
                value={form.name}
                onChange={handleChange}
                className={`story-input ${errors.name ? "story-input-error" : ""}`}
              />
              {errors.name && (
                <p className="text-xs text-destructive font-medium">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="review-city"
                className="text-xs font-bold text-amber-900"
              >
                {data.reviews.cityLabel[tone]}
              </label>
              <input
                id="review-city"
                name="city"
                type="text"
                placeholder="г. Владимир"
                value={form.city}
                onChange={handleChange}
                className={`story-input ${errors.city ? "story-input-error" : ""}`}
              />
              {errors.city && (
                <p className="text-xs text-destructive font-medium">
                  {errors.city}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="review-text"
                className="text-xs font-bold text-amber-900"
              >
                {data.reviews.textLabel[tone]}
              </label>
              <textarea
                id="review-text"
                name="text"
                rows={4}
                placeholder={
                  tone === "fairytale"
                    ? "Расскажи, как я тебе помог…"
                    : "Напишите ваш отзыв"
                }
                value={form.text}
                onChange={handleChange}
                className={`story-input resize-y min-h-[100px] ${errors.text ? "story-input-error" : ""}`}
              />
              {errors.text && (
                <p className="text-xs text-destructive font-medium">
                  {errors.text}
                </p>
              )}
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
                  {data.reviews.submitBtn[tone]}
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
