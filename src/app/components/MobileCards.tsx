"use client";
import { Card, CardContent, CardActions, Typography, IconButton, Stack } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { startEditingRow } from "../../../redux/tableSlice";

export default function MobileCards({ onDelete }: { onDelete: (id: number) => void }) {
  const { rows, visibleColumns } = useSelector((s: RootState) => s.table);
  const dispatch = useDispatch();

  return (
    <Stack spacing={2}>
      {rows.map((row) => (
        <Card key={row.id} variant="outlined">
          <CardContent>
            {visibleColumns.map((col) => (
              <Stack key={col} direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                <Typography variant="caption" sx={{ opacity: 0.7 }}>{col.toUpperCase()}</Typography>
                <Typography variant="body2">{String(row[col] ?? "")}</Typography>
              </Stack>
            ))}
          </CardContent>
          <CardActions sx={{ justifyContent: "flex-end" }}>
            <IconButton size="small" onClick={() => dispatch(startEditingRow(row.id))}>
              <EditIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" color="error" onClick={() => onDelete(row.id)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </CardActions>
        </Card>
      ))}
    </Stack>
  );
}
