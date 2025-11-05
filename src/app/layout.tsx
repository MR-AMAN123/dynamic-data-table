"use client";

import { Provider, useSelector } from "react-redux";
import { store, RootState } from "../../redux/store";
import { CssBaseline, Container, createTheme, ThemeProvider } from "@mui/material";
import { ReactNode, useMemo } from "react";

function AppTheme({ children }: { children: ReactNode }) {
  const mode = useSelector((s: RootState) => s.table.themeMode);
  const theme = useMemo(
    () =>
      createTheme({
       palette: {
  mode,
  primary: {
    main: "#d9148bff", 
  },
},
        components: {
          MuiPaper: { styleOverrides: { root: { borderRadius: 12 } } },
        },
      }),
    [mode]
  );
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container sx={{ my: { xs: 2, md: 4 } }}>{children}</Container>
    </ThemeProvider>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Provider store={store}>
          <AppTheme>{children}</AppTheme>
        </Provider>
      </body>
    </html>
  );
}
