"use client";
import React, { useEffect, useMemo, useState } from "react";
import {
  Paper,
  TextField,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableSortLabel,
  TableBody,
  TablePagination,
  IconButton,
  Tooltip,
  Box,
  Stack,
  useMediaQuery,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import CloseIcon from "@mui/icons-material/Close";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import {
  setSort,
  setSearchQuery,
  startEditingRow,
  updateEditCell,
  saveAllEdits,
  cancelAllEdits,
  deleteRow,
} from "../../../redux/tableSlice";
import ConfirmDialog from "./ConfirmDialog";
import MobileCards from "./MobileCards";

const DataTable = () => {
  const dispatch = useDispatch();
  const { rows, visibleColumns, sort, searchQuery, editingRowIds, editBuffer } = useSelector(
    (s: RootState) => s.table
  );


  const [page, setPage] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [confirmId, setConfirmId] = useState<number | null>(null);
  const isMobile = useMediaQuery("(max-width:600px)");

  useEffect(() => {
    setMounted(true);
  }, []);

  
  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return rows.filter((row) =>
      Object.values(row).some((val) => String(val ?? "").toLowerCase().includes(q))
    );
  }, [rows, searchQuery]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    copy.sort((a, b) => {
      const aVal = a[sort.column];
      const bVal = b[sort.column];
      if (aVal < bVal) return sort.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sort.direction === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [filtered, sort]);

  const rowsPerPage = 10;
  const slice = sorted.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
  const hasEdits = editingRowIds.length > 0;

  const handleCellRender = (rowId: number, col: string, value: any) => {
    const isEditing = editingRowIds.includes(rowId);
    const staged = editBuffer[rowId]?.[col];
    const showVal = staged !== undefined ? staged : value;

    if (!isEditing) return <>{String(showVal ?? "")}</>;

    return (
      <TextField
        size="small"
        fullWidth
        value={String(showVal ?? "")}
        onChange={(e) =>
          dispatch(updateEditCell({ id: rowId, field: col, value: e.target.value }))
        }
      />
    );
  };

  const onDelete = (id: number) => setConfirmId(id);

 
  return (
    <Paper>
      {!mounted ? (
        <Box sx={{ p: 2, textAlign: "center" }}>Loading table...</Box>
      ) : (
        <>
         
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            alignItems="stretch"
            sx={{ p: 2 }}
          >
            <TextField
              fullWidth
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            />
            <Stack direction="row" spacing={1} justifyContent={{ xs: "space-between", sm: "flex-end" }}>
              <Tooltip title="Save all edits">
                <span>
                  <IconButton
                    onClick={() => dispatch(saveAllEdits())}
                    disabled={!hasEdits}
                    color="primary"
                  >
                    <DoneAllIcon />
                  </IconButton>
                </span>
              </Tooltip>
              <Tooltip title="Cancel all edits">
                <span>
                  <IconButton
                    onClick={() => dispatch(cancelAllEdits())}
                    disabled={!hasEdits}
                  >
                    <CloseIcon />
                  </IconButton>
                </span>
              </Tooltip>
            </Stack>
          </Stack>

          {/* Mobile layout */}
          {isMobile ? (
            <Box sx={{ px: 2, pb: 2 }}>
              <MobileCards onDelete={onDelete} />
            </Box>
          ) : (
            <>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      {visibleColumns.map((col) => (
                        <TableCell key={col} sx={{ whiteSpace: "nowrap" }}>
                          <TableSortLabel
                            active={sort.column === col}
                            direction={sort.direction}
                            onClick={() => dispatch(setSort({ column: col }))}
                          >
                            {col.toUpperCase()}
                          </TableSortLabel>
                        </TableCell>
                      ))}
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {slice.map((row) => (
                      <TableRow key={row.id} hover>
                        {visibleColumns.map((col) => (
                          <TableCell
                            key={col}
                            onDoubleClick={() => dispatch(startEditingRow(row.id))}
                            sx={{ minWidth: 120, cursor: "text" }}
                          >
                            {handleCellRender(row.id, col, row[col])}
                          </TableCell>
                        ))}
                        <TableCell align="right" sx={{ whiteSpace: "nowrap" }}>
                          <Tooltip title="Edit row">
                            <IconButton
                              onClick={() => dispatch(startEditingRow(row.id))}
                              size="small"
                            >
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete row">
                            <IconButton
                              onClick={() => onDelete(row.id)}
                              color="error"
                              size="small"
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              <TablePagination
                component="div"
                count={sorted.length}
                page={page}
                rowsPerPage={rowsPerPage}
                onPageChange={(_, newPage) => setPage(newPage)}
                rowsPerPageOptions={[10]}
              />
            </>
          )}

          <ConfirmDialog
            open={!!confirmId}
            title="Delete Row"
            message="This action cannot be undone."
            onCancel={() => setConfirmId(null)}
            onConfirm={() => {
              if (confirmId !== null) {
                dispatch(deleteRow(confirmId));
                setConfirmId(null);
              }
            }}
          />
        </>
      )}
    </Paper>
  );
};

export default DataTable;
