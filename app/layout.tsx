import type React from "react";
import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

/**
 * Application metadata
 * Defines SEO and browser tab information
 */
export const metadata: Metadata = {
  title: "LiveMD - Real-Time Markdown Editor",
  description:
    "A modern, real-time Markdown editor with live preview, syntax highlighting, and theme support. Built with Next.js and React.",
  keywords: [
    "markdown",
    "editor",
    "live preview",
    "real-time",
    "syntax highlighting",
    "github flavored markdown",
  ],
  authors: [{ name: "LiveMD Team" }],
  creator: "LiveMD Team",
  generator: "Next.js",
  applicationName: "LiveMD",
};

/**
 * Viewport configuration
 * Defines viewport settings and theme color
 */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1d" },
  ],
};

/**
 * RootLayout Component
 *
 * The root layout component that wraps the entire application.
 * Provides global styling, font configuration, and theme management.
 *
 * Features:
 * - Geist font family (sans and mono) integration
 * - Theme provider for dark/light mode support
 * - Global CSS imports
 * - Semantic HTML structure
 *
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to render
 * @returns {JSX.Element} The root layout structure
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body
        className={`font-sans antialiased ${GeistSans.variable} ${GeistMono.variable}`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={true}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
