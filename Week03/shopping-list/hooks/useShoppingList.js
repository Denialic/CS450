import { useCallback, useState } from 'react';

import { makeId } from '../utils/makeId';

export default function useShoppingList() {
  const [entryText, setEntryText] = useState('');
  const [items, setItems] = useState([]);

  const addItem = useCallback(() => {
    const trimmed = entryText.trim();
    if (!trimmed) return;

    setItems((prev) => [
      ...prev,
      {
        id: makeId(),
        text: trimmed,
        done: false,
      },
    ]);
    setEntryText('');
  }, [entryText]);

  const toggleDone = useCallback((id) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
  }, []);

  const deleteItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    entryText,
    setEntryText,
    items,
    addItem,
    toggleDone,
    deleteItem,
  };
}

