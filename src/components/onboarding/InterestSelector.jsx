import { useState } from 'react';
import { INTERESTS } from '../../data/mockData';
import { useFeed } from '../../context/FeedContext';

export default function InterestSelector({ onDone }) {
  const { setUserInterests } = useFeed();
  const [selected, setSelected] = useState([]);

  const toggle = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleSubmit = () => {
    if (!selected.length) return;
    setUserInterests(selected);
    onDone();
  };

  return (
    <div className="fixed inset-0 bg-orbit-bg z-50 flex flex-col items-center justify-center p-6">
      <h1 className="font-display text-3xl font-bold text-orbit-text mb-2">What do you follow?</h1>
      <p className="text-orbit-muted text-sm mb-8">Pick your interests to personalize your feed</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-2xl w-full">
        {INTERESTS.map(interest => {
          const isSelected = selected.includes(interest.id);
          return (
            <button key={interest.id} onClick={() => toggle(interest.id)}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border text-center transition-all duration-150
                ${isSelected
                  ? 'border-orbit-accent bg-orbit-accent/10 text-orbit-text'
                  : 'border-orbit-border bg-orbit-card text-orbit-muted hover:border-orbit-border-hover hover:text-orbit-text'}`}>
              <span className="text-2xl">{interest.emoji}</span>
              <span className="font-display font-semibold text-sm">{interest.label}</span>
              <span className="text-xs opacity-70">{interest.description}</span>
              {isSelected && <span className="text-orbit-accent text-xs font-bold">✓ Selected</span>}
            </button>
          );
        })}
      </div>
      <button onClick={handleSubmit} disabled={!selected.length}
        className="mt-8 px-8 py-3 bg-orbit-accent text-white font-display font-semibold rounded-xl
          disabled:opacity-40 disabled:cursor-not-allowed hover:bg-purple-500 transition-colors">
        Start Orbiting →
      </button>
    </div>
  );
}
