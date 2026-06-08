import React, { forwardRef } from 'react';
import { cn } from '../../lib/utils';
const baseInput =
'w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all';
interface FieldWrapProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}
export function Field({
  label,
  required,
  children,
  className
}: FieldWrapProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      <label className="block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>);

}
export const Input = forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) =>
  <input ref={ref} className={cn(baseInput, className)} {...props} />
);
Input.displayName = 'Input';
export const Textarea = forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) =>
  <textarea
    ref={ref}
    className={cn(baseInput, 'resize-none', className)}
    {...props} />

);
Textarea.displayName = 'Textarea';
export const Select = forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) =>
  <select ref={ref} className={cn(baseInput, 'bg-white', className)} {...props}>
    {children}
  </select>
);
Select.displayName = 'Select';