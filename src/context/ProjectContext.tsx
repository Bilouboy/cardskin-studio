import { createContext, ReactNode, useState } from "react";
import { Project, createEmptyProject } from "../models/Project";

export type ProjectContextType = {
  project: Project;
  setProject: React.Dispatch<React.SetStateAction<Project>>;
};

export const ProjectContext = createContext<ProjectContextType | undefined>(
  undefined
);

export function ProjectProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [project, setProject] = useState<Project>(
    createEmptyProject()
  );

  return (
    <ProjectContext.Provider
      value={{
        project,
        setProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}