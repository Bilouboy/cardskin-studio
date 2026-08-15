import { Group, Rect } from "react-konva";

import {
  CARD_X,
  CARD_Y,
  CARD_WIDTH,
  CARD_HEIGHT,
  CARD_RADIUS,
  SAFE_AREA_MARGIN,
} from "../../core/geometry";

export default function Card() {
  return (
    <Group>
      {/* Surface de la carte */}
      <Rect
        x={CARD_X}
        y={CARD_Y}
        width={CARD_WIDTH}
        height={CARD_HEIGHT}
        cornerRadius={CARD_RADIUS}
        fill="#FFFFFF"
        stroke="#888"
        strokeWidth={2}
      />

      {/* Zone de sécurité */}
      <Rect
        x={CARD_X + SAFE_AREA_MARGIN}
        y={CARD_Y + SAFE_AREA_MARGIN}
        width={CARD_WIDTH - SAFE_AREA_MARGIN * 2}
        height={CARD_HEIGHT - SAFE_AREA_MARGIN * 2}
        cornerRadius={CARD_RADIUS - SAFE_AREA_MARGIN}
        stroke="#999"
        strokeWidth={1}
        dash={[6, 6]}
        listening={false}
      />
    </Group>
  );
}