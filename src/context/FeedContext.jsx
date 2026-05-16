import { createContext, useContext, useState, useMemo } from 'react';
import { mockFeedItems } from '../data/mockData';
import { useLiveFeed } from '../hooks/useLiveFeed';

const FeedContext = createContext();

export function FeedProvider({ children }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [userInterests, setUserInterests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('orbit_interests')) || [];
    } catch { return []; }
  });

  const { liveItems, isLoading, lastUpdated, refresh } = useLiveFeed();

  const feedItems = liveItems.length > 0 ? liveItems : mockFeedItems;

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return feedItems;
    return feedItems.filter(item => item.category === activeCategory);
  }, [activeCategory, feedItems]);

  const saveInterests = (interests) => {
    setUserInterests(interests);
    localStorage.setItem('orbit_interests', JSON.stringify(interests));
  };

  return (
    <FeedContext.Provider value={{
      activeCategory, setActiveCategory,
      feedItems,
      filteredItems,
      isLoading,
      lastUpdated,
      refresh,
      userInterests,
      setUserInterests: saveInterests,
    }}>
      {children}
    </FeedContext.Provider>
  );
}

export const useFeed = () => useContext(FeedContext);
