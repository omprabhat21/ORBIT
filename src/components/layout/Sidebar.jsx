import { NavLink } from 'react-router-dom';
import { Home, TrendingUp, Bookmark, Settings, Circle } from 'lucide-react';
import { useFeed } from '../../context/FeedContext';
import { CATEGORY_COLORS } from '../../data/mockData';

const navLinks = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/trending', icon: TrendingUp, label: 'Trending' },
  { to: '/bookmarks', icon: Bookmark, label: 'Bookmarks' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  const { userInterests } = useFeed();

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen sticky top-0 border-r border-orbit-border bg-orbit-card p-4 gap-6">
      <div className="flex items-center gap-2 px-2 pt-2">
        <div className="w-3 h-3 rounded-full bg-orbit-accent" />
        <span className="font-display font-bold text-xl text-orbit-text">Orbit</span>
      </div>

      <nav className="flex flex-col gap-1">
        <p className="text-orbit-muted text-xs font-semibold px-2 mb-1 tracking-wider">MENU</p>
        {navLinks.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
              ${isActive
                ? 'bg-orbit-elevated text-orbit-text border-l-2 border-orbit-accent'
                : 'text-orbit-muted hover:text-orbit-text hover:bg-orbit-elevated'}`}>
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      {userInterests.length > 0 && (
        <div className="flex flex-col gap-1">
          <p className="text-orbit-muted text-xs font-semibold px-2 mb-1 tracking-wider">MY INTERESTS</p>
          {userInterests.map(interest => {
            const colors = CATEGORY_COLORS[interest] || {};
            return (
              <div key={interest} className="flex items-center gap-2 px-3 py-1.5">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: colors.text }} />
                <span className="text-orbit-muted text-sm capitalize">{interest}</span>
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-auto flex items-center gap-3 px-2 py-2 rounded-lg bg-orbit-elevated">
        <div className="w-8 h-8 rounded-full bg-orbit-accent flex items-center justify-center text-white text-xs font-bold">O</div>
        <div>
          <p className="text-orbit-text text-xs font-semibold">Guest User</p>
          <p className="text-orbit-muted text-xs">Free Plan</p>
        </div>
      </div>
    </aside>
  );
}
