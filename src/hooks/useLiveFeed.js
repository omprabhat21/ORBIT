import { useState, useEffect } from 'react';
import { fetchNewsByCategory, fetchTopHeadlines } from '../services/newsService';
import { fetchF1Results, fetchFootballScores, fetchCricketScores } from '../services/sportsService';
import { mockFeedItems } from '../data/mockData';

export function useLiveFeed() {
  const [liveItems, setLiveItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchAll = async () => {
    setIsLoading(true);
    try {
      const [
        headlines,
        gaming,
        entertainment,
        esports,
        youtube,
        f1,
        football,
        cricket,
      ] = await Promise.allSettled([
        fetchTopHeadlines(),
        fetchNewsByCategory('gaming'),
        fetchNewsByCategory('entertainment'),
        fetchNewsByCategory('esports'),
        fetchNewsByCategory('youtube'),
        fetchF1Results(),
        fetchFootballScores(),
        fetchCricketScores(),
      ]);

      const getValue = (result) => result.status === 'fulfilled' ? result.value : [];

      const allReal = [
        ...getValue(football),
        ...getValue(cricket),
        ...getValue(f1),
        ...getValue(gaming),
        ...getValue(entertainment),
        ...getValue(esports),
        ...getValue(youtube),
        ...getValue(headlines),
      ].filter(item => item && item.title && item.title !== '[Removed]');

      if (allReal.length > 5) {
        const sorted = allReal.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        if (sorted.length > 0) sorted[0].isFeatured = true;
        setLiveItems(sorted);
      } else {
        setLiveItems(mockFeedItems);
      }

      setLastUpdated(new Date());
    } catch (err) {
      setError(err);
      setLiveItems(mockFeedItems);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return { liveItems, isLoading, error, lastUpdated, refresh: fetchAll };
}
