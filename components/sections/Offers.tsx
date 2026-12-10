'use client';

import { useTranslations } from 'next-intl';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';
import { User, Home, Landmark, ArrowUpRight } from 'lucide-react';
import { useLoanSelection } from '../providers/LoanContext';

export function Offers() {
  const t = useTranslations('offers');
  const { applySelection } = useLoanSelection();

  const offers = [
    {
      id: 'conso',
      icon: User,
      defaultAmount: 15000,
      defaultMonths: 48,
      title: t('items.0.title'),
      desc: t('items.0.desc'),
      amount: t('items.0.amount'),
    },
    {
      id: 'immo',
      icon: Home,
      defaultAmount: 75000,
      defaultMonths: 120,
      title: t('items.1.title'),
      desc: t('items.1.desc'),
      amount: t('items.1.amount'),
    },
    {
      id: 'travaux',
      icon: Landmark,
      defaultAmount: 35000,
      defaultMonths: 60,
      title: t('items.2.title'),
      desc: t('items.2.desc'),
      amount: t('items.2.amount'),
    },
  ];

  return (
    <section id="loans" className="py-16 sm:py-24 bg-bg">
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
          {offers.map((offer, i) => (
            <Reveal key={offer.id} delay={i * 80}>
              <Card
                hoverEffect
                className="p-7 h-full flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-brand-light text-brand flex items-center justify-center mb-6">
                    <offer.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-ink mb-2.5">{offer.title}</h3>
                  <p className="text-sm sm:text-base text-ink2 leading-relaxed mb-8">
                    {offer.desc}
                  </p>
                </div>

                <div className="pt-5 border-t border-line flex items-end justify-between gap-4">
                  <div>
                    <div className="text-xs text-ink2 mb-0.5">{t('upTo')}</div>
                    <div className="text-xl font-bold text-ink tabular-nums">
                      {offer.amount}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      applySelection(offer.defaultAmount, offer.defaultMonths, offer.title)
                    }
                    className="inline-flex items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark transition-colors"
                  >
                    <span>{t('selectOffer')}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
