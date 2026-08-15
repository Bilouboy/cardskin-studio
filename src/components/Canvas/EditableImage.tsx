import { useRef, useState } from "react";
import { Image } from "react-konva";
import type Konva from "konva";

import { useProjectStore } from "../../store/projectStore";
import {
  CARD_X,
  CARD_Y,
  CARD_WIDTH,
  CARD_HEIGHT,
} from "../../core/geometry";
import SelectionTransformer from "./SelectionTransformer";

const MIN_IMAGE_SIZE = 20;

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

    let newWidth = image.width() * scaleX;
    let newHeight = image.height() * scaleY;

    // Taille minimale
    newWidth = Math.max(MIN_IMAGE_SIZE, newWidth);
    newHeight = Math.max(MIN_IMAGE_SIZE, newHeight);

    // Taille maximale : dimensions de la carte
    newWidth = Math.min(CARD_WIDTH, newWidth);
    newHeight = Math.min(CARD_HEIGHT, newHeight);

    image.scaleX(1);
    image.scaleY(1);

    // Position limitée à la carte
    const maxX = CARD_X + CARD_WIDTH - newWidth;
    const maxY = CARD_Y + CARD_HEIGHT - newHeight;

    const newX = Math.max(
      CARD_X,
      Math.min(image.x(), maxX)
    );

    const newY = Math.max(
      CARD_Y,
      Math.min(image.y(), maxY)
    );

    image.position({
      x: newX,
      y: newY,
    });

    image.size({
      width: newWidth,
      height: newHeight,
    });

    setProject({
      ...project,
      image: {
        ...project.image,
        x: newX - CARD_X,
        y: newY - CARD_Y,
        width: newWidth,
        height: newHeight,
        rotation: image.rotation(),
      },
    });
  };

  const handleDragEnd = (
    e: Konva.KonvaEventObject<DragEvent>
  ) => {
    const image = e.target;

    const minX = CARD_X;
    const minY = CARD_Y;

    const maxX =
      CARD_X + CARD_WIDTH - image.width();

    const maxY =
      CARD_Y + CARD_HEIGHT - image.height();

    const newX = Math.max(
      minX,
      Math.min(image.x(), maxX)
    );

    const newY = Math.max(
      minY,
      Math.min(image.y(), maxY)
    );

    image.position({
      x: newX,
      y: newY,
    });

    setProject({
      ...project,
      image: {
        ...project.image,
        x: newX - CARD_X,
        y: newY - CARD_Y,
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
        onDragEnd={handleDragEnd}
        onTransformEnd={handleTransformEnd}
      />

      <SelectionTransformer
        node={imageRef.current}
        isSelected={isSelected}
      />
    </>
  );
}