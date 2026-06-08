import { Metadata } from 'next';
import { videoArticles } from '@/lib/mock-data';
import VideoCard from '@/components/videos/VideoCard';

export const metadata: Metadata = {
  title: 'Videos',
  description: 'Noticias en formato de video del Táchira. Resúmenes, reportajes y cobertura en video.',
};

export default function VideosPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="mb-6 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">🎬</span>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl">Videos</h1>
        </div>
        <p className="text-sm text-muted">Noticias en formato de video del Táchira</p>
        <div className="mt-3 h-1 w-16 rounded-full bg-brand-red" />
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {videoArticles.map((video, index) => (
          <VideoCard key={video.id} article={video} index={index} />
        ))}
      </div>
    </main>
  );
}
