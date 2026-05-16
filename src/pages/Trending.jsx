import Layout from '../components/layout/Layout';
import FeedCard from '../components/feed/FeedCard';
import { mockFeedItems, CATEGORY_COLORS } from '../data/mockData';

const categories = ['football', 'cricket', 'f1', 'gaming', 'youtube', 'entertainment', 'politics', 'esports'];

export default function Trending() {
  return (
    <Layout showPanel={false}>
      <div className="p-4 space-y-8">
        {categories.map(cat => {
          const items = mockFeedItems.filter(i => i.category === cat).slice(0, 2);
          if (!items.length) return null;
          const colors = CATEGORY_COLORS[cat] || {};
          return (
            <div key={cat}>
              <h2 className="font-display font-semibold text-sm mb-3 capitalize px-1"
                style={{ color: colors.text }}>
                {cat === 'f1' ? 'Formula 1' : cat}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {items.map(item => <FeedCard key={item.id} item={item} variant="standard" />)}
              </div>
            </div>
          );
        })}
      </div>
    </Layout>
  );
}
