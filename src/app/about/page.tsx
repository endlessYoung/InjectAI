import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SITE } from '@/lib/constants';

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const skills = [
  { category: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'TailwindCSS', 'Framer Motion'] },
  { category: 'AI/ML', items: ['LLM Integration', 'RAG', 'Agent Systems', 'Prompt Engineering', 'MCP'] },
  { category: 'Mobile', items: ['Android', 'Kotlin', 'TensorFlow Lite', 'ML Kit'] },
  { category: 'Infrastructure', items: ['Docker', 'Vercel', 'GitHub Actions', 'CI/CD'] },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight mb-2">About</h1>
        <p className="text-sm text-muted-foreground">
          {SITE.name} — {SITE.nameCN}
        </p>
      </div>

      {/* Bio */}
      <section className="mb-12">
        <Card>
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Avatar placeholder */}
            <div className="w-20 h-20 rounded-2xl bg-primary-muted text-primary flex items-center justify-center shrink-0">
              <span className="text-2xl font-bold">AI</span>
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-2">{SITE.slogan}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                {SITE.name} is an AI Engineering Lab — a personal research hub dedicated to exploring
                the frontiers of AI engineering, intelligent agent systems, and the intersection of
                mobile technology with artificial intelligence.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This is not a blog. It is a workspace where engineering meets research —
                documenting experiments, sharing knowledge, and building open source tools
                for the AI community.
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* Skills */}
      <section className="mb-12">
        <h2 className="text-xl font-bold tracking-tight mb-6">Skill Tree</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skills.map((group) => (
            <Card key={group.category}>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <Badge key={skill} variant="default" size="md">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Growth Path */}
      <section className="mb-12">
        <h2 className="text-xl font-bold tracking-tight mb-6">Growth Path</h2>
        <div className="space-y-4">
          {[
            { year: '2026 Q3', title: 'Advanced Agent Frameworks', status: 'current' as const },
            { year: '2026 Q2', title: 'Production RAG Systems', status: 'completed' as const },
            { year: '2026 Q1', title: 'Context Engineering Deep Dive', status: 'completed' as const },
            { year: '2025 Q4', title: 'Android ML Integration', status: 'completed' as const },
          ].map((item) => (
            <div key={item.year} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-2 h-2 rounded-full ${
                  item.status === 'current' ? 'bg-primary' : 'bg-accent'
                }`} />
                <div className="w-px h-full bg-border mt-2" />
              </div>
              <div className="pb-4">
                <span className="text-[10px] text-muted-foreground">{item.year}</span>
                <p className="text-sm font-medium">{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Connect */}
      <section>
        <h2 className="text-xl font-bold tracking-tight mb-6">Connect</h2>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/injectai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 h-10 rounded-lg border border-border bg-surface text-sm font-medium hover:bg-surface-alt transition-all"
          >
            <GithubIcon />
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
