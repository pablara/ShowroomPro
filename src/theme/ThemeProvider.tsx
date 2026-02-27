import React, { createContext, PropsWithChildren, useContext } from 'react';
import { showroomTheme, ShowroomTheme } from './theme';

const ThemeContext = createContext<ShowroomTheme>(showroomTheme);

export function ShowroomThemeProvider({ children }: PropsWithChildren) {
  return <ThemeContext.Provider value={showroomTheme}>{children}</ThemeContext.Provider>;
}

export function useShowroomTheme() {
  return useContext(ThemeContext);
}
