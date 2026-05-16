import Layout from '../components/layout/Layout';
import { useFeed } from '../context/FeedContext';
import { useState } from 'react';
import InterestSelector from '../components/onboarding/InterestSelector';

export default function Settings() {
  const { userInterests } = useFeed();
  const [showInterests, setShowInterests] = useState(false);

  return (
    <Layout showPanel={false}>
      {showInterests && <InterestSelector onDone={() => setShowInterests(false)} />}
      <div className="p-6 max-w-lg space-y-8">
        <div className="space-y-2">
          <h2 className="font-display font-semibold text-orbit-text">My Interests</h2>
          <p className="text-orbit-muted text-sm">Currently following: {userInterests.join(', ') || 'None'}</p>
          <button onClick={() => setShowInterests(true)}
            className="px-4 py-2 bg-orbit-accent text-white text-sm rounded-lg hover:bg-purple-500 transition-colors">
            Edit Interests
          </button>
        </div>

        <div className="space-y-2">
          <h2 className="font-display font-semibold text-orbit-text">About</h2>
          <p className="text-orbit-muted text-sm">Orbit v0.1.0 — Personal Interest Hub</p>
          <p className="text-orbit-muted text-sm">Built by Om Prabhat</p>
          <a href="https://github.com" target="_blank" rel="noreferrer"
            className="text-orbit-accent text-sm hover:underline">View on GitHub →</a>
        </div>
      </div>
    </Layout>
  );
}
