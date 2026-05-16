import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FeedProvider } from './context/FeedContext';
import { BookmarkProvider } from './context/BookmarkContext';
import Home from './pages/Home';
import Bookmarks from './pages/Bookmarks';
import Trending from './pages/Trending';
import Settings from './pages/Settings';
import InterestSelector from './components/onboarding/InterestSelector';
import { useState, useEffect } from 'react';

function AppContent() {
  const [showOnboarding, setShowOnboarding] = useState(false);

  useEffect(() => {
    const interests = localStorage.getItem('orbit_interests');
    if (!interests) setShowOnboarding(true);
  }, []);

  if (showOnboarding) {
    return <InterestSelector onDone={() => setShowOnboarding(false)} />;
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bookmarks" element={<Bookmarks />} />
      <Route path="/trending" element={<Trending />} />
      <Route path="/settings" element={<Settings />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <FeedProvider>
        <BookmarkProvider>
          <AppContent />
        </BookmarkProvider>
      </FeedProvider>
    </BrowserRouter>
  );
}
