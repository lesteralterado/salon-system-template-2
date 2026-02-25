'use client';

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: ReactNode;
  loading?: boolean;
  icon?: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      children,
      className,
      disabled,
      loading,
      icon,
      ...props
    },
    ref
  ) => {
    const variants = {
      primary: `
        bg-[var(--color-primary)] text-white 
        hover:bg-[var(--color-primary-light)] 
        active:bg-[var(--color-primary-dark)]
        shadow-md hover:shadow-lg
      `,
      secondary: `
        bg-[var(--color-secondary)] text-[var(--color-text)] 
        hover:bg-[var(--color-secondary-dark)]
        border border-[var(--color-secondary-dark)]
      `,
      outline: `
        border-2 border-[var(--color-primary)] text-[var(--color-primary)] 
        hover:bg-[var(--color-primary)] hover:text-white
        bg-transparent
      `,
      ghost: `
        text-[var(--color-text)] 
        hover:bg-[var(--color-secondary)]
      `,
      accent: `
        bg-[var(--color-accent)] text-white 
        hover:bg-[var(--color-accent-light)]
        shadow-md hover:shadow-lg
      `,
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-2.5 text-sm',
      lg: 'px-8 py-3 text-base',
      xl: 'px-10 py-4 text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center gap-2',
          'rounded-[var(--radius-md)] font-medium',
          'transition-all duration-[var(--transition-base)]',
          'hover:translate-y-[-1px] active:translate-y-0',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2',
          variants[variant],
          sizes[size],
          (disabled || loading) && 'opacity-50 cursor-not-allowed hover:translate-y-0 hover:shadow-md',
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!loading && icon && <span className="flex-shrink-0">{icon}</span>}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
