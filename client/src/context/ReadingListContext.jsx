import { createContext, useReducer, useEffect } from 'react';

export const ReadingListContext = createContext();

const initialState = JSON.parse(localStorage.getItem('readingList')) || [];

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      // Prevent duplicates
      if (state.find((book) => book.id === action.payload.id)) return state;
      return [...state, action.payload];
    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.payload);
    case 'CLEAR_LIST':
      return [];
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(readingListReducer, initialState);

  // Save to localStorage whenever the list changes
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList));
  }, [readingList]);

  return (
    <ReadingListContext.Provider value={{ readingList, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  );
}
