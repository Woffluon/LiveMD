"use client";

import { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, Pencil, Trash2 } from "lucide-react";
import { useTheme } from "next-themes";
import MarkdownEditor from "@/components/MarkdownEditor";
import MarkdownPreview from "@/components/MarkdownPreview";
import { PanelGroup, Panel, PanelResizeHandle } from "react-resizable-panels";

/**
 * Default markdown content displayed when the application first loads
 * or when no saved history is available
 */
const defaultMarkdown = `# Welcome to LiveMD!

This is a simple Markdown editor with live preview.

## Features

- **Live Preview**: See your rendered Markdown instantly as you type.
- **GitHub Flavored Markdown**: Supports tables, strikethrough text, and more.
- **Syntax Highlighting**: For your code blocks.
- **Local Storage**: Your work is saved in your browser.
- **Dark/Light Theme**: Toggle between themes for comfortable editing.
- **Resizable Panels**: Adjust the size of editor and preview panels.

### Example Code Block

\`\`\`javascript
// This is a JavaScript code block
function greet(name) {
  return 'Hello, ' + name + '!';
}
console.log(greet('World'));
\`\`\`

### Table Example

| Feature | Status |
|---------|--------|
| Live Preview | ✓ |
| Syntax Highlighting | ✓ |
| LocalStorage | ✓ |
| Dark Mode | ✓ |
| Resizable Panels | ✓ |

### Task List

- [x] Project setup
- [x] Markdown rendering
- [x] Syntax highlighting
- [x] Theme support
- [x] Resizable panels
- [ ] Add more features

### Blockquote Example

> "The best way to predict the future is to invent it."
> - Alan Kay

### Inline Code

You can use \`inline code\` like this.

Happy writing! 🚀
`;

/**
 * Local storage key for persisting markdown history
 */
const LOCAL_STORAGE_KEY = "livemd-history";

/**
 * History item type
 */
interface HistoryItem {
  title: string;
  content: string;
}

/**
 * HomePage Component
 *
 * Main application component that manages the markdown editor interface.
 * Handles state management for markdown content, history, and user interactions.
 *
 * Features:
 * - Markdown editing with live preview
 * - Local storage persistence
 * - History management (up to 20 items)
 * - Theme switching (dark/light)
 * - Resizable panel layout
 * - Rename and delete history items
 */
