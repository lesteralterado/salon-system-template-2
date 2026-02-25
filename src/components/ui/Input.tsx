'use client';

import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-[var(--color-text)] mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-light)]">
              {icon}
            </div>
          )}
          <input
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
              icon ? 'pl-12' : '',
              error && 'border-[var(--color-error)] hover:border-[var(--color-error)] focus:border-[var(--color-error)] focus:ring-[var(--color-error)]/10',
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="mt-1.5 text-sm text-[var(--color-error)]">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
