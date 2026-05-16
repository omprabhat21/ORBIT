import { CATEGORIES } from '../../data/mockData';
import { useFeed } from '../../context/FeedContext';

export default function CategoryTabs() {
  const { activeCategory, setActiveCategory } = useFeed();
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 py-3 border-b border-orbit-border">
      {CATEGORIES.map(cat => (
        <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
          className={`whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150
            ${activeCategory === cat.id
              ? 'bg-orbit-accent text-white'
              : 'text-orbit-muted hover:text-orbit-text hover:bg-orbit-elevated'}`}>
          {cat.label}
        </button>
      ))}
    </div>
  );
}
