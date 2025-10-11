"use client";

import type React from "react";
import { Moon, Sun } from "lucide-react";
import Image from "next/image";

/**
 * Props for the MarkdownEditor component
 */
interface MarkdownEditorProps {
  /** Current markdown content value */
  value: string;
  /** Callback function triggered when content changes */
  onChange: (value: string) => void;
  /** Callback function triggered when save button is clicked */
  onSave: () => void;
  /** Callback function triggered when theme toggle is clicked */
  onToggleTheme: () => void;
  /** Current theme value */
  currentTheme?: string;
}

/**
 * MarkdownEditor Component
 *
 * A text editor component for writing markdown content.
 * Features a header with title and save button, and a textarea for content input.
 *
 * @param {MarkdownEditorProps} props - Component props
 * @returns {JSX.Element} The rendered markdown editor
 *
 * @example
 * ```tsx
 * <MarkdownEditor
 *   value={markdownContent}
 *   onChange={(newValue) => setMarkdownContent(newValue)}
 *   onSave={handleSave}
 * />
 * ```
 */
const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  value,
  onChange,
  onSave,
  onToggleTheme,
  currentTheme,
}) => {
  /**
   * Handles textarea change events
   * @param {React.ChangeEvent<HTMLTextAreaElement>} e - Change event
   */
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="editor-pane">
      {/* Editor Header with Title and Save Button */}
      <div className="editor-header">
        <div className="editor-header-left">
          <Image
            src="/logo.svg"
            alt="LiveMD Logo"
            width={24}
            height={24}
            className="editor-logo"
          />
          <h2>Markdown</h2>
        </div>
        <div className="editor-header-actions">
          <button
            onClick={onToggleTheme}
            className="theme-toggle-button"
            aria-label="Toggle theme"
          >
            {currentTheme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={onSave}
            className="save-button"
            aria-label="Save markdown content"
            title="Save your markdown content to browser storage"
          >
            Save
          </button>
        </div>
      </div>

      {/* Markdown Text Input Area */}
      <textarea
        value={value}
        onChange={handleChange}
        className="editor-textarea"
        placeholder="Start writing your markdown here..."
        aria-label="Markdown editor"
        spellCheck="false"
      />
    </div>
  );
};

export default MarkdownEditor;
