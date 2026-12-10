'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { LOAN_CONSTANTS } from '@/lib/loan';

interface LoanContextValue {
  amount: number;
  months: number;
  purpose: string;
  setAmount: (value: number) => void;
  setMonths: (value: number) => void;
  setPurpose: (value: string) => void;
  applySelection: (nextAmount?: number, nextMonths?: number, nextPurpose?: string) => void;
}

const LoanContext = createContext<LoanContextValue | null>(null);

export function LoanProvider({ children }: { children: ReactNode }) {
  const [amount, setAmount] = useState(15000);
  const [months, setMonths] = useState(48);
  const [purpose, setPurpose] = useState('');

  const applySelection = (
    nextAmount?: number,
    nextMonths?: number,
    nextPurpose?: string
  ) => {
    if (typeof nextAmount === 'number') {
      const clamped = Math.min(
        LOAN_CONSTANTS.MAX_AMOUNT,
        Math.max(LOAN_CONSTANTS.MIN_AMOUNT, nextAmount)
      );
      setAmount(clamped);
    }
    if (typeof nextMonths === 'number') {
      const clamped = Math.min(
        LOAN_CONSTANTS.MAX_MONTHS,
        Math.max(LOAN_CONSTANTS.MIN_MONTHS, nextMonths)
      );
      setMonths(clamped);
    }
    if (typeof nextPurpose === 'string') {
      setPurpose(nextPurpose);
    }
    document
      .getElementById('application-form')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <LoanContext.Provider
      value={{
        amount,
        months,
        purpose,
        setAmount,
        setMonths,
        setPurpose,
        applySelection,
      }}
    >
      {children}
    </LoanContext.Provider>
  );
}

export function useLoanSelection() {
  const ctx = useContext(LoanContext);
  if (!ctx) {
    throw new Error('useLoanSelection must be used within LoanProvider');
  }
  return ctx;
}
