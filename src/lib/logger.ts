type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  id: string;
  level: LogLevel;
  message: string;
  source?: string;
  data?: unknown;
  stack?: string;
  timestamp: string;
}

const LOG_LEVEL_PRIORITY: Record<LogLevel, number> = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

const isDev = process.env.NODE_ENV === 'development';

// In-memory ring buffer for recent logs
const MAX_LOG_ENTRIES = 200;
const logHistory: LogEntry[] = [];

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function createEntry(
  level: LogLevel,
  message: string,
  source?: string,
  data?: unknown
): LogEntry {
  const entry: LogEntry = {
    id: generateId(),
    level,
    message,
    source,
    data,
    timestamp: new Date().toISOString(),
  };

  if (data instanceof Error) {
    entry.stack = data.stack;
    entry.data = { message: data.message, name: data.name };
  }

  // Keep in memory ring buffer
  logHistory.push(entry);
  if (logHistory.length > MAX_LOG_ENTRIES) {
    logHistory.shift();
  }

  return entry;
}

function formatLog(entry: LogEntry): string {
  const time = new Date(entry.timestamp).toLocaleTimeString();
  const src = entry.source ? ` [${entry.source}]` : '';
  return `[${time}] [${entry.level.toUpperCase()}]${src} ${entry.message}`;
}

const logger = {
  debug(message: string, source?: string, data?: unknown) {
    if (!isDev) return;
    const entry = createEntry('debug', message, source, data);
    console.debug(formatLog(entry), data ?? '');
  },

  info(message: string, source?: string, data?: unknown) {
    const entry = createEntry('info', message, source, data);
    if (isDev) console.info(formatLog(entry), data ?? '');
  },

  warn(message: string, source?: string, data?: unknown) {
    const entry = createEntry('warn', message, source, data);
    if (isDev) console.warn(formatLog(entry), data ?? '');
  },

  error(message: string, source?: string, data?: unknown) {
    const entry = createEntry('error', message, source, data);
    console.error(formatLog(entry), data ?? '');
  },

  /** Capture an exception with context */
  exception(error: Error, source?: string) {
    const entry = createEntry('error', error.message, source, error);
    console.error(formatLog(entry), error);
    return entry;
  },

  /** Get all recent logs, optionally filtered by level */
  getLogs(minLevel?: LogLevel): LogEntry[] {
    if (!minLevel) return [...logHistory];
    const priority = LOG_LEVEL_PRIORITY[minLevel];
    return logHistory.filter((e) => LOG_LEVEL_PRIORITY[e.level] >= priority);
  },

  /** Clear all stored logs */
  clear(): void {
    logHistory.length = 0;
  },
};

export { logger };
export type { LogLevel, LogEntry };
