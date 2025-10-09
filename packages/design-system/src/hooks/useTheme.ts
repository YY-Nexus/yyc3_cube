import { useContext, createContext } from 'react';
import { colors, spacing, borderRadius } from '../tokens/designTokens';

export interface Theme {
  colors: typeof colors;
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
}

export const theme: Theme = {
  colors,
  spacing,
  borderRadius,
};

const ThemeContext = createContext<Theme>(theme);

export const ThemeProvider = ThemeContext.Provider;

export const useTheme = () => {
  return useContext(ThemeContext);
};