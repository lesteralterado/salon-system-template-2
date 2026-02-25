'use client';

import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          className={cn(
            'w-full px-4 py-3 rounded-[var(--radius-lg)]',
            'border border-[var(--color-secondary-dark)]',
            'bg-white text-[var(--color-text)]',
            'placeholder:text-[var(--color-text-light)]',
            'focus:outline-none focus:border-[var(--color-primary)]',
            'focus:ring-4 focus:ring-[var(--color-primary)]/5',
            'transition-all duration-[var(--transition-fast)]',
            'hover:border-[var(--color-text-light)]',
            'resize-none',
            error && 'border-[var(--color-error)] hover:border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]/10',
            className
          )}
          rows={5}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-sm text-[var(--color-error)]">{error}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;
