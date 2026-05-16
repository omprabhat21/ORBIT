import { CATEGORY_COLORS, trendingTopics, missedToday } from '../../data/mockData';
import Badge from '../ui/Badge';

export default function TrendingPanel() {
  return (
    <div className="h-screen sticky top-0 overflow-y-auto no-scrollbar p-4 space-y-6 border-l border-orbit-border">
      <div>
        <h3 className="font-display font-semibold text-orbit-text mb-3 text-sm">🔥 Trending Now</h3>
        <div className="space-y-3">
          {trendingTopics.map(t => (
            <div key={t.rank} className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`font-display font-bold text-sm w-5 ${t.rank === 1 ? 'text-orbit-accent' : 'text-orbit-muted'}`}>
                  {t.rank}
                </span>
                <div>
                  <p className="text-orbit-text text-xs font-medium">{t.topic}</p>
                  <p className="text-orbit-muted text-xs">{t.posts} posts</p>
                </div>
              </div>
              <Badge category={t.category} />
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl p-4 border" style={{ borderImage: 'linear-gradient(135deg, #6c63ff, #ff6584) 1' ,background: '#1a1a24' }}>
        <h3 className="font-display font-semibold text-orbit-text mb-3 text-sm">📋 What You Missed Today</h3>
        <ul className="space-y-2">
          {missedToday.map((item, i) => (
            <li key={i} className="flex gap-2 text-xs text-orbit-muted leading-relaxed">
              <span className="text-orbit-accent mt-0.5">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
