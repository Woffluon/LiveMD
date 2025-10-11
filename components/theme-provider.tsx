"use client";

import * as React from "react";
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from "next-themes";

/**
 * ThemeProvider Component
 *
 * A wrapper around next-themes ThemeProvider that manages application-wide theme state.
 * Enables dark/light mode switching with system preference detection.
 *
 * Features:
 * - Dark and light theme support
 * - System preference detection
 * - Persistent theme selection (saved to localStorage)
 * - Smooth theme transitions
 * - SSR-safe hydration
 *
 * @param {ThemeProviderProps} props - Theme provider configuration props
 * @returns {JSX.Element} Theme provider wrapper
 *
 * @example
 * ```tsx
 * <ThemeProvider
 *   attribute="class"
 *   defaultTheme="dark"
 *   enableSystem={true}
 * >
 *   {children}
 * </ThemeProvider>
 * ```
 *
 * @see https://github.com/pacocoursey/next-themes
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
