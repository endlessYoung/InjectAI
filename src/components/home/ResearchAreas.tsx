import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { RESEARCH_AREAS } from '@/lib/constants';

function BrainIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4a4 4 0 0 1 3.5 2.1 6 6 0 0 1 3.5 0A4 4 0 0 1 20 10a6 6 0 0 1-1.5 4 4 4 0 0 1-6.5 0 4 4 0 0 1-6.5 0A6 6 0 0 1 4 10a4 4 0 0 1 1-3.9 6 6 0 0 1 3.5 0A4 4 0 0 1 12 4Z" />
      <path d="M12 20v-6" />
      <path d="M9 13v-2" />
      <path d="M15 13v-2" />
    </svg>
  );
}

function BotIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v4" />
      <line x1="8" y1="16" x2="8" y2="16" />
      <line x1="16" y1="16" x2="16" y2="16" />
    </svg>
  );
}

function SmartphoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  );
}

function FileTextIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function BoxIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  );
}

function GitForkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="18" r="3" />
      <circle cx="6" cy="6" r="3" />
      <circle cx="18" cy="6" r="3" />
      <path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9" />
      <path d="M12 12v3" />
    </svg>
  );
}

const icons: Record<string, React.ReactNode> = {
  Brain: <BrainIcon />,
  Bot: <BotIcon />,
  Smartphone: <SmartphoneIcon />,
  FileText: <FileTextIcon />,
  Box: <BoxIcon />,
  GitFork: <GitForkIcon />,
};

export function ResearchAreas() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight mb-2">Research Areas</h2>
          <p className="text-sm text-muted-foreground">
            Exploring the frontiers of AI engineering
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {RESEARCH_AREAS.map((area) => (
            <Link key={area.title} href={area.href} className="group">
              <Card variant="interactive" className="h-full">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary-muted text-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {icons[area.icon]}
                  </div>
                  <div>
                    <h3 className="text-sm font-medium mb-1">{area.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
