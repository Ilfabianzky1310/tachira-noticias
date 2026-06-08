'use client';

import Link from 'next/link';
import { stories } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function StoriesBar() {
  return (
    <section className="py-4" aria-label="Historias de noticias">
      <div className="flex gap-4 overflow-x-auto scrollbar-hide px-4 lg:px-0">
        {stories.map((story, index) => (
          <Link
            key={story.id}
            href={`/article/${story.articleSlug}`}
            className="flex flex-col items-center gap-1.5 shrink-0 group animate-fade-in"
            style={{ animationDelay: `${index * 80}ms` }}
          >
            {/* Story circle */}
            <div
              className={cn(
                'relative w-[68px] h-[68px] rounded-full p-[3px] transition-transform duration-200 group-hover:scale-105',
                story.isBreaking
                  ? 'bg-gradient-to-tr from-brand-red to-brand-red-light animate-story-glow'
                  : story.isNew
                  ? 'bg-gradient-to-tr from-brand-yellow to-brand-yellow-light'
                  : 'bg-brand-gray'
              )}
            >
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-surface">
                <img
                  src={story.imageUrl}
                  alt={story.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Breaking indicator */}
              {story.isBreaking && (
                <div className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-brand-red rounded-full flex items-center justify-center border-2 border-surface">
                  <span className="text-white text-[8px] font-bold">!</span>
                </div>
              )}
            </div>

            {/* Label */}
            <span
              className={cn(
                'text-[11px] font-medium text-center max-w-[68px] truncate',
                story.isBreaking ? 'text-brand-red font-semibold' : 'text-muted'
              )}
            >
              {story.title}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
