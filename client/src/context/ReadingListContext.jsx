import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const ReadingListContext = createContext(null)
const STORAGE_KEY = 'readingList'

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      if (state.some((book) => book.id === action.payload.id)) return state
      return [...state, action.payload]
    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.payload)
    case 'CLEAR_LIST':
      return []
    default:
      return state
  }
}

function getInitialReadingList() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(readingListReducer, undefined, getInitialReadingList)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList))
  }, [readingList])

  const value = useMemo(() => ({
    readingList,
    addBook: (book) => dispatch({ type: 'ADD_BOOK', payload: book }),
    removeBook: (bookId) => dispatch({ type: 'REMOVE_BOOK', payload: bookId }),
    clearList: () => dispatch({ type: 'CLEAR_LIST' }),
  }), [readingList])

  return <ReadingListContext.Provider value={value}>{children}</ReadingListContext.Provider>
}

export function useReadingList() {
  const context = useContext(ReadingListContext)
  if (!context) throw new Error('useReadingList must be used within ReadingListProvider')
  return context
}
