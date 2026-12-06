"use client";

import {
  createContext,
  type ReactNode,
  type TransitionStartFunction,
  useContext,
  useTransition,
} from "react";

interface SearchContextValue {
  /** True from the moment a filter changes until the new results arrive. */
  searching: boolean;
  startSearch: TransitionStartFunction;
}

const SearchContext = createContext<SearchContextValue | null>(null);

/** Lets the sidebar tell the results grid that a new search is on its way. */
export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [searching, startSearch] = useTransition();
  return (
    <SearchContext.Provider value={{ searching, startSearch }}>
      {children}
    </SearchContext.Provider>
  );
};

export function useSearch() {
  const value = useContext(SearchContext);
  if (!value) throw new Error("useSearch must be used inside SearchProvider");
  return value;
}
