import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { getKnowledgeBySlug, getAllKnowledge } from '@/lib/content';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllKnowledge().map((entry) => ({
    slug: entry.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getKnowledgeBySlug(slug);
  if (!entry) return {};

  return {
    title: `${entry.title} | Knowledge`,
    description: entry.description,
  };
}

export default async function KnowledgeEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = getKnowledgeBySlug(slug);
  if (!entry) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href="/knowledge"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
        Back to Knowledge Base
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-3">{entry.title}</h1>
        <p className="text-sm text-muted-foreground mb-4">{entry.description}</p>
        <div className="flex flex-wrap gap-1.5">
          {entry.tags.map((tag) => (
            <Link key={tag} href={`/knowledge?tag=${tag.toLowerCase()}`}>
              <Badge variant="primary" size="sm">
                {tag}
              </Badge>
            </Link>
          ))}
        </div>
      </div>

      <article className="prose">
        <p>{entry.description}</p>
        <p>
          This knowledge entry provides a comprehensive overview of{" "}
          <strong>{entry.title}</strong> and its role in AI engineering.
        </p>

        <h2>Related Topics</h2>
        <ul>
          {entry.related.map((relatedSlug) => {
            const related = getKnowledgeBySlug(relatedSlug);
            return (
              <li key={relatedSlug}>
                {related ? (
                  <Link href={`/knowledge/${related.slug}`}>
                    {related.title}
                  </Link>
                ) : (
                  relatedSlug
                )}
              </li>
            );
          })}
        </ul>
      </article>
    </div>
  );
}
