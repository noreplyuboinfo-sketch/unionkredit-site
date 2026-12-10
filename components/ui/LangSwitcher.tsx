'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import { localeConfigs, localeNames, locales } from '@/lib/locales';
import { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LangSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (newLocale: string) => {
    setIsOpen(false);
    router.replace(pathname, { locale: newLocale as (typeof locales)[number] });
  };

  const current = localeConfigs[locale as (typeof locales)[number]] ?? localeConfigs.de;

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Select country and language"
        className="flex items-center gap-2 px-3 py-2 rounded-lg border border-line bg-white hover:border-slate-300 transition-colors text-ink text-sm font-medium"
      >
        <Globe className="w-4 h-4 text-brand" />
        <span className="uppercase tracking-wide">{current.shortLabel}</span>
        <span className="hidden sm:inline text-ink2 font-normal text-xs">
          · {current.currencyCode}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-ink2" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-52 bg-white rounded-card shadow-cardHover border border-line overflow-hidden z-50">
          <div className="py-1.5">
            {locales.map((l) => {
              const isActive = locale === l;
              return (
                <button
                  key={l}
                  type="button"
                  onClick={() => handleChange(l)}
                  className={cn(
                    'w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors text-left',
                    isActive
                      ? 'text-brand font-semibold bg-brand-light/60'
                      : 'text-ink2 hover:bg-slate-50 hover:text-ink'
                  )}
                >
                  <span>{localeNames[l]}</span>
                  {isActive && <Check className="w-4 h-4 text-brand shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
