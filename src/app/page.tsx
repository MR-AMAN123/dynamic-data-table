"use client";
import { useState } from "react";
import { Stack, Typography } from "@mui/material";
import DataTable from "./components/DataTable";
import ManageColumnsModal from "./components/ManageColumnsModal";
import Toolbar from "./components/Toolbar";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <Stack spacing={2}>
      <Typography variant="h5" align="center">Dynamic Data Table Manager</Typography>
      <Toolbar onManageColumns={() => setOpen(true)} />
      <DataTable />
      <ManageColumnsModal open={open} onClose={() => setOpen(false)} />
    </Stack>
  );
}
