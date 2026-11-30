import { createContext, useState, useMemo } from "react";
import { createTheme } from "@mui/material/styles";

// 1. مصفوفة الألوان (Tokens) بصيغة Hex المتوافقة مع MUI
export const tokens = (mode) => ({
  ...(mode === "dark"
    ? {
        grey: {
          50: "#fafafa",
          100: "#f3f3f3",
          200: "#e0e0e0",
          300: "#cccccc",
          400: "#969696",
          500: "#666666",
          600: "#494949",
          700: "#393939",
          800: "#222222",
          900: "#161616",
          950: "#0a0a0a",
        },
        primary: {
          50: "#f9f9fb",
          100: "#f3f4f7",
          200: "#e6e7ec",
          300: "#d4d6de",
          400: "#1F2A40",
          500: "#6d7284",
          600: "#4f5666",
          700: "#3c4252",
          800: "#252b38",
          900: "#171b28",
          950: "#050710",
        },
        greenAccent: {
          50: "#f4fbf9",
          100: "#dbf5ee",
          200: "#b8ebde",
          300: "#8ce0cc",
          400: "#58ceb5",
          500: "#2cb89e",
          600: "#1b9682",
          700: "#167a6b",
          800: "#146357",
          900: "#145349",
          950: "#09332d",
        },
        redAccent: {
          50: "#fcf4f3",
          100: "#f8e2e0",
          200: "#f1c7c3",
          300: "#e8a19b",
          400: "#dc6e65",
          500: "#cf493d",
          600: "#bd3126",
          700: "#9e261d",
          800: "#85211a",
          900: "#711f19",
          950: "#3f0e0b",
        },
        blueAccent: {
          50: "#f0f2fc",
          100: "#e5e8fa",
          200: "#cfd5f6",
          300: "#aeb8f0",
          400: "#8391e8",
          500: "#6070df",
          600: " #4552d0",
          700: "#3943b6",
          800: "#303696",
          900: "#2a2e7d",
          950: "#181a4b",
        },
      }
    : {
        grey: {
          50: "#0a0a0a",
          100: "#161616",
          200: "#222222",
          300: "#393939",
          400: "#494949",
          500: "#666666",
          600: "#969696",
          700: "#cccccc",
          800: "#e0e0e0",
          900: "#f3f3f3",
          950: "#fafafa",
        },
        primary: {
          50: "#050710",
          100: "#171b28",
          200: "#252b38",
          300: "#3c4252",
          400: "#4f5666",
          500: "#6d7284",
          600: "#9da1b2",
          700: "#d4d6de",
          800: "#e6e7ec",
          900: "#f3f4f7",
          950: "#f9f9fb",
        },
        greenAccent: {
          50: "#09332d",
          100: "#145349",
          200: "#146357",
          300: "#167a6b",
          400: "#1b9682",
          500: "#2cb89e",
          600: "#58ceb5",
          700: "#8ce0cc",
          800: "#b8ebde",
          900: "#dbf5ee",
          950: "#f4fbf9",
        },
        redAccent: {
          50: "#3f0e0b",
          100: "#711f19",
          200: "#85211a",
          300: "#9e261d",
          400: "#bd3126",
          500: "#cf493d",
          600: "#dc6e65",
          700: "#e8a19b",
          800: "#f1c7c3",
          900: "#f8e2e0",
          950: "#fcf4f3",
        },
        blueAccent: {
          50: "#181a4b",
          100: "#2a2e7d",
          200: "#303696",
          300: "#3943b6",
          400: "#4552d0",
          500: "#6070df",
          600: "#8391e8",
          700: "#aeb8f0",
          800: "#cfd5f6",
          900: "#e5e8fa",
          950: "#f0f2fc",
        },
      }),
});

// 2. إعدادات ثيم Material UI
export const themeSettings = (mode) => {
  const colors = tokens(mode);
  return {
    palette: {
      mode: mode,
      ...(mode === "dark"
        ? {
            primary: {
              main: colors.primary[500],
            },
            secondary: {
              main: colors.greenAccent[500],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: colors.primary[900],
            },
          }
        : {
            primary: {
              main: colors.primary[100],
            },
            secondary: {
              main: colors.greenAccent[500],
            },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: "#fcfcfc",
            },
          }),
    },
    typography: {
      fontFamily: ["Source Sans 3", "sans-serif"].join(","),
      fontSize: 12,
      h1: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 40,
      },
      h2: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 32,
      },
      h3: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 24,
      },
      h4: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 20,
      },
      h5: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 16,
      },
      h6: {
        fontFamily: ["Source Sans 3", "sans-serif"].join(","),
        fontSize: 14,
      },
    },
  };
};

// 3. سياق التحكم بالوضع الليلي والنهاري (Context)
export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const [mode, setMode] = useState("dark");

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () =>
        setMode((prev) => (prev === "light" ? "dark" : "light")),
    }),
    []
  );

  const theme = useMemo(() => createTheme(themeSettings(mode)), [mode]);
  return [theme, colorMode];
};
