'use client';

import { useTranslations } from 'next-intl';
import { Logo } from '../ui/Logo';
import { LangSwitcher } from '../ui/LangSwitcher';
import { Button } from '../ui/Button';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const t = useTranslations('header');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToForm = () => {
    setIsMobileMenuOpen(false);
    document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 py-3.5 flex items-center justify-between gap-4">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="hover:opacity-85 transition-opacity shrink-0"
        >
          <Logo />
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-ink2">
          <a href="#loans" className="hover:text-ink transition-colors">
            {t('loans')}
          </a>
          <a href="#how-it-works" className="hover:text-ink transition-colors">
            {t('howItWorks')}
          </a>
          <a href="#faq" className="hover:text-ink transition-colors">
            {t('faq')}
          </a>
          <a href="#application-form" className="hover:text-ink transition-colors">
            {t('contact')}
          </a>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <LangSwitcher />
          <Button
            type="button"
            className="hidden lg:inline-flex h-10 px-5 text-sm"
            onClick={scrollToForm}
          >
            {t('cta')}
          </Button>
          <button
            type="button"
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-lg border border-line text-ink hover:bg-slate-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-line px-4 sm:px-6 py-4 flex flex-col gap-3">
          <a
            href="#loans"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-sm font-medium text-ink2 hover:text-ink py-2 border-b border-line/60"
          >
            {t('loans')}
          </a>
          <a
            href="#how-it-works"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-sm font-medium text-ink2 hover:text-ink py-2 border-b border-line/60"
          >
            {t('howItWorks')}
          </a>
          <a
            href="#faq"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-sm font-medium text-ink2 hover:text-ink py-2 border-b border-line/60"
          >
            {t('faq')}
          </a>
          <a
            href="#application-form"
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-sm font-medium text-ink2 hover:text-ink py-2"
          >
            {t('contact')}
          </a>
          <Button type="button" className="w-full mt-1" onClick={scrollToForm}>
            {t('cta')}
          </Button>
        </div>
      )}
    </header>
  );
}
