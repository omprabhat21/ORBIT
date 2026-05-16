import { Search, Bell, RefreshCw } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useFeed } from '../../context/FeedContext';

const pageTitles = { '/': 'Home', '/trending': 'Trending', '/bookmarks': 'Bookmarks', '/settings': 'Settings' };

export default function Navbar() {
  const { pathname } = useLocation();
  const title = pageTitles[pathname] || 'Orbit';
  const { lastUpdated, refresh, isLoading } = useFeed();

  return (
    <header className="sticky top-0 z-50 h-16 flex items-center justify-between gap-4 px-4 bg-orbit-bg border-b border-orbit-border">
      <h1 className="font-display font-semibold text-orbit-text text-lg min-w-fit">{title}</h1>
      <div className="flex-1 max-w-md">
        <div className="flex items-center gap-2 bg-orbit-card border border-orbit-border rounded-lg px-3 py-2">
          <Search size={14} className="text-orbit-muted flex-shrink-0" />
          <input type="text" placeholder="Search Orbit..."
            className="bg-transparent text-sm text-orbit-text placeholder-orbit-muted outline-none w-full" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        {lastUpdated && (
          <span className="text-orbit-muted text-xs hidden md:block">
            Updated {lastUpdated.toLocaleTimeString()}
          </span>
        )}
        <button onClick={refresh} disabled={isLoading}
          className="text-orbit-muted hover:text-orbit-text transition-colors disabled:opacity-40">
          <RefreshCw size={16} className={isLoading ? 'animate-spin' : ''} />
        </button>
        <div className="flex items-center gap-1.5 bg-orbit-elevated px-2.5 py-1 rounded-full">
          <span className="live-dot" />
          <span className="text-orbit-green text-xs font-bold">LIVE</span>
        </div>
        <button className="relative text-orbit-muted hover:text-orbit-text transition-colors">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-orbit-pink rounded-full" />
        </button>
      </div>
    </header>
  );
}
