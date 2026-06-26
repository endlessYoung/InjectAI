import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { formatDateShort } from '@/lib/utils';

interface Article {
  title: string;
  description: string;
  date: string;
  tags: string[];
  category: string;
  slug: string;
}

const featuredArticles: Article[] = [
  {
    title: 'Building Effective Agent Systems',
    description: 'A deep dive into architecture patterns for building reliable LLM-powered agent systems.',
    date: '2026-06-15',
    tags: ['Agent', 'Architecture'],
    category: 'Agent Systems',
    slug: 'building-effective-agent-systems',
  },
  {
    title: 'Context Window Optimization Strategies',
    description: 'Techniques for maximizing utility within LLM context windows while minimizing token usage.',
    date: '2026-05-28',
    tags: ['LLM', 'Context Engineering'],
    category: 'Context Engineering',
    slug: 'context-window-optimization',
  },
  {
    title: 'RAG Pipeline Design for Production',
    description: 'Lessons learned from building and scaling RAG pipelines in production environments.',
    date: '2026-05-10',
    tags: ['RAG', 'Architecture'],
    category: 'AI Engineering',
    slug: 'rag-pipeline-production',
  },
];

export function FeaturedResearch() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-1">Featured Research</h2>
            <p className="text-sm text-muted-foreground">Latest articles and deep dives</p>
          </div>
          <Link href="/research">
            <Button variant="ghost" size="sm">
              View all
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {featuredArticles.map((article) => (
            <Link key={article.slug} href={`/research/${article.slug}`}>
              <Card variant="interactive" className="h-full flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="primary" size="sm">
                    {article.category}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground">
                    {formatDateShort(article.date)}
                  </span>
                </div>
                <h3 className="text-sm font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1 line-clamp-3">
                  {article.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="default" size="sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
