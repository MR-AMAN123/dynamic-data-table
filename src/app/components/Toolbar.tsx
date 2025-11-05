"use client";
import { Stack, Button, Box } from "@mui/material";
import ImportCSV from "./ImportCSV";
import ExportCSV from "./ExportCSV";
import ThemeToggle from "./ThemeToggle";

const Toolbar = ({ onManageColumns }: { onManageColumns: () => void }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 1.5,
        mb: 2,
        px: { xs: 2, sm: 0 },
      }}
    >
      <ImportCSV />
      <ExportCSV />
      <Button
        variant="contained"
        onClick={onManageColumns}
        sx={{
          flexShrink: 0,
          minWidth: { xs: "100%", sm: "auto" },
        }}
      >
        Manage Columns
      </Button>
      <ThemeToggle />
    </Box>
  );
};

export default Toolbar;
