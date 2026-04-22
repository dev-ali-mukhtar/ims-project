import { alpha, createTheme } from "@mui/material/styles";

const brandBlue = "#1447e6";
const ink = "#102038";
const sand = "#f4f7fb";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: brandBlue,
      dark: "#0f38b6",
      light: "#5c85ff",
    },
    secondary: {
      main: "#00838f",
    },
    background: {
      default: sand,
      paper: "#ffffff",
    },
    success: {
      main: "#0f9d58",
    },
    warning: {
      main: "#d97706",
    },
    error: {
      main: "#d93025",
    },
    text: {
      primary: ink,
      secondary: alpha(ink, 0.72),
    },
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: [
      '"Segoe UI"',
      "Inter",
      "system-ui",
      "-apple-system",
      "BlinkMacSystemFont",
      '"Helvetica Neue"',
      "sans-serif",
    ].join(","),
    h3: {
      fontSize: "2.2rem",
      fontWeight: 700,
      letterSpacing: "-0.04em",
    },
    h4: {
      fontSize: "1.6rem",
      fontWeight: 700,
      letterSpacing: "-0.03em",
    },
    h5: {
      fontSize: "1.2rem",
      fontWeight: 700,
    },
    button: {
      fontWeight: 700,
      textTransform: "none",
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          paddingInline: 18,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 14,
        },
      },
    },
  },
});

export default theme;
