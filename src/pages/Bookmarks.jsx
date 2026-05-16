import Layout from '../components/layout/Layout';
import FeedCard from '../components/feed/FeedCard';
import EmptyState from '../components/ui/EmptyState';
import { useBookmarks } from '../context/BookmarkContext';
import { mockFeedItems } from '../data/mockData';

export default function Bookmarks() {
  const { bookmarks } = useBookmarks();
  const saved = mockFeedItems.filter(item => bookmarks.includes(item.id));

  return (
    <Layout showPanel={false}>
      <div className="p-4">
        <h2 className="font-display font-semibold text-orbit-text mb-4">Saved Items ({saved.length})</h2>
        {saved.length === 0
          ? <EmptyState message="No bookmarks yet. Star something interesting." />
          : <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {saved.map(item => <FeedCard key={item.id} item={item} variant="standard" />)}
            </div>
        }
      </div>
    </Layout>
  );
}
