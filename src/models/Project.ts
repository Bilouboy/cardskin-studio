export interface ProjectImage {
  element: HTMLImageElement | null;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
}

export interface Project {
  image: ProjectImage;
}

export const createEmptyProject = (): Project => ({
  image: {
    element: null,
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    rotation: 0,
  },
});