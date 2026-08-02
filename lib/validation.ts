import { z } from "zod";

export const createRequestSchema = z.object({
  service: z.string().min(1, "Выбери услугу"),
  name: z.string().min(1, "Укажи своё имя").max(200),
  phone: z.string().min(1, "Укажи телефон").max(20),
  address: z.string().min(1, "Укажи адрес").max(500),
  comment: z.string().max(2000).optional(),
});

export type CreateRequestInput = z.infer<typeof createRequestSchema>;

export const createReviewSchema = z.object({
  name: z.string().min(1, "Укажи своё имя").max(200),
  city: z.string().min(1, "Укажи свой город").max(200),
  text: z.string().min(1, "Напиши отзыв").max(5000),
});

export type CreateReviewInput = z.infer<typeof createReviewSchema>;
