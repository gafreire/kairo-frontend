export const theme = {
  colors: {
    primary: '#7C3AED',
    background: '#0F0F0F',
    surface: '#1A1A1A',
    text: '#F5F5F5',
    textMuted: '#A1A1A1',
    border: '#2E2E2E',
    success: '#22C55E',
    danger: '#EF4444',
    warning: '#F59E0B',
  },
  fontSizes: {
    sm: '0.875rem',
    md: '1rem',
    lg: '1.25rem',
    xl: '1.5rem',
    xxl: '2rem',
  },
  radii: {
    sm: '4px',
    md: '8px',
    lg: '16px',
    full: '9999px',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '48px',
  },
}

export type Theme = typeof theme