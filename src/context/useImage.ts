import { useContext } from "react";
import { ImageContext } from "./ImageContext";

export function useImage() {
  const context = useContext(ImageContext);

  if (!context) {
    throw new Error("useImage doit être utilisé dans ImageProvider");
  }

  return context;
}