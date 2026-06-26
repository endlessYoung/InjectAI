import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { SITE } from '@/lib/constants';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="mb-6">
        <div className="w-16 h-16 rounded-2xl bg-primary-muted text-primary flex items-center justify-center mx-auto mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">404</h1>
        <p className="text-sm text-muted-foreground">
          This page doesn&apos;t exist in the knowledge base.
        </p>
      </div>
      <Link href="/">
        <Button variant="primary">
          Back to {SITE.name}
        </Button>
      </Link>
    </div>
  );
}
