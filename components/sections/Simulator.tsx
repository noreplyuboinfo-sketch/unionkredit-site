'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Card } from '../ui/Card';
import { Slider } from '../ui/Slider';
import { Button } from '../ui/Button';
import { monthlyPayment, totalCost, LOAN_CONSTANTS } from '@/lib/loan';
import { formatCurrency } from '@/lib/locales';
import { useLoanSelection } from '../providers/LoanContext';

export function Simulator() {
  const t = useTranslations('simulator');
  const locale = useLocale();
  const { amount, months, setAmount, setMonths, applySelection } = useLoanSelection();

  const monthly = monthlyPayment(amount, LOAN_CONSTANTS.RATE, months);
  const total = totalCost(monthly, months, amount);

  return (
    <Card className="p-6 sm:p-8 w-full max-w-lg mx-auto lg:ml-auto">
      <div className="mb-6 pb-4 border-b border-line">
        <span className="text-xs font-semibold uppercase tracking-wider text-brand">
          {t('eyebrow')}
        </span>
        <h2 className="text-xl sm:text-2xl font-bold text-ink mt-1">
          {t('title')}
        </h2>
      </div>

      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-baseline mb-2">
            <label className="text-sm font-medium text-ink2">{t('amountLabel')}</label>
            <span className="text-xl sm:text-2xl font-bold text-ink tabular-nums">
              {formatCurrency(amount, locale)}
            </span>
          </div>
          <Slider
            min={LOAN_CONSTANTS.MIN_AMOUNT}
            max={LOAN_CONSTANTS.MAX_AMOUNT}
            step={500}
            value={amount}
            onChange={setAmount}
            aria-label={t('amountLabel')}
          />
          <div className="flex justify-between text-xs text-ink2/80 tabular-nums mt-1">
            <span>{formatCurrency(LOAN_CONSTANTS.MIN_AMOUNT, locale)}</span>
            <span>{formatCurrency(LOAN_CONSTANTS.MAX_AMOUNT, locale)}</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-baseline mb-2">
            <label className="text-sm font-medium text-ink2">{t('durationLabel')}</label>
            <span className="text-xl sm:text-2xl font-bold text-ink tabular-nums">
              {months} {t('months')}
            </span>
          </div>
          <Slider
            min={LOAN_CONSTANTS.MIN_MONTHS}
            max={LOAN_CONSTANTS.MAX_MONTHS}
            step={6}
            value={months}
            onChange={setMonths}
            aria-label={t('durationLabel')}
          />
          <div className="flex justify-between text-xs text-ink2/80 tabular-nums mt-1">
            <span>{LOAN_CONSTANTS.MIN_MONTHS} {t('months')}</span>
            <span>{LOAN_CONSTANTS.MAX_MONTHS} {t('months')}</span>
          </div>
        </div>
      </div>

      <div className="mt-7 p-5 rounded-xl bg-bg border border-line">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-line">
          <div>
            <div className="text-xs font-medium uppercase tracking-wider text-ink2 mb-1">
              {t('monthlyPayment')}
            </div>
            <div className="text-3xl sm:text-4xl font-display font-bold text-brand tabular-nums">
              {formatCurrency(monthly, locale, 2)}
            </div>
          </div>
          <div className="text-left sm:text-right text-xs sm:text-sm text-ink2 space-y-1">
            <div>
              {t('taeg')}:{' '}
              <span className="font-semibold text-ink tabular-nums">
                {(LOAN_CONSTANTS.RATE * 100).toFixed(2)} %
              </span>
            </div>
            <div>
              {t('totalCost')}:{' '}
              <span className="font-semibold text-ink tabular-nums">
                {formatCurrency(total, locale, 2)}
              </span>
            </div>
          </div>
        </div>

        <p className="text-xs text-ink2 mt-3 mb-4">{t('note')}</p>

        <Button
          type="button"
          onClick={() => applySelection(amount, months)}
          withChevron
          className="w-full"
        >
          {t('cta')}
        </Button>
      </div>
    </Card>
  );
}
