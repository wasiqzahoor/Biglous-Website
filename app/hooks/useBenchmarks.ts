// hooks/useBenchmarks.ts
import { useState } from 'react';

export function useBenchmarks() {
  const [activeTier, setActiveTier] = useState<'high' | 'low'>('high');

  // The Model Data (Can be fetched from DB later)
  const benchmarksData = {
    high:[
      { game: "Valorant", before: 420, after: 590, metric: "FPS" },
      { game: "Counter-Strike 2", before: 310, after: 440, metric: "FPS" },
      { game: "Warzone 2.0", before: 145, after: 195, metric: "FPS" },
      { game: "Input Latency", before: 4.5, after: 1.2, metric: "ms (Lower is better)", reverse: true },
    ],
    low:[
      { game: "Valorant", before: 90, after: 165, metric: "FPS" },
      { game: "Counter-Strike 2", before: 75, after: 140, metric: "FPS" },
      { game: "Fortnite", before: 60, after: 120, metric: "FPS" },
      { game: "Input Latency", before: 12.0, after: 4.8, metric: "ms (Lower is better)", reverse: true },
    ]
  };

  return { 
    activeTier, 
    setActiveTier, 
    currentData: benchmarksData[activeTier] 
  };
}