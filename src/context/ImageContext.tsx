import { createContext, useState, ReactNode } from "react";

export type ImageContextType = {
  image: HTMLImageElement | null;
  setImage: (image: HTMLImageElement | null) => void;
};

export const ImageContext = createContext<ImageContextType | undefined>(
  undefined
);

export function ImageProvider({ children }: { children: ReactNode }) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  return (
    <ImageContext.Provider value={{ image, setImage }}>
      {children}
    </ImageContext.Provider>
  );
}