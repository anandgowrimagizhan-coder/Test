import { useState, useEffect } from 'react';
import { getMockHistory } from '../utils/mockApi';

const STORAGE_KEY = 'pdf-converter-history';

export const useConversionHistory = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to parse history:', error);
        setHistory(getMockHistory());
      }
    } else {
      setHistory(getMockHistory());
    }
  }, []);

  const addToHistory = (conversion) => {
    const newHistory = [conversion, ...history].slice(0, 20);
    setHistory(newHistory);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const removeFromHistory = (id) => {
    const newHistory = history.filter(item => item.id !== id);
    setHistory(newHistory);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
  };

  return {
    history,
    addToHistory,
    clearHistory,
    removeFromHistory
  };
};
