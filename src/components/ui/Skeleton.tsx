import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  variant?: 'card' | 'story' | 'text' | 'avatar' | 'image';
}

export function Skeleton({ className, variant = 'text' }: SkeletonProps) {
  if (variant === 'card') {
    return (
      <div className={cn('rounded-2xl overflow-hidden bg-surface border border-border-light', className)}>
        <div className="aspect-[16/9] animate-shimmer rounded-none" />
        <div className="p-4 space-y-3">
          <div className="h-3 w-20 rounded-full animate-shimmer" />
          <div className="h-5 w-full rounded animate-shimmer" />
          <div className="h-5 w-3/4 rounded animate-shimmer" />
          <div className="h-3 w-full rounded animate-shimmer" />
          <div className="h-3 w-2/3 rounded animate-shimmer" />
          <div className="flex gap-2 pt-2">
            <div className="h-8 w-20 rounded-xl animate-shimmer" />
            <div className="h-8 w-8 rounded-xl animate-shimmer" />
            <div className="h-8 w-8 rounded-xl animate-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'story') {
    return (
      <div className="flex flex-col items-center gap-2">
        <div className="w-16 h-16 rounded-full animate-shimmer" />
        <div className="h-2.5 w-12 rounded animate-shimmer" />
      </div>
    );
  }

  if (variant === 'avatar') {
    return <div className={cn('w-12 h-12 rounded-full animate-shimmer', className)} />;
  }

  if (variant === 'image') {
    return <div className={cn('aspect-[16/9] rounded-2xl animate-shimmer', className)} />;
  }

  return <div className={cn('h-4 rounded animate-shimmer', className)} />;
}

export function FeedSkeleton() {
  return (
    <div className="space-y-5">
      {[1, 2, 3].map((i) => (
        <Skeleton key={i} variant="card" />
      ))}
    </div>
  );
}

export function StoriesSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden px-4">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <Skeleton key={i} variant="story" />
      ))}
    </div>
  );
}
