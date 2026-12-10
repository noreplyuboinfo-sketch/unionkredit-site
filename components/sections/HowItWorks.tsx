'use client';

import { useTranslations } from 'next-intl';
import { Reveal } from '../ui/Reveal';

export function HowItWorks() {
  const t = useTranslations('howItWorks');

  const steps = [0, 1, 2].map((i) => ({
    num: String(i + 1).padStart(2, '0'),
    title: t(`items.${i}.title`),
    desc: t(`items.${i}.desc`),
  }));

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-white border-y border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand">
              {t('eyebrow')}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-ink mt-2 mb-4">
              {t('title')}
            </h2>
            <p className="text-base sm:text-lg text-ink2 leading-relaxed">
              {t('subtitle')}
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 80}>
              <div className="p-7 rounded-card bg-bg border border-line h-full flex flex-col">
                <span className="text-xs font-bold tracking-widest text-brand tabular-nums mb-5">
                  {step.num}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-ink mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-ink2 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
