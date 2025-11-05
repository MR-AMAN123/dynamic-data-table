"use client";
import React from "react";
import { Button } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { saveAs } from "file-saver";

const ExportCSV = () => {
  const { rows, visibleColumns } = useSelector((state: RootState) => state.table);

  const handleExport = () => {
    const csvRows = [];
    csvRows.push(visibleColumns.join(","));
    rows.forEach((row) => {
      const values = visibleColumns.map((col) => `"${row[col] ?? ""}"`);
      csvRows.push(values.join(","));
    });
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "table_export.csv");
  };

  return <Button variant="outlined" onClick={handleExport}>Export CSV</Button>;
};

export default ExportCSV;
