import { Box } from "@mui/material";
import { Layer, Stage } from "react-konva";

import Card from "./Card";
import EditableImage from "./EditableImage";

export default function CardCanvas() {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#1c1c1c",
      }}
    >
      <Stage
        width={900}
        height={620}
      >
        <Layer>

          <Card />

          <EditableImage />

        </Layer>
      </Stage>
    </Box>
  );
}