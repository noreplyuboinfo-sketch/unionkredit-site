'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useLocale, useTranslations } from 'next-intl';
import { sendEmailAction } from '@/app/actions/sendEmail';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { LOAN_CONSTANTS } from '@/lib/loan';
import { getLocaleConfig } from '@/lib/locales';
import { useLoanSelection } from '../providers/LoanContext';
import { CheckCircle2, Lock, Mail, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ApplicationForm() {
  const t = useTranslations('form');
  const locale = useLocale();
  const cfg = getLocaleConfig(locale);
  const { amount, months, purpose } = useLoanSelection();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const schema = z.object({
    firstName: z.string().trim().min(2, { message: t('errors.required') }),
    lastName: z.string().trim().min(2, { message: t('errors.required') }),
    email: z.string().trim().email({ message: t('errors.email') }),
    phone: z.string().trim().min(7, { message: t('errors.phone') }),
    amount: z
      .number({ message: t('errors.required') })
      .min(LOAN_CONSTANTS.MIN_AMOUNT, { message: t('errors.amountRange') })
      .max(LOAN_CONSTANTS.MAX_AMOUNT, { message: t('errors.amountRange') }),
    months: z
      .number({ message: t('errors.required') })
      .min(LOAN_CONSTANTS.MIN_MONTHS, { message: t('errors.monthsRange') })
      .max(LOAN_CONSTANTS.MAX_MONTHS, { message: t('errors.monthsRange') }),
    purpose: z.string().max(1000).optional(),
  });

  type FormData = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      amount,
      months,
      purpose,
    },
  });

  useEffect(() => {
    setValue('amount', amount, { shouldValidate: false });
  }, [amount, setValue]);

  useEffect(() => {
    setValue('months', months, { shouldValidate: false });
  }, [months, setValue]);

  useEffect(() => {
    if (purpose) {
      setValue('purpose', purpose, { shouldValidate: false });
    }
  }, [purpose, setValue]);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const result = await sendEmailAction({
        ...data,
        locale: cfg.code,
      });
      if (!result || !result.success) {
        setSubmitError(t('errors.submitFailed'));
        return;
      }
      setIsSubmitted(true);
    } catch {
      setSubmitError(t('errors.submitFailed'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    reset({ amount, months, purpose: '' });
    setSubmitError(null);
    setIsSubmitted(false);
  };

  const inputBaseClass =
    'w-full px-3.5 py-2.5 rounded-lg border bg-bg text-sm sm:text-base text-ink placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand/20 focus:border-brand transition-colors';

  return (
    <section id="application-form" className="py-16 sm:py-24 bg-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand">
              {t('eyebrow')}
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold text-ink mt-2 mb-4">
              {t('title')}
            </h2>
            <p className="text-base text-ink2 leading-relaxed mb-8">
              {t('subtitle')}
            </p>

            <ul className="space-y-3.5 mb-8">
              {[0, 1, 2].map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-ink2">
                  <CheckCircle2 className="w-4 h-4 text-trust shrink-0 mt-0.5" />
                  <span>{t(`trustPoints.${i}`)}</span>
                </li>
              ))}
            </ul>

            <div className="p-5 rounded-card bg-white border border-line">
              <div className="text-xs font-semibold uppercase tracking-wider text-ink2 mb-2">
                E-Mail
              </div>
              <a
                href="mailto:unionkkredit@gmail.com"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-ink hover:text-brand transition-colors"
              >
                <Mail className="w-4 h-4 text-brand shrink-0" />
                <span>unionkkredit@gmail.com</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <Card className="p-6 sm:p-8 lg:p-10">
              {isSubmitted ? (
                <div className="text-center py-8 sm:py-12">
                  <div className="w-14 h-14 bg-emerald-50 text-trust rounded-full flex items-center justify-center mx-auto mb-5 border border-emerald-200">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-ink mb-3">
                    {t('success.title')}
                  </h3>
                  <p className="text-ink2 text-base max-w-md mx-auto mb-7 leading-relaxed">
                    {t('success.desc')}
                  </p>
                  <Button type="button" variant="outline" onClick={handleReset}>
                    {t('success.newRequest')}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">
                        {t('fields.firstName')}
                      </label>
                      <input
                        {...register('firstName')}
                        autoComplete="given-name"
                        className={cn(
                          inputBaseClass,
                          errors.firstName ? 'border-red-500' : 'border-line'
                        )}
                      />
                      {errors.firstName && (
                        <span className="text-red-600 text-xs mt-1 block">
                          {errors.firstName.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">
                        {t('fields.lastName')}
                      </label>
                      <input
                        {...register('lastName')}
                        autoComplete="family-name"
                        className={cn(
                          inputBaseClass,
                          errors.lastName ? 'border-red-500' : 'border-line'
                        )}
                      />
                      {errors.lastName && (
                        <span className="text-red-600 text-xs mt-1 block">
                          {errors.lastName.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">
                        {t('fields.email')}
                      </label>
                      <input
                        type="email"
                        {...register('email')}
                        autoComplete="email"
                        className={cn(
                          inputBaseClass,
                          errors.email ? 'border-red-500' : 'border-line'
                        )}
                      />
                      {errors.email && (
                        <span className="text-red-600 text-xs mt-1 block">
                          {errors.email.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">
                        {t('fields.phone')}
                      </label>
                      <input
                        type="tel"
                        {...register('phone')}
                        autoComplete="tel"
                        className={cn(
                          inputBaseClass,
                          errors.phone ? 'border-red-500' : 'border-line'
                        )}
                      />
                      {errors.phone && (
                        <span className="text-red-600 text-xs mt-1 block">
                          {errors.phone.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">
                        {t('fields.amount')} ({cfg.currencyCode})
                      </label>
                      <input
                        type="number"
                        min={LOAN_CONSTANTS.MIN_AMOUNT}
                        max={LOAN_CONSTANTS.MAX_AMOUNT}
                        step={500}
                        {...register('amount', { valueAsNumber: true })}
                        className={cn(
                          inputBaseClass,
                          'tabular-nums',
                          errors.amount ? 'border-red-500' : 'border-line'
                        )}
                      />
                      {errors.amount && (
                        <span className="text-red-600 text-xs mt-1 block">
                          {errors.amount.message}
                        </span>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-ink mb-1.5">
                        {t('fields.months')}
                      </label>
                      <input
                        type="number"
                        min={LOAN_CONSTANTS.MIN_MONTHS}
                        max={LOAN_CONSTANTS.MAX_MONTHS}
                        step={6}
                        {...register('months', { valueAsNumber: true })}
                        className={cn(
                          inputBaseClass,
                          'tabular-nums',
                          errors.months ? 'border-red-500' : 'border-line'
                        )}
                      />
                      {errors.months && (
                        <span className="text-red-600 text-xs mt-1 block">
                          {errors.months.message}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">
                      {t('fields.purpose')}
                    </label>
                    <textarea
                      rows={3}
                      {...register('purpose')}
                      placeholder={t('fields.purposePlaceholder')}
                      className={cn(inputBaseClass, 'border-line resize-none')}
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      withChevron={!isSubmitting}
                      className="w-full h-12"
                    >
                      {isSubmitting ? t('submitting') : t('submit')}
                    </Button>
                  </div>

                  <p className="flex items-center justify-center gap-2 text-xs text-ink2 pt-1 text-center">
                    <Lock className="w-3.5 h-3.5 text-trust shrink-0" />
                    <span>{t('secureInfo')}</span>
                  </p>
                </form>
              )}
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
