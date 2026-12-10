'use client';

import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { Button } from './Button';

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'privacy' | 'terms' | null;
}

export function LegalModal({ isOpen, onClose, type }: LegalModalProps) {
  const t = useTranslations('legal');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !type) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <div
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-white rounded-card shadow-cardHover border border-line overflow-hidden flex flex-col">
        <div className="px-6 py-5 border-b border-line flex items-center justify-between bg-white">
          <h2 className="text-xl font-bold text-ink">
            {type === 'privacy' ? t('privacyTitle') : t('termsTitle')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('close')}
            className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-ink2 hover:text-ink"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto text-ink2 text-base leading-relaxed">
          <p>{type === 'privacy' ? t('privacyBody') : t('termsBody')}</p>
        </div>

        <div className="px-6 py-4 border-t border-line bg-slate-50 flex justify-end">
          <Button type="button" onClick={onClose} className="h-10 px-6">
            {t('close')}
          </Button>
        </div>
      </div>
    </div>
  );
}
