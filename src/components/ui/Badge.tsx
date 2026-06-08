import { cn } from '@/lib/utils';

type BadgeVariant = 'category' | 'breaking' | 'ai' | 'sponsored' | 'video' | 'default';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ variant = 'default', children, className }: BadgeProps) {
  const variants: Record<BadgeVariant, string> = {
    category: 'bg-brand-yellow/15 text-brand-black border border-brand-yellow/30',
    breaking: 'bg-brand-red text-white animate-pulse',
    ai: 'bg-brand-black text-brand-yellow',
    sponsored: 'bg-brand-gray text-muted border border-border',
    video: 'bg-brand-red/90 text-white',
    default: 'bg-brand-gray text-brand-black',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wide whitespace-nowrap',
        variants[variant],
        className
      )}
    >
      {variant === 'ai' && (
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path d="M10 2a1 1 0 011 1v1.323l3.954 1.582 1.599-.547a1 1 0 01.894 1.79l-1.233.422 1.74 3.012a1 1 0 01-1.732 1l-1.74-3.013-.803.274A5.002 5.002 0 0110 14a5.002 5.002 0 01-3.68-5.157l-.802-.274-1.74 3.013a1 1 0 01-1.733-1l1.74-3.012-1.232-.422a1 1 0 01.894-1.79l1.599.547L9 4.323V3a1 1 0 011-1z" />
        </svg>
      )}
      {variant === 'breaking' && (
        <span className="w-1.5 h-1.5 bg-white rounded-full" />
      )}
      {children}
    </span>
  );
}
