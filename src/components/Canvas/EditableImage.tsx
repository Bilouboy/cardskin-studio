import { useRef, useState } from "react";
import { Image } from "react-konva";
import type Konva from "konva";

import { useProjectStore } from "../../store/projectStore";
import { CARD_X, CARD_Y } from "../../core/geometry";
import SelectionTransformer from "./SelectionTransformer";

export default function EditableImage() {
  const { project, setProject } = useProjectStore();

  const imageRef = useRef<Konva.Image>(null);
  const [isSelected, setIsSelected] = useState(false);

  if (!project.image.element) {
    return null;
  }

  const handleTransformEnd = () => {
    const image = imageRef.current;

    if (!image) {
      return;
    }

    const scaleX = image.scaleX();
    const scaleY = image.scaleY();

    const newWidth = image.width() * scaleX;
    const newHeight = image.height() * scaleY;

    image.scaleX(1);
    image.scaleY(1);

    setProject({
      ...project,
      image: {
        ...project.image,
        x: image.x() - CARD_X,
        y: image.y() - CARD_Y,
        width: newWidth,
        height: newHeight,
        rotation: image.rotation(),
      },
    });
  };

  return (
    <>
      <Image
        ref={imageRef}
        image={project.image.element}
        x={CARD_X + project.image.x}
        y={CARD_Y + project.image.y}
        width={project.image.width}
        height={project.image.height}
        rotation={project.image.rotation}
        draggable
        onClick={() => {
          setIsSelected(true);
        }}
        onTap={() => {
          setIsSelected(true);
        }}
        onDragEnd={(e) => {
          setProject({
            ...project,
            image: {
              ...project.image,
              x: e.target.x() - CARD_X,
              y: e.target.y() - CARD_Y,
            },
          });
        }}
        onTransformEnd={handleTransformEnd}
      />

      <SelectionTransformer
        node={imageRef.current}
        isSelected={isSelected}
      />
    </>
  );
}