"use client";
import { IconButton, Tooltip } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { toggleThemeMode } from "../../../redux/tableSlice";

const ThemeToggle = () => {
  const mode = useSelector((s: RootState) => s.table.themeMode);
  const dispatch = useDispatch();
  return (
    <Tooltip title={`Switch to ${mode === "light" ? "Dark" : "Light"} mode`}>
      <IconButton onClick={() => dispatch(toggleThemeMode())} size="small">
        {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;
