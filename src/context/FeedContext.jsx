import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { mockFeedItems } from '../data/mockData';

const FeedContext = createContext();

export function FeedProvider({ children }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [userInterests, setUserInterests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('orbit_interests')) || [];
    } catch { return []; }
  });
  const [isLoading, setIsLoading] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return mockFeedItems;
    return mockFeedItems.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const saveInterests = (interests) => {
    setUserInterests(interests);
    localStorage.setItem('orbit_interests', JSON.stringify(interests));
  };

  return (
    <FeedContext.Provider value={{
      activeCategory, setActiveCategory,
      feedItems: mockFeedItems,
      filteredItems,
      isLoading,
      userInterests,
      setUserInterests: saveInterests,
    }}>
      {children}
    </FeedContext.Provider>
  );
}

export const useFeed = () => useContext(FeedContext);
