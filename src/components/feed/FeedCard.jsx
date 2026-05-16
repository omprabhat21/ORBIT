import { Bookmark, Heart, MessageCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Badge from '../ui/Badge';
import { useBookmarks } from '../../context/BookmarkContext';
import { CATEGORY_COLORS } from '../../data/mockData';

function formatCount(n) {
  return n >= 1000 ? (n / 1000).toFixed(1) + 'K' : n;
}

export default function FeedCard({ item, variant = 'standard' }) {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(item.id);
  const colors = CATEGORY_COLORS[item.category] || {};
  const timeAgo = formatDistanceToNow(new Date(item.timestamp), { addSuffix: true });

  const handleClick = () => window.open(item.url, '_blank');

  if (variant === 'featured') {
    return (
      <div onClick={handleClick}
        className="col-span-full flex gap-4 bg-orbit-card border border-orbit-border rounded-xl overflow-hidden cursor-pointer
          hover:border-orbit-border-hover hover:bg-orbit-elevated hover:-translate-y-0.5 hover:shadow-xl transition-all duration-150">
        <div className="relative w-72 flex-shrink-0">
          <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
          {item.isLive && (
            <span className="absolute top-2 left-2 flex items-center gap-1.5 bg-black/70 text-orbit-green text-xs font-bold px-2 py-1 rounded-md">
              <span className="live-dot" /> LIVE
            </span>
          )}
        </div>
        <div className="flex flex-col justify-between p-5 flex-1">
          <div className="space-y-3">
            <Badge category={item.category} />
            <h2 className="font-display text-xl font-semibold text-orbit-text leading-snug">{item.title}</h2>
            <p className="text-orbit-muted text-sm leading-relaxed">{item.description}</p>
          </div>
          <div className="flex items-center justify-between mt-4">
            <span className="text-orbit-muted text-xs">{item.source} · {timeAgo}</span>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-orbit-muted text-xs"><Heart size={13} />{formatCount(item.stats.likes)}</span>
              <span className="flex items-center gap-1 text-orbit-muted text-xs"><MessageCircle size={13} />{formatCount(item.stats.comments)}</span>
              <button onClick={e => { e.stopPropagation(); toggleBookmark(item.id); }}
                className={`transition-colors ${bookmarked ? 'text-orbit-accent' : 'text-orbit-muted hover:text-orbit-text'}`}>
                <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div onClick={handleClick}
        className="flex items-center justify-between gap-3 p-3 bg-orbit-card border border-orbit-border rounded-xl cursor-pointer
          hover:border-orbit-border-hover hover:bg-orbit-elevated transition-all duration-150">
        <div className="flex-1 min-w-0">
          <p className="text-orbit-text text-sm font-medium truncate">{item.title}</p>
          <p className="text-orbit-muted text-xs mt-0.5">{item.source} · {timeAgo}</p>
        </div>
        <Badge category={item.category} />
      </div>
    );
  }

  return (
    <div onClick={handleClick}
      className="bg-orbit-card border border-orbit-border rounded-xl overflow-hidden cursor-pointer
        hover:border-orbit-border-hover hover:bg-orbit-elevated hover:-translate-y-0.5 hover:shadow-lg transition-all duration-150">
      <div className="relative">
        <img src={item.thumbnail} alt={item.title} className="w-full aspect-video object-cover" />
        {item.isLive && (
          <span className="absolute top-2 left-2 flex items-center gap-1.5 bg-black/70 text-orbit-green text-xs font-bold px-2 py-1 rounded-md">
            <span className="live-dot" /> LIVE
          </span>
        )}
        <span className="absolute top-2 right-2"><Badge category={item.category} /></span>
      </div>
      <div className="p-4 space-y-2">
        <p className="text-orbit-muted text-xs">{item.source} · {timeAgo}</p>
        <h3 className="font-display font-semibold text-orbit-text text-sm leading-snug line-clamp-2">{item.title}</h3>
        <p className="text-orbit-muted text-xs leading-relaxed line-clamp-2">{item.description}</p>
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-orbit-muted text-xs"><Heart size={12} />{formatCount(item.stats.likes)}</span>
            <span className="flex items-center gap-1 text-orbit-muted text-xs"><MessageCircle size={12} />{formatCount(item.stats.comments)}</span>
          </div>
          <button onClick={e => { e.stopPropagation(); toggleBookmark(item.id); }}
            className={`transition-colors ${bookmarked ? 'text-orbit-accent' : 'text-orbit-muted hover:text-orbit-text'}`}>
            <Bookmark size={14} fill={bookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </div>
  );
}
