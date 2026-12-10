'use client';

import { useTranslations } from 'next-intl';
import { Reveal } from '../ui/Reveal';

export function TrustBar() {
  const t = useTranslations('trustBar');
  const items = [0, 1, 2, 3].map((i) => ({
    value: t(`items.${i}.value`),
    label: t(`items.${i}.label`),
  }));

  return (
    <section className="bg-white border-y border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-line">
          {items.map((item, idx) => (
            <Reveal key={idx} delay={idx * 60} className="lg:px-6 first:lg:pl-0 last:lg:pr-0">
              <div className="text-2xl sm:text-3xl font-display font-bold text-ink tabular-nums mb-1">
                {item.value}
              </div>
              <div className="text-xs sm:text-sm text-ink2 leading-snug">
                {item.label}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
