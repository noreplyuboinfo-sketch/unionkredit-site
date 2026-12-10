'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { LegalModal } from '../ui/LegalModal';
import { Logo } from '../ui/Logo';
import { Mail } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const [modalType, setModalType] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-ink text-white pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-5">
            <div className="mb-4">
              <Logo inverted />
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t('about')}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-semibold text-sm text-white mb-4">
              {t('links.title')}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="#loans" className="hover:text-white transition-colors">
                  {t('links.loans')}
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  {t('links.howItWorks')}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  {t('links.faq')}
                </a>
              </li>
              <li>
                <a
                  href="#application-form"
                  className="hover:text-white transition-colors"
                >
                  {t('links.contact')}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-semibold text-sm text-white mb-4">
              {t('legal.title')}
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => setModalType('privacy')}
                  className="hover:text-white transition-colors text-left"
                >
                  {t('legal.privacy')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModalType('terms')}
                  className="hover:text-white transition-colors text-left"
                >
                  {t('legal.terms')}
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-semibold text-sm text-white mb-4">
              {t('contactTitle')}
            </h4>
            <a
              href="mailto:unionkkredit@gmail.com"
              className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <span>unionkkredit@gmail.com</span>
            </a>
          </div>
        </div>

        <div className="pt-8 text-slate-400 text-xs flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div>
            © {new Date().getFullYear()} Union-Kredit. {t('copyright')}
          </div>
          <div className="max-w-xl leading-relaxed">{t('responsible')}</div>
        </div>
      </div>

      <LegalModal
        isOpen={modalType !== null}
        onClose={() => setModalType(null)}
        type={modalType}
      />
    </footer>
  );
}
