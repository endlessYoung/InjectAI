'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { getAllKnowledge, getKnowledgeTags } from '@/lib/content';
import { logger } from '@/lib/logger';

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export default function KnowledgePage() {
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const entries = getAllKnowledge();
  const tags = getKnowledgeTags();

  const filtered = useMemo(() => {
    const result = entries.filter((e) => {
      if (search && !e.title.toLowerCase().includes(search.toLowerCase()) &&
          !e.description.toLowerCase().includes(search.toLowerCase())) return false;
      if (selectedTag && !e.tags.includes(selectedTag)) return false;
      return true;
    });
    logger.debug(
      `Knowledge filter: ${result.length}/${entries.length} entries`,
      'KnowledgePage',
      { search, selectedTag }
    );
    return result;
  }, [entries, search, selectedTag]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Knowledge Base</h1>
        <p className="text-sm text-muted-foreground">
          A connected network of AI engineering concepts, techniques, and references.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md mb-6">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          <SearchIcon />
        </div>
        <input
          type="text"
          placeholder="Search knowledge base..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-10 pl-10 pr-4 rounded-lg border border-border bg-surface text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        />
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-8">
        <button
          onClick={() => setSelectedTag(null)}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
            !selectedTag
              ? 'bg-primary text-primary-foreground'
              : 'bg-surface border border-border text-muted-foreground hover:text-foreground'
          }`}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
          >
            <Badge variant={selectedTag === tag ? 'primary' : 'default'} size="sm">
              {tag}
            </Badge>
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-sm text-muted-foreground">No entries found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((entry) => (
            <Link key={entry.slug} href={`/knowledge/${entry.slug}`}>
              <Card variant="interactive" className="h-full">
                <h2 className="text-sm font-semibold mb-2 group-hover:text-primary transition-colors">
                  {entry.title}
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                  {entry.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {entry.tags.map((tag) => (
                    <Badge key={tag} variant="default" size="sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
