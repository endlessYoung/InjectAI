'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatDateShort } from '@/lib/utils';
import { getAllResearch, getResearchTags, getResearchCategories } from '@/lib/content';
import { logger } from '@/lib/logger';
import type { Article } from '@/types';

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export default function ResearchPage() {
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const articles = getAllResearch();
  const tags = getResearchTags();
  const categories = getResearchCategories();

  const filtered = useMemo(() => {
    const result = articles.filter((a) => {
      if (search && !a.title.toLowerCase().includes(search.toLowerCase()) &&
          !a.description.toLowerCase().includes(search.toLowerCase())) return false;
      if (selectedTag && !a.tags.includes(selectedTag)) return false;
      if (selectedCategory && a.category !== selectedCategory) return false;
      return true;
    });
    logger.debug(
      `Research filter: ${result.length}/${articles.length} articles`,
      'ResearchPage',
      { search, selectedTag, selectedCategory }
    );
    return result;
  }, [articles, search, selectedTag, selectedCategory]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Research</h1>
        <p className="text-sm text-muted-foreground">
          Deep dives into AI engineering, agent systems, and emerging technologies.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="space-y-4 mb-8">
        {/* Search */}
        <div className="relative max-w-md">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
            <SearchIcon />
          </div>
          <input
            type="text"
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-10 pl-10 pr-4 rounded-lg border border-border bg-surface text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
              !selectedCategory
                ? 'bg-primary text-primary-foreground'
                : 'bg-surface border border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(selectedCategory === cat ? null : cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-surface border border-border text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
            >
              <Badge
                variant={selectedTag === tag ? 'primary' : 'default'}
                size="sm"
              >
                {tag}
              </Badge>
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-sm text-muted-foreground">No articles found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((article) => (
            <Link key={article.slug} href={`/research/${article.slug}`}>
              <Card variant="interactive" className="h-full flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="primary" size="sm">
                    {article.category}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground">
                    {formatDateShort(article.date)}
                  </span>
                  {article.readingTime && (
                    <span className="text-[10px] text-muted-foreground ml-auto">
                      {article.readingTime} min
                    </span>
                  )}
                </div>
                <h2 className="text-sm font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {article.title}
                </h2>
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
      )}
    </div>
  );
}
