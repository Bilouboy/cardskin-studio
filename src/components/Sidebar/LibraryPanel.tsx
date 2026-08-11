import { useRef } from "react";
import { Button, Paper, Typography } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";

import { useProjectStore } from "../../store/projectStore";

export default function LibraryPanel() {
  const { project, setProject } = useProjectStore();

  const inputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const img = new Image();

    img.onload = () => {
      setProject({
        ...project,
        image: {
          ...project.image,
          element: img,
          x: 0,
          y: 0,
          width: img.width,
          height: img.height,
        },
      });
    };

    img.src = URL.createObjectURL(file);
  };

  return (
    <Paper
      square
      sx={{
        width: 260,
        borderRight: 1,
        borderColor: "divider",
        p: 2,
        height: "100%",
      }}
    >
      <Typography variant="subtitle1" gutterBottom>
        Bibliothèque
      </Typography>

      <Typography variant="body2" color="text.secondary">
        Importez une image JPG ou PNG.
      </Typography>

      <Button
        fullWidth
        variant="contained"
        startIcon={<UploadFileIcon />}
        sx={{ mt: 3 }}
        onClick={handleImportClick}
      >
        Importer une image
      </Button>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        hidden
        onChange={handleFileChange}
      />
    </Paper>
  );
}