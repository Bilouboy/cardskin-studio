import { AppBar, Box, Paper, Toolbar, Typography } from "@mui/material";
import CardCanvas from "../Canvas/CardCanvas";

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
      {/* Barre supérieure */}
      <AppBar position="static">
        <Toolbar variant="dense">
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            CardSkin Studio
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Zone centrale */}
      <Box sx={{ display: "flex", flex: 1 }}>
        {/* Barre latérale */}
        <Paper
          square
          sx={{
            width: 260,
            borderRight: 1,
            borderColor: "divider",
            p: 2,
          }}
        >
          <Typography variant="subtitle1" gutterBottom>
            Bibliothèque
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Les modèles et les images apparaîtront ici.
          </Typography>
        </Paper>

        {/* Zone d'édition */}
        <Box
          sx={{
            flex: 1,
            overflow: "hidden",
          }}
        >
          <CardCanvas />
        </Box>
      </Box>

      {/* Barre d'état */}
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