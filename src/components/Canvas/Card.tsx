import { Rect } from "react-konva";

import {
  CARD_X,
  CARD_Y,
  CARD_WIDTH,
  CARD_HEIGHT,
  CARD_RADIUS,
} from "../../core/geometry";

export default function Card() {
  return (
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
  );
}