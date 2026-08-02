import { NextRequest, NextResponse } from "next/server";
import { isDatabaseAvailable } from "@/lib/db";
import { getAllReviews, createReview } from "@/lib/models";
import { mockReviews } from "@/lib/mock-data";
import { createReviewSchema } from "@/lib/validation";

export async function GET() {
  const dbAvailable = await isDatabaseAvailable();

  if (dbAvailable) {
    try {
      const reviews = await getAllReviews();
      if (reviews.length > 0) {
        return NextResponse.json(reviews);
      }
    } catch (error) {
      console.error("Ошибка получения отзывов:", error);
    }
  }

  return NextResponse.json(mockReviews);
}

export async function POST(request: NextRequest) {
  const dbAvailable = await isDatabaseAvailable();

  if (!dbAvailable) {
    return NextResponse.json(
      { error: "База данных недоступна в статическом режиме" },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();

    const parsed = createReviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Некорректные данные",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const newReview = await createReview(parsed.data);

    return NextResponse.json(newReview, { status: 201 });
  } catch (error) {
    console.error("Ошибка создания отзыва:", error);
    return NextResponse.json(
      { error: "Ошибка создания отзыва" },
      { status: 500 }
    );
  }
}
