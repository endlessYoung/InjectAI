import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { getAllExperiments } from '@/lib/content';
import { formatDateShort } from '@/lib/utils';

const statusConfig = {
  draft: { label: 'Draft', class: 'border-yellow-600/30 text-yellow-600 bg-yellow-600/10' },
  running: { label: 'Running', class: 'border-blue-600/30 text-blue-600 bg-blue-600/10' },
  completed: { label: 'Completed', class: 'border-accent/30 text-accent bg-accent-muted' },
} as const;

export default function ExperimentsPage() {
  const experiments = getAllExperiments();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Experiments</h1>
        <p className="text-sm text-muted-foreground">
          Continuous research logs documenting hypotheses, procedures, results, and conclusions.
        </p>
      </div>

      <div className="space-y-3">
        {experiments.map((exp) => {
          const status = statusConfig[exp.status];
          return (
            <Link key={exp.slug} href={`/experiments/${exp.slug}`}>
              <Card variant="interactive">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-alt border border-border flex items-center justify-center shrink-0">
                    <span className="text-xs font-mono text-muted-foreground">
                      #{String(exp.experimentNumber).padStart(3, '0')}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-sm font-semibold mb-1 group-hover:text-primary transition-colors">
                          {exp.title}
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          {exp.description}
                        </p>
                      </div>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border whitespace-nowrap shrink-0 ${status.class}`}>
                        {status.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-[10px] text-muted-foreground">
                        {formatDateShort(exp.date)}
                      </span>
                      {exp.tags.map((tag) => (
                        <Badge key={tag} variant="default" size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
