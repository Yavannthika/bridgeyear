import { MD3LightTheme } from 'react-native-paper';

export const colors = {
  primary: '#0D3B5C',
  secondary: '#1A6A8A',
  accent: '#F5A623',
  background: '#F0F4F7',
  surface: '#FFFFFF',
  textPrimary: '#1A1A2E',
  textSecondary: '#5A6A7A',
  error: '#D32F2F',
  success: '#1E8A70',
  border: '#D7E1EA',
  muted: '#93A4B3',
  tint: '#E8F0F6',
};

export const appTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: colors.primary,
    secondary: colors.secondary,
    tertiary: colors.accent,
    background: colors.background,
    surface: colors.surface,
    surfaceVariant: '#E9EEF3',
    onSurface: colors.textPrimary,
    onSurfaceVariant: colors.textSecondary,
    error: colors.error,
    outline: colors.border,
  },
};
