import {
  AppBar,
  Box,
  Paper,
  Toolbar,
  Typography,
} from "@mui/material";

import CardCanvas from "../Canvas/CardCanvas";
import LibraryPanel from "../Sidebar/LibraryPanel";

export default function AppShell() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        bgcolor: "background.default",
      }}
    >
      <AppBar position="static">
        <Toolbar variant="dense">
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            CardSkin Studio
          </Typography>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: "flex", flex: 1 }}>
        <LibraryPanel />

        <Box
          sx={{
            flex: 1,
            overflow: "hidden",
          }}
        >
          <CardCanvas />
        </Box>
      </Box>

      <Paper
        square
        sx={{
          height: 32,
          px: 2,
          display: "flex",
          alignItems: "center",
          borderTop: 1,
          borderColor: "divider",
        }}
      >
        <Typography variant="caption">
          Prêt • Zoom 100 %
        </Typography>
      </Paper>
    </Box>
  );
}