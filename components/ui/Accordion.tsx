'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={cn('divide-y divide-line border-y border-line bg-surface', className)}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              className="w-full py-5 px-2 sm:px-4 flex items-center justify-between gap-4 text-left focus:outline-none group"
            >
              <span className="text-base sm:text-lg font-semibold text-ink group-hover:text-brand transition-colors">
                {item.title}
              </span>
              <ChevronDown
                className={cn(
                  'w-5 h-5 text-ink2 shrink-0 transition-transform duration-200',
                  isOpen && 'rotate-180 text-brand'
                )}
              />
            </button>
            <div
              className={cn(
                'grid transition-all duration-200 ease-in-out',
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              )}
            >
              <div className="overflow-hidden">
                <div className="px-2 sm:px-4 pb-5 pt-0 text-sm sm:text-base text-ink2 leading-relaxed">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
