import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  variant?: 'default' | 'priority' | 'category';
  className?: string;
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border';

  const variantClasses = {
    default: 'bg-gray-100 text-gray-800 border-gray-300',
    priority: className || 'bg-blue-100 text-blue-800 border-blue-300',
    category: 'bg-purple-100 text-purple-800 border-purple-300',
  };

  const classes = variant === 'priority' && className
    ? `${baseClasses} ${className}`
    : `${baseClasses} ${variantClasses[variant]}`;

  return <span className={classes}>{children}</span>;
}
