import FeedCard from './FeedCard';
import Skeleton from '../ui/Skeleton';
import EmptyState from '../ui/EmptyState';
import { useFeed } from '../../context/FeedContext';

export default function Feed() {
  const { filteredItems, isLoading } = useFeed();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4">
        {Array(6).fill(0).map((_, i) => <Skeleton key={i} />)}
      </div>
    );
  }

  if (!filteredItems.length) {
    return <EmptyState message="Nothing here yet — add more interests" />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4">
      {filteredItems.map((item, index) => (
        <FeedCard
          key={item.id}
          item={item}
          variant={index === 0 ? 'featured' : 'standard'}
        />
      ))}
    </div>
  );
}
