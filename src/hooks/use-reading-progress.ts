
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

  const [answeredQuestions, setAnsweredQuestions] = useState<string[]>(getInitialState);

  useEffect(() => {
    localStorage.setItem(`reading-progress-${topic}`, JSON.stringify(answeredQuestions));
  }, [answeredQuestions, topic]);
  
  const markAsAnswered = useCallback((paragraphIndex: number, questionIndex: number) => {
    const questionId = `${paragraphIndex}-${questionIndex}`;
    setAnsweredQuestions((prev) => {
      if (prev.includes(questionId)) {
        return prev;
      }
      const newAnswered = [...prev, questionId];
      return newAnswered;
    });
  }, []);

  const hasAnsweredAll = useCallback((numParagraphs: number) => {
    if (numParagraphs === 0) return false;
    const totalQuestions = numParagraphs * 2;
    return answeredQuestions.length >= totalQuestions;
  }, [answeredQuestions]);

  const resetProgress = useCallback(() => {
    setAnsweredQuestions([]);
    localStorage.removeItem(`reading-progress-${topic}`);
  }, [topic]);

  return { answeredQuestions, markAsAnswered, hasAnsweredAll, resetProgress };
}
