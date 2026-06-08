import React from 'react';
import { cn } from '../../lib/utils';
import { motion } from 'framer-motion';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}
export function Button({
  className,
  variant = 'primary',
  size = 'md',
  children,
  icon,
  iconPosition = 'left',
  ...props
}: ButtonProps) {
  const baseStyles =
  'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background rounded-md';
  const variants = {
    primary:
    'bg-primary text-white hover:bg-primary-800 focus-visible:ring-primary',
    secondary:
    'bg-secondary text-white hover:bg-secondary-700 focus-visible:ring-secondary',
    accent:
    'bg-accent text-white hover:bg-accent-700 focus-visible:ring-accent',
    ghost:
    'hover:bg-slate-100 hover:text-slate-900 text-slate-700 focus-visible:ring-slate-500',
    outline:
    'border border-slate-200 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-slate-500'
  };
  const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-11 px-6 text-base',
    lg: 'h-14 px-8 text-lg'
  };
  return (
    <motion.button
      whileTap={{
        scale: 0.98
      }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}>
      
      {icon && iconPosition === 'left' && <span className="mr-2">{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className="ml-2">{icon}</span>}
    </motion.button>);

}