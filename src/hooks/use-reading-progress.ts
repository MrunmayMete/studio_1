
'use client';

import { useState, useCallback, useEffect } from 'react';

// This hook uses localStorage to persist progress across sessions for a given topic.
export function useReadingProgress(topic: string, totalParagraphs: number) {
  const getInitialState = useCallback(() => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(`reading-progress-${topic}`);
    try {
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to parse reading progress from localStorage', e);
    }
    return [];
  }, [topic]);

  const [viewedParagraphs, setViewedParagraphs] = useState<number[]>(getInitialState);

  useEffect(() => {
    localStorage.setItem(`reading-progress-${topic}`, JSON.stringify(viewedParagraphs));
  }, [viewedParagraphs, topic]);
  
  const markAsViewed = useCallback((index: number) => {
    setViewedParagraphs((prev) => {
      if (prev.includes(index)) {
        return prev;
      }
      const newViewed = [...prev, index];
      return newViewed;
    });
  }, []);

  const hasViewedAll = useCallback(() => {
    if (totalParagraphs === 0) return false;
    // Check if the set of viewed paragraphs contains all indices from 0 to total-1
    const allParagraphIndices = Array.from({ length: totalParagraphs }, (_, i) => i);
    return allParagraphIndices.every(index => viewedParagraphs.includes(index));
  }, [totalParagraphs, viewedParagraphs]);

  const resetProgress = useCallback(() => {
    setViewedParagraphs([]);
    localStorage.removeItem(`reading-progress-${topic}`);
  }, [topic]);

  return { viewedParagraphs, markAsViewed, hasViewedAll, resetProgress };
}
