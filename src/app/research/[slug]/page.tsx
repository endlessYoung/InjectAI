import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { getResearchBySlug, getAllResearch } from '@/lib/content';
import { formatDate } from '@/lib/utils';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllResearch().map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getResearchBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ResearchArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getResearchBySlug(slug);

  if (!article) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      {/* Back link */}
      <Link
        href="/research"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
        Back to Research
      </Link>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant="primary" size="md">
            {article.category}
          </Badge>
          {article.readingTime && (
            <span className="text-xs text-muted-foreground">
              {article.readingTime} min read
            </span>
          )}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          {article.title}
        </h1>
        <p className="text-sm text-muted-foreground mb-4">
          {article.description}
        </p>
        <div className="flex items-center justify-between">
          <time className="text-xs text-muted-foreground">
            {formatDate(article.date)}
          </time>
          <div className="flex flex-wrap gap-1.5">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="default" size="sm">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Content placeholder */}
      <article className="prose">
        <p>
          This article is being written. The full content will include detailed analysis,
          code examples, architecture diagrams, and practical implementation guidance.
        </p>
        <h2>Overview</h2>
        <p>
          {article.description}
        </p>
        <h2>Key Concepts</h2>
        <ul>
          {article.tags.map((tag) => (
            <li key={tag}><strong>{tag}:</strong> Detailed exploration of this concept in the context of {article.title.toLowerCase()}.</li>
          ))}
        </ul>
        <h2>Implementation</h2>
        <p>
          Code examples, architecture decisions, and best practices will be covered in the full article.
        </p>
      </article>
    </div>
  );
}
