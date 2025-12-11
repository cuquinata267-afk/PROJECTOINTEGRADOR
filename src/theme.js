import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1A3D64', // Azul Corporativo
      dark: '#0C2B4E',
    },
    secondary: {
      main: '#1D546C', // Acento
    },
    background: {
      default: '#F4F4F4',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0C2B4E',
      secondary: '#1A3D64',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, fontSize: '2.5rem', color: '#1A3D64' },
    h2: { fontWeight: 600, fontSize: '2rem', color: '#1A3D64' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8, textTransform: 'none', fontWeight: 600 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 12, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' },
      },
    },
  },
});

export default theme;