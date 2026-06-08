'use client';

import { useState, useEffect } from 'react';
import { categories } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface InterestSelectorProps {
  onInterestsChange?: (interests: string[]) => void;
}

export default function InterestSelector({ onInterestsChange }: InterestSelectorProps) {
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('user_interests') || '[]');
    if (saved.length > 0) {
      setSelected(saved);
    } else {
      // Default interests
      const defaults = ['cat-1', 'cat-3', 'cat-4', 'cat-6'];
      setSelected(defaults);
      localStorage.setItem('user_interests', JSON.stringify(defaults));
    }
  }, []);

  const toggleInterest = (categoryId: string) => {
    const newSelected = selected.includes(categoryId)
      ? selected.filter((id) => id !== categoryId)
      : [...selected, categoryId];
    setSelected(newSelected);
    localStorage.setItem('user_interests', JSON.stringify(newSelected));
    onInterestsChange?.(newSelected);
  };

  return (
    <div>
      <h3 className="text-sm font-semibold text-brand-black mb-3">Tus intereses</h3>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isSelected = selected.includes(cat.id);
          return (
            <button
              key={cat.id}
              onClick={() => toggleInterest(cat.id)}
              className={cn(
                'flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 border',
                isSelected
                  ? 'bg-brand-yellow/15 border-brand-yellow text-brand-black'
                  : 'bg-surface border-border-light text-muted hover:bg-surface-hover'
              )}
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
              {isSelected && <Check className="w-3.5 h-3.5 text-brand-yellow" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
