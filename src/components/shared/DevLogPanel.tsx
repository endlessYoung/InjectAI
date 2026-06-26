'use client';

import { useState, useEffect } from 'react';
import { logger, type LogEntry } from '@/lib/logger';

const LEVEL_COLORS: Record<string, string> = {
  debug: 'text-muted-foreground',
  info: 'text-primary',
  warn: 'text-yellow-500',
  error: 'text-red-500',
};

export function DevLogPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setLogs(logger.getLogs());
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen]);

  if (process.env.NODE_ENV !== 'development') return null;

  const filtered = filter === 'all'
    ? logs
    : logs.filter((l) => l.level === filter);

  const counts = {
    error: logs.filter((l) => l.level === 'error').length,
    warn: logs.filter((l) => l.level === 'warn').length,
  };

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-50 w-10 h-10 rounded-xl bg-surface border border-border shadow-lg flex items-center justify-center hover:bg-surface-alt transition-colors"
        title="Toggle dev log panel"
      >
        <span className="relative">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
            <polyline points="14 2 14 8 20 8" />
          </svg>
          {(counts.error > 0 || counts.warn > 0) && (
            <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-red-500 text-[8px] text-white flex items-center justify-center font-medium">
              {counts.error + counts.warn}
            </span>
          )}
        </span>
      </button>

      {/* Panel */}
      {isOpen && (
        <div className="fixed bottom-16 right-4 z-50 w-[420px] max-h-[480px] rounded-xl border border-border bg-card shadow-xl overflow-hidden flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-surface-alt">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Dev Logs
            </span>
            <div className="flex items-center gap-1">
              {['all', 'error', 'warn', 'info', 'debug'].map((l) => (
                <button
                  key={l}
                  onClick={() => setFilter(l)}
                  className={`px-1.5 py-0.5 rounded text-[10px] font-medium transition-colors ${
                    filter === l
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Log list */}
          <div className="flex-1 overflow-y-auto p-2 space-y-0.5 font-mono text-[10px]">
            {filtered.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No logs</p>
            ) : (
              filtered.map((entry) => (
                <div
                  key={entry.id}
                  className="px-2 py-1 rounded hover:bg-surface-alt transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className={LEVEL_COLORS[entry.level]}>
                      {entry.level.toUpperCase().padEnd(5)}
                    </span>
                    {entry.source && (
                      <span className="text-muted-foreground">
                        [{entry.source}]
                      </span>
                    )}
                    <span className="text-foreground truncate flex-1">
                      {entry.message}
                    </span>
                  </div>
                  {entry.stack && (
                    <pre className="mt-1 text-[9px] text-muted-foreground whitespace-pre-wrap line-clamp-3">
                      {entry.stack.split('\n').slice(0, 3).join('\n')}
                    </pre>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-3 py-1.5 border-t border-border bg-surface-alt">
            <span className="text-[9px] text-muted-foreground">
              {logs.length} entries
            </span>
            <button
              onClick={() => { logger.clear(); setLogs([]); }}
              className="text-[9px] text-muted-foreground hover:text-foreground transition-colors"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </>
  );
}
