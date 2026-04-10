import { cn } from '@/lib/utils/cn';
import { HTMLAttributes } from 'react';

export function GlassCard({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('glass-panel rounded-[28px]', className)} {...props} />;
}
