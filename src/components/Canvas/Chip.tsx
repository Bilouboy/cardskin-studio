import { Group, Rect } from "react-konva";
import { CHIP } from "../../models/CardDimensions";

export default function Chip() {
  return (
    <Group
      x={220 + CHIP.marginLeft}
      y={160 + CHIP.marginTop}
    >
      <Rect
        width={CHIP.width}
        height={CHIP.height}
        cornerRadius={CHIP.radius}
        fill="#D4AF37"
        stroke="#9A7B0A"
        strokeWidth={1}
      />
    </Group>
  );
}