import { useEffect, useRef } from "react";
import { Transformer } from "react-konva";
import type Konva from "konva";

type SelectionTransformerProps = {
  node: Konva.Node | null;
  isSelected: boolean;
};

export default function SelectionTransformer({
  node,
  isSelected,
}: SelectionTransformerProps) {
  const transformerRef = useRef<Konva.Transformer>(null);

  useEffect(() => {
    const transformer = transformerRef.current;

    if (!transformer) {
      return;
    }

    if (isSelected && node) {
      transformer.nodes([node]);
    } else {
      transformer.nodes([]);
    }

    transformer.getLayer()?.batchDraw();
  }, [node, isSelected]);

  if (!isSelected || !node) {
    return null;
  }

  return (
    <Transformer
      ref={transformerRef}
      rotateEnabled
      enabledAnchors={[
        "top-left",
        "top-right",
        "bottom-left",
        "bottom-right",
      ]}
      keepRatio
      borderEnabled
      anchorSize={10}
    />
  );
}