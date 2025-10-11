"use client";

import type React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/cjs/styles/prism";
import {
  oneDark,
  oneLight,
} from "react-syntax-highlighter/dist/cjs/styles/prism";
import { useTheme } from "next-themes";

/**
 * Props for the MarkdownPreview component
 */
interface MarkdownPreviewProps {
  /** Markdown content to render */
  markdown: string;
}

/**
 * MarkdownPreview Component
 *
 * Renders markdown content with live preview functionality.
 * Supports GitHub Flavored Markdown (GFM) including tables, strikethrough,
 * task lists, and syntax-highlighted code blocks.
 *
 * Features:
 * - Real-time markdown rendering
 * - GitHub Flavored Markdown support
 * - Syntax highlighting for code blocks
 * - Theme-aware code highlighting
 * - Custom styling for markdown elements
 *
 * @param {MarkdownPreviewProps} props - Component props
 * @returns {JSX.Element} The rendered markdown preview
 *
 * @example
 * ```tsx
 * <MarkdownPreview markdown="# Hello World\n\nThis is **bold** text." />
 * ```
 */
const MarkdownPreview: React.FC<MarkdownPreviewProps> = ({ markdown }) => {
  const { resolvedTheme } = useTheme();

  return (
    <div className="preview-pane">
      {/* Preview Header */}
      <div className="preview-header">
        <h2>Preview</h2>
      </div>

      {/* Markdown Content Container */}
      <div className="preview-content">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            /**
             * Custom renderer for code blocks
             * Provides syntax highlighting for code blocks with language specification
             * Falls back to inline code rendering for code without language
             */
            code({ node, inline, className, children, ...props }: any) {
              // Extract language from className (format: language-javascript)
              const match = /language-(\w+)/.exec(className || "");

              // Render syntax-highlighted code block for non-inline code with language
              return !inline && match ? (
                <SyntaxHighlighter
                  style={resolvedTheme === "dark" ? oneDark : oneLight}
                  language={match[1]}
                  PreTag="div"
                  className="code-block"
                  showLineNumbers={false}
                  customStyle={{
                    borderRadius: "8px",
                    padding: "1em",
                    fontSize: "0.9em",
                  }}
                  {...props}
                >
                  {String(children).replace(/\n$/, "")}
                </SyntaxHighlighter>
              ) : (
                // Render inline code
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },

            /**
             * Custom renderer for headings
             * Adds custom styling and anchor support
             */
            h1: ({ children, ...props }) => (
              <h1 className="preview-heading preview-h1" {...props}>
                {children}
              </h1>
            ),
            h2: ({ children, ...props }) => (
              <h2 className="preview-heading preview-h2" {...props}>
                {children}
              </h2>
            ),
            h3: ({ children, ...props }) => (
              <h3 className="preview-heading preview-h3" {...props}>
                {children}
              </h3>
            ),

            /**
             * Custom renderer for links
             * Opens external links in new tab
             */
            a: ({ href, children, ...props }) => (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="preview-link"
                {...props}
              >
                {children}
              </a>
            ),

            /**
             * Custom renderer for blockquotes
             */
            blockquote: ({ children, ...props }) => (
              <blockquote className="preview-blockquote" {...props}>
                {children}
              </blockquote>
            ),

            /**
             * Custom renderer for tables
             */
            table: ({ children, ...props }) => (
              <div className="table-wrapper">
                <table className="preview-table" {...props}>
                  {children}
                </table>
              </div>
            ),

            /**
             * Custom renderer for lists
             */
            ul: ({ children, ...props }) => (
              <ul className="preview-list" {...props}>
                {children}
              </ul>
            ),
            ol: ({ children, ...props }) => (
              <ol className="preview-list preview-ordered-list" {...props}>
                {children}
              </ol>
            ),
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default MarkdownPreview;
