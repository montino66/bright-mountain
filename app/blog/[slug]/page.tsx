import { notFound } from "next/navigation";
import { blogArticles } from "@/lib/texts";
import { BlogArticleContent } from "@/components/blog-article-content";

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00Z");
  const months = [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export async function generateStaticParams() {
  return blogArticles.map((article) => ({ slug: article.slug }));
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = blogArticles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const formattedDate = formatDate(article.date);

  return (
    <BlogArticleContent
      slug={article.slug}
      title={article.title}
      description={article.description}
      date={formattedDate}
      paragraphs={article.paragraphs}
      moral={article.moral}
    />
  );
}
