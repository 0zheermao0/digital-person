import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils/cn';

export function GlassButton({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
 className={cn(
        'glass-button rounded-2xl px-4 py-2 text-sm font-medium text-white transition hover:scale-[1.02] hover:border-white/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  );
}