export default function HomePage() {
  // State for current markdown content
  const [markdown, setMarkdown] = useState<string>("");

  // State for markdown history with titles
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // State to track if history panel is open
  const [isHistoryOpen, setIsHistoryOpen] = useState(true);

  // State for editing history item title
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState<string>("");

  // Theme management hook from next-themes
  const { theme, setTheme, resolvedTheme } = useTheme();

  // State to track if component is mounted (prevents hydration mismatch)
  const [mounted, setMounted] = useState(false);

  /**
   * Effect: Initialize application on first mount
   * - Loads saved history from localStorage
   * - Loads most recent document or default markdown
   * - Sets mounted state to true
   */
  useEffect(() => {
    setMounted(true);
    const savedHistory = localStorage.getItem(LOCAL_STORAGE_KEY);

    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory);

        // Migrate old format to new format if needed
        const migratedHistory = parsedHistory.map((item: any) => {
          if (typeof item === "string") {
            return {
              title: item.substring(0, 30).trim() + "...",
              content: item,
            };
          }
          return item;
        });

        setHistory(migratedHistory);

        // Load the most recent saved document
        if (migratedHistory.length > 0) {
          setMarkdown(migratedHistory[0].content);
        } else {
          setMarkdown(defaultMarkdown);
        }
      } catch (error) {
        console.error("Failed to parse saved history:", error);
        setMarkdown(defaultMarkdown);
      }
    } else {
      setMarkdown(defaultMarkdown);
    }
  }, []);

  /**
   * Handles saving the current markdown content
   * - Prevents saving empty documents
   * - Prevents duplicate entries in history
   * - Limits history to 20 most recent items
   * - Persists to localStorage
   */
  const handleSave = () => {
    if (!markdown.trim()) {
      alert("Cannot save empty content!");
      return;
    }

    // Create title from first line or first 30 characters
    const firstLine = markdown
      .split("\n")[0]
      .replace(/^#+\s*/, "")
      .trim();
    const title = firstLine.substring(0, 30) || "Untitled Document";

    // Remove duplicate if it exists and add current markdown to top
    const newHistory = [
      { title, content: markdown },
      ...history.filter((item) => item.content !== markdown),
    ];

    // Limit history to 20 items
    const limitedHistory = newHistory.slice(0, 20);

    setHistory(limitedHistory);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(limitedHistory));
    alert("Content saved to your browser!");
  };

  /**
   * Loads a document from history into the editor
   * @param markdownToLoad - The markdown content to load
   */
  const loadFromHistory = (markdownToLoad: string) => {
    setMarkdown(markdownToLoad);
  };

  /**
   * Deletes a history item
   * @param index - Index of the item to delete
   */
  const handleDeleteHistory = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this item?")) {
      const newHistory = history.filter((_, i) => i !== index);
      setHistory(newHistory);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newHistory));
    }
  };

  /**
   * Starts editing a history item title
   * @param index - Index of the item to edit
   */
  const handleStartEdit = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingIndex(index);
    setEditingTitle(history[index].title);
  };

  /**
   * Saves the edited title
   * @param index - Index of the item being edited
   */
  const handleSaveEdit = (index: number) => {
    if (editingTitle.trim()) {
      const newHistory = [...history];
      newHistory[index].title = editingTitle.trim();
      setHistory(newHistory);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newHistory));
    }
    setEditingIndex(null);
    setEditingTitle("");
  };

  /**
   * Cancels editing
   */
  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditingTitle("");
  };

  /**
   * Toggles between dark and light themes
   */
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Prevent rendering theme-dependent content until mounted
  if (!mounted) {
    return null;
  }

  return (
    <main className="app-container">
      {/* Resizable Panel Layout */}
      <PanelGroup direction="horizontal" className="flex-1">
        {/* Left Panel: Editor + History */}
        <Panel defaultSize={50} minSize={30}>
          <div className="left-column">
            {/* Markdown Editor */}
            <MarkdownEditor
              value={markdown}
              onChange={setMarkdown}
              onSave={handleSave}
              onToggleTheme={toggleTheme}
              currentTheme={resolvedTheme}
            />

            {/* History Section - Collapsible */}
            <div className="history-pane">
              <div
                className="history-header"
                onClick={() => setIsHistoryOpen(!isHistoryOpen)}
              >
                <h3>History</h3>
                {isHistoryOpen ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </div>
              {isHistoryOpen && (
                <>
                  {history.length > 0 ? (
                    <div className="history-list">
                      {history.map((item, index) => (
                        <div
                          key={index}
                          className="history-item"
                          onClick={() => loadFromHistory(item.content)}
                        >
                          {editingIndex === index ? (
                            <div
                              className="history-item-edit"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <input
                                type="text"
                                value={editingTitle}
                                onChange={(e) =>
                                  setEditingTitle(e.target.value)
                                }
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") handleSaveEdit(index);
                                  if (e.key === "Escape") handleCancelEdit();
                                }}
                                className="history-item-input"
                                autoFocus
                              />
                              <button
                                onClick={() => handleSaveEdit(index)}
                                className="history-item-btn history-item-btn-save"
                                title="Save"
                              >
                                ✓
                              </button>
                              <button
                                onClick={handleCancelEdit}
                                className="history-item-btn history-item-btn-cancel"
                                title="Cancel"
                              >
                                ✕
                              </button>
                            </div>
                          ) : (
                            <>
                              <span
                                className="history-item-title"
                                title={item.content.substring(0, 100)}
                              >
                                {item.title}
                              </span>
                              <div className="history-item-actions">
                                <button
                                  onClick={(e) => handleStartEdit(index, e)}
                                  className="history-item-btn"
                                  title="Rename"
                                >
                                  <Pencil className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={(e) => handleDeleteHistory(index, e)}
                                  className="history-item-btn history-item-btn-delete"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="history-empty">No saved history found.</p>
                  )}
                </>
              )}
            </div>
          </div>
        </Panel>

        {/* Resize Handle */}
        <PanelResizeHandle className="resize-handle" />

        {/* Right Panel: Preview */}
        <Panel defaultSize={50} minSize={30}>
          <MarkdownPreview markdown={markdown} />
        </Panel>
      </PanelGroup>
    </main>
  );
}
