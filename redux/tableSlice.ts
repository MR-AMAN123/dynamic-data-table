import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface TableRow {
  id: number;
  name: string;
  email: string;
  age: number;
  role: string;
  [key: string]: string | number;
}

type SortDir = "asc" | "desc";
interface SortState {
  column: string;
  direction: SortDir;
}

interface EditBuffer {
  [rowId: number]: Partial<TableRow>;
}

interface TableState {
  rows: TableRow[];
  visibleColumns: string[];
  searchQuery: string;
  sort: SortState;
  editingRowIds: number[];      
  editBuffer: EditBuffer;       
  themeMode: "light" | "dark";  
}

const initialState: TableState = {
  rows: [
    { id: 1, name: "Mohd Aman", email: "mohdaman@example.com", age: 22, role: "Developer" },
    { id: 2, name: "Alan", email: "alan@example.com", age: 21, role: "Designer" },
    { id: 3, name: "Pranay", email: "pranay@example.com", age: 21, role: "Designer" },
    { id: 4, name: "Zohaib", email: "zohaib@example.com", age: 21, role: "Designer" },
  ],
  visibleColumns: ["name", "email", "age", "role"],
  searchQuery: "",
  sort: { column: "name", direction: "asc" },

  editingRowIds: [],
  editBuffer: {},
  themeMode: (typeof window !== "undefined" && (localStorage.getItem("themeMode") as "light" | "dark")) || "light",
};

const slice = createSlice({
  name: "table",
  initialState,
  reducers: {
    addRow: (state, action: PayloadAction<TableRow>) => {
      state.rows.push(action.payload);
    },
    deleteRow: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.rows = state.rows.filter((r) => r.id !== id);
      delete state.editBuffer[id];
      state.editingRowIds = state.editingRowIds.filter((x) => x !== id);
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    toggleColumnVisibility: (state, action: PayloadAction<string>) => {
      const col = action.payload;
      if (state.visibleColumns.includes(col)) {
        state.visibleColumns = state.visibleColumns.filter((c) => c !== col);
      } else {
        state.visibleColumns.push(col);
      }
    },
    setSort: (state, action: PayloadAction<{ column: string }>) => {
      const { column } = action.payload;
      if (state.sort.column === column) {
        state.sort.direction = state.sort.direction === "asc" ? "desc" : "asc";
      } else {
        state.sort = { column, direction: "asc" };
      }
    },

    
    addNewColumn: (state, action: PayloadAction<string>) => {
      const newColumn = action.payload.trim();
      if (!newColumn) return;
      if (!state.visibleColumns.includes(newColumn)) {
        state.visibleColumns.push(newColumn);
      }
      state.rows = state.rows.map((r) => (r[newColumn] === undefined ? { ...r, [newColumn]: "" } : r));
    },
    setVisibleColumns: (state, action: PayloadAction<string[]>) => {
      state.visibleColumns = action.payload;
    },

   
    startEditingRow: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      if (!state.editingRowIds.includes(id)) state.editingRowIds.push(id);
      if (!state.editBuffer[id]) state.editBuffer[id] = {};
    },
    stopEditingRow: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      state.editingRowIds = state.editingRowIds.filter((x) => x !== id);
      delete state.editBuffer[id];
    },
    updateEditCell: (
      state,
      action: PayloadAction<{ id: number; field: string; value: string }>
    ) => {
      const { id, field, value } = action.payload;
      if (!state.editBuffer[id]) state.editBuffer[id] = {};
      state.editBuffer[id][field] = value;
    },
   saveAllEdits: (state) => {
  state.rows = state.rows.map((r) => {
    const buf = state.editBuffer[r.id];
    if (!buf) return r;


    const cleanBuf = Object.fromEntries(
      Object.entries(buf).filter(([_, v]) => v !== undefined)
    );

    const merged: TableRow = { ...r, ...cleanBuf } as TableRow;

  
    if (merged.age !== undefined) {
      const ageNum = Number(merged.age);
      if (Number.isNaN(ageNum) || ageNum < 0) {
        merged.age = r.age;
      } else {
        merged.age = ageNum;
      }
    }
    return merged;
  });
  state.editBuffer = {};
  state.editingRowIds = [];
},

    cancelAllEdits: (state) => {
      state.editBuffer = {};
      state.editingRowIds = [];
    },

  
    toggleThemeMode: (state) => {
      state.themeMode = state.themeMode === "light" ? "dark" : "light";
      if (typeof window !== "undefined") {
        localStorage.setItem("themeMode", state.themeMode);
      }
    },
    setThemeMode: (state, action: PayloadAction<"light" | "dark">) => {
      state.themeMode = action.payload;
      if (typeof window !== "undefined") {
        localStorage.setItem("themeMode", state.themeMode);
      }
    },
  },
});

export const {
  addRow,
  deleteRow,
  setSearchQuery,
  toggleColumnVisibility,
  setSort,
  addNewColumn,
  setVisibleColumns,
  startEditingRow,
  stopEditingRow,
  updateEditCell,
  saveAllEdits,
  cancelAllEdits,
  toggleThemeMode,
  setThemeMode,
} = slice.actions;

export default slice.reducer;
