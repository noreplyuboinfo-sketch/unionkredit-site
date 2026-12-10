'use client';

import { useTranslations } from 'next-intl';
import { Reveal } from '../ui/Reveal';
import { Button } from '../ui/Button';
import { Simulator } from './Simulator';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="bg-bg pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <Reveal delay={50} className="lg:col-span-6 flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-line text-ink text-xs font-medium mb-6 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-trust shrink-0" />
            <span>{t('badge')}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-bold text-ink leading-[1.12] tracking-tight mb-5">
            {t.rich('title', {
              highlight: (chunks) => (
                <span className="text-brand">{chunks}</span>
              ),
            })}
          </h1>

          <p className="text-base sm:text-lg text-ink2 leading-relaxed mb-8 max-w-xl">
            {t('subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mb-8">
            <Button
              type="button"
              withChevron
              onClick={() =>
                document
                  .getElementById('application-form')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="w-full sm:w-auto"
            >
              {t('ctaPrimary')}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                document
                  .getElementById('how-it-works')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="w-full sm:w-auto"
            >
              {t('ctaSecondary')}
            </Button>
          </div>

          <ul className="space-y-2.5 text-sm text-ink2">
            {(['trust1', 'trust2', 'trust3'] as const).map((key) => (
              <li key={key} className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-trust shrink-0" />
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-6 w-full">
          <Simulator />
        </Reveal>
      </div>
    </section>
  );
}
