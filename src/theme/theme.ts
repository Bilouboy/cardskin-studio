import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#4FC3F7",
    },

    secondary: {
      main: "#90CAF9",
    },

    background: {
      default: "#1E1E1E",
      paper: "#252526",
    },

    divider: "#3A3A3A",

    text: {
      primary: "#FFFFFF",
      secondary: "#B0B0B0",
    },
  },

  typography: {
    fontFamily: [
      "Segoe UI",
      "Roboto",
      "Helvetica",
      "Arial",
      "sans-serif",
    ].join(","),
  },

  shape: {
    borderRadius: 8,
  },

  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#2D2D30",
          boxShadow: "none",
          borderBottom: "1px solid #3A3A3A",
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#252526",
          borderRight: "1px solid #3A3A3A",
        },
      },
    },

    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },

    MuiButton: {
      defaultProps: {
        variant: "contained",
      },
    },
  },
});

export default theme;