'use client';

import { useTranslations } from 'next-intl';
import { Reveal } from '../ui/Reveal';
import { Accordion } from '../ui/Accordion';

export function Faq() {
  const t = useTranslations('faq');
  const items = Array.from({ length: 5 }).map((_, i) => ({
    id: `faq-${i}`,
    title: t(`items.${i}.q`),
    content: t(`items.${i}.a`),
  }));

  return (
    <section id="faq" className="py-16 sm:py-24 bg-white border-t border-line">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand">
              {t('eyebrow')}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-ink mt-2 mb-3">
              {t('title')}
            </h2>
            <p className="text-base sm:text-lg text-ink2">{t('subtitle')}</p>
          </div>
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
