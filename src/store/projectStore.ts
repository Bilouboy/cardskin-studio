import { create } from "zustand";
import { Project, createEmptyProject } from "../models/Project";

type ProjectStore = {
  project: Project;
  setProject: (project: Project) => void;
};

export const useProjectStore = create<ProjectStore>((set) => ({
  project: createEmptyProject(),

  setProject: (project) =>
    set({
      project,
    }),
}));