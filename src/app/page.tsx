import StoriesBar from '@/components/feed/StoriesBar';
import InfiniteScrollFeed from '@/components/feed/InfiniteScrollFeed';
import Sidebar from '@/components/layout/Sidebar';
import RightRail from '@/components/layout/RightRail';

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto w-full">
      <div className="flex">
        {/* Left Sidebar — desktop only */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 min-w-0 lg:border-x border-border-light">
          {/* Stories */}
          <StoriesBar />

          {/* Divider */}
          <div className="h-px bg-border-light mx-4 lg:mx-0" />

          {/* Feed */}
          <div className="px-4 lg:px-5 py-5">
            <InfiniteScrollFeed />
          </div>
        </div>

        {/* Right Rail — desktop only */}
        <RightRail />
      </div>
    </main>
  );
}
