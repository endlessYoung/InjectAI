'use client';

import { useLanguage, type Locale } from '@/lib/i18n/context';

const locales: { value: Locale; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'zh', label: '中文' },
];

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="flex items-center gap-0.5">
      {locales.map((l) => (
        <button
          key={l.value}
          onClick={() => setLocale(l.value)}
          className={`px-1.5 py-0.5 rounded text-[11px] font-medium transition-all duration-200 ${
            locale === l.value
              ? 'text-primary bg-primary-muted'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          aria-label={`Switch to ${l.label}`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
