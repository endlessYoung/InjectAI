import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { getExperimentBySlug, getAllExperiments } from '@/lib/content';
import { formatDate } from '@/lib/utils';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllExperiments().map((exp) => ({
    slug: exp.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exp = getExperimentBySlug(slug);
  if (!exp) return {};

  return {
    title: `Experiment #${String(exp.experimentNumber).padStart(3, '0')}: ${exp.title}`,
    description: exp.description,
  };
}

const statusConfig = {
  draft: { label: 'Draft', class: 'border-yellow-600/30 text-yellow-600 bg-yellow-600/10' },
  running: { label: 'Running', class: 'border-blue-600/30 text-blue-600 bg-blue-600/10' },
  completed: { label: 'Completed', class: 'border-accent/30 text-accent bg-accent-muted' },
} as const;

function StatusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

export default async function ExperimentDetailPage({ params }: Props) {
  const { slug } = await params;
  const exp = getExperimentBySlug(slug);
  if (!exp) notFound();

  const status = statusConfig[exp.status];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        href="/experiments"
        className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
        Back to Experiments
      </Link>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-2xl font-mono text-muted-foreground">
            #{String(exp.experimentNumber).padStart(3, '0')}
          </span>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${status.class}`}>
            <StatusIcon />
            {status.label}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
          {exp.title}
        </h1>
        <p className="text-sm text-muted-foreground mb-4">
          {exp.description}
        </p>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ClockIcon />
            {formatDate(exp.date)}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {exp.tags.map((tag) => (
              <Badge key={tag} variant="default" size="sm">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <article className="prose">
        <h2>Background</h2>
        <p>
          This experiment explores {exp.title.toLowerCase()} as part of our ongoing research
          into AI engineering patterns and best practices.
        </p>

        <h2>Hypothesis</h2>
        <p>
          Detailed hypothesis and expected outcomes will be documented here.
        </p>

        <h2>Methodology</h2>
        <p>
          The experimental setup, metrics, and evaluation criteria will be described in detail.
        </p>

        {exp.status === 'completed' && (
          <>
            <h2>Results</h2>
            <p>Experimental results and analysis will be presented here.</p>

            <h2>Conclusions</h2>
            <p>Key takeaways and implications for future work.</p>
          </>
        )}

        {exp.status === 'running' && (
          <blockquote>
            This experiment is currently in progress. Results will be published upon completion.
          </blockquote>
        )}

        {exp.status === 'draft' && (
          <blockquote>
            This experiment is in the planning phase. Details will be finalized soon.
          </blockquote>
        )}
      </article>
    </div>
  );
}
