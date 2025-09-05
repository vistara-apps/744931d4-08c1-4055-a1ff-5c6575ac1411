'use client';

import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'elevated';
  className?: string;
  onClick?: () => void;
}

export function Card({ children, variant = 'default', className = '', onClick }: CardProps) {
  const baseClasses = 'glass-card transition-all duration-200';
  const variantClasses = {
    default: 'p-4',
    elevated: 'p-6 hover:bg-opacity-15 hover:shadow-xl',
  };
  
  const clickableClasses = onClick ? 'cursor-pointer hover:bg-opacity-15' : '';

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${clickableClasses} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
