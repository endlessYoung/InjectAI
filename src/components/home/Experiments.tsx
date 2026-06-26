import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EXPERIMENTS } from '@/lib/constants';

const statusConfig = {
  draft: { label: 'Draft', class: 'border-yellow-600/30 text-yellow-600 bg-yellow-600/10' },
  running: { label: 'Running', class: 'border-blue-600/30 text-blue-600 bg-blue-600/10' },
  completed: { label: 'Completed', class: 'border-accent/30 text-accent bg-accent-muted' },
} as const;

export function Experiments() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight mb-1">Experiments</h2>
            <p className="text-sm text-muted-foreground">Continuous research logs</p>
          </div>
          <Link href="/experiments">
            <Button variant="ghost" size="sm">
              View all
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Button>
          </Link>
        </div>

        <div className="space-y-3">
          {EXPERIMENTS.map((exp) => {
            const status = statusConfig[exp.status];
            return (
              <Link key={exp.number} href={`/experiments/exp-${String(exp.number).padStart(3, '0')}`}>
                <Card variant="interactive">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-surface-alt border border-border flex items-center justify-center shrink-0">
                        <span className="text-[10px] font-mono text-muted-foreground">
                          #{String(exp.number).padStart(3, '0')}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-medium mb-1 group-hover:text-primary transition-colors">
                          {exp.title}
                        </h3>
                        <p className="text-xs text-muted-foreground line-clamp-1">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="hidden sm:flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <Badge key={tag} variant="default" size="sm">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border ${status.class}`}>
                        {status.label}
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
