"use client";
import React from "react";
import { Button } from "@mui/material";
import Papa from "papaparse";
import { useDispatch } from "react-redux";
import { addRow } from "../../../redux/tableSlice";

const ImportCSV = () => {
  const dispatch = useDispatch();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const data = results.data as any[];
        if (data && Array.isArray(data)) {
          data.forEach((row: any, index) => {
            
            const normalizedRow: Record<string, string | number> = {};
            for (const key in row) {
              const cleanKey = key.trim().toLowerCase();
              normalizedRow[cleanKey] = row[key];
            }

            dispatch(
              addRow({
                id: Date.now() + index,
                name: String(normalizedRow.name ?? ""),
                email: String(normalizedRow.email ?? ""),
                age: Number(normalizedRow.age) || 0,
                role: String(normalizedRow.role ?? ""),
                ...normalizedRow, 
              })
            );
          });
        }
      },
      error: () => {
        alert("Invalid CSV format!");
      },
    });
  };

  return (
    <Button variant="outlined" component="label">
      Import CSV
      <input type="file" accept=".csv" hidden onChange={handleFileUpload} />
    </Button>
  );
};

export default ImportCSV;
