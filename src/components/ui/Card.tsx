'use client';

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'bordered' | 'elevated';
  onClick?: () => void;
}

export default function Card({
  children,
  className,
  hover = false,
  padding = 'md',
  variant = 'default',
  onClick,
}: CardProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  const variantClasses = {
    default: `
      bg-white 
      border border-[var(--color-secondary-dark)]
      shadow-[var(--shadow-sm)]
    `,
    bordered: `
      bg-white 
      border-2 border-[var(--color-secondary-dark)]
      shadow-none
    `,
    elevated: `
      bg-white 
      border border-transparent
      shadow-[var(--shadow-md)]
    `,
  };

  return (
    <div
      className={cn(
        'rounded-[var(--radius-xl)]',
        'transition-all duration-[var(--transition-base)]',
        variantClasses[variant],
        paddingClasses[padding],
        hover && `
          hover:shadow-[var(--shadow-lg)] 
          hover:-translate-y-1
          cursor-pointer
        `,
        onClick && 'cursor-pointer',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
