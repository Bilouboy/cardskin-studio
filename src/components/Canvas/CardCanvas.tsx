import { Box } from "@mui/material";
import { Layer, Rect, Stage } from "react-konva";

const SCALE = 5;

// Dimensions ISO/IEC 7810 ID-1
const CARD_WIDTH = 85.6 * SCALE;
const CARD_HEIGHT = 53.98 * SCALE;

// Dimensions approximatives de la puce EMV
const CHIP_WIDTH = 12 * SCALE;
const CHIP_HEIGHT = 10 * SCALE;
const CHIP_MARGIN_X = 8 * SCALE;
const CHIP_MARGIN_Y = 8 * SCALE;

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
      <Stage width={900} height={620}>
        <Layer>

          {/* Carte */}
          <Rect
            x={220}
            y={160}
            width={CARD_WIDTH}
            height={CARD_HEIGHT}
            cornerRadius={16}
            fill="#fafafa"
            stroke="#666"
            strokeWidth={2}
          />

          {/* Puce */}
          <Rect
            x={220 + CHIP_MARGIN_X}
            y={160 + CHIP_MARGIN_Y}
            width={CHIP_WIDTH}
            height={CHIP_HEIGHT}
            cornerRadius={4}
            fill="#D4AF37"
            stroke="#9A7B0A"
            strokeWidth={1}
          />

        </Layer>
      </Stage>
    </Box>
  );
}