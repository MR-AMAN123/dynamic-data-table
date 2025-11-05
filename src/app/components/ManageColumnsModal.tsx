"use client";
import React, { useState, useEffect } from "react";
import {
  Modal,
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
  TextField,
  Button,
  Stack,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  toggleColumnVisibility,
  addNewColumn,
  setVisibleColumns,
} from "../../../redux/tableSlice";
import { RootState } from "../../../redux/store";

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: 2,
  p: 4,
};

const ManageColumnsModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const dispatch = useDispatch();
  const { visibleColumns } = useSelector((state: RootState) => state.table);
  const [newColumn, setNewColumn] = useState("");

  
  useEffect(() => {
    const saved = localStorage.getItem("visibleColumns");
    if (saved) {
      dispatch(setVisibleColumns(JSON.parse(saved)));
    }
  }, [dispatch]);

  
  useEffect(() => {
    localStorage.setItem("visibleColumns", JSON.stringify(visibleColumns));
  }, [visibleColumns]);

  const handleAddColumn = () => {
    if (newColumn.trim()) {
      dispatch(addNewColumn(newColumn));
      setNewColumn("");
    }
  };

  const defaultCols = ["name", "email", "age", "role"];

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Typography variant="h6" mb={2}>
          Manage Columns
        </Typography>

        <Stack spacing={1}>
          {defaultCols.map((col) => (
            <FormControlLabel
              key={col}
              control={
                <Checkbox
                  checked={visibleColumns.includes(col)}
                  onChange={() => dispatch(toggleColumnVisibility(col))}
                />
              }
              label={col.toUpperCase()}
            />
          ))}
        </Stack>

        <Box mt={2}>
          <TextField
            fullWidth
            size="small"
            label="Add New Column"
            value={newColumn}
            onChange={(e) => setNewColumn(e.target.value)}
          />
          <Button
            variant="contained"
            onClick={handleAddColumn}
            sx={{ mt: 1 }}
            fullWidth
          >
            Add
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default ManageColumnsModal;
