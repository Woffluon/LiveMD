# LiveMD

  **A modern, real-time Markdown editor with live preview**

  [![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
  [![Next.js](https://img.shields.io/badge/Next.js-15.2-black?logo=next.js)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)

  [Demo](#) · [Features](#-features) · [Installation](#-installation) · [Documentation](DEVELOPMENT.md)
</div>

---

## 📖 About

LiveMD is a sleek, powerful Markdown editor designed for modern web browsers. Write in Markdown on the left, see your beautifully rendered content on the right—all in real-time. With theme support, resizable panels, and persistent storage, LiveMD offers a seamless writing experience for developers, writers, and content creators.

**Built with cutting-edge web technologies**, LiveMD combines the simplicity of Markdown with the power of React, providing an intuitive interface that adapts to your workflow.

---

## ✨ Features

<div align="center">
  <table>
    <tr>
      <td align="center">📝</td>
      <td><strong>Live Preview</strong><br/>Instant rendering as you type</td>
      <td align="center">🎨</td>
      <td><strong>Dark/Light Theme</strong><br/>Easy on your eyes, day or night</td>
    </tr>
    <tr>
      <td align="center">💾</td>
      <td><strong>Auto-Save</strong><br/>Browser storage keeps your work safe</td>
      <td align="center">📚</td>
      <td><strong>History Manager</strong><br/>Access past documents anytime</td>
    </tr>
    <tr>
      <td align="center">🔍</td>
      <td><strong>Syntax Highlighting</strong><br/>Beautiful code blocks</td>
      <td align="center">📐</td>
      <td><strong>Resizable Panels</strong><br/>Customize your workspace</td>
    </tr>
    <tr>
      <td align="center">🌐</td>
      <td><strong>GitHub Flavored Markdown</strong><br/>Tables, task lists, and more</td>
      <td align="center">📱</td>
      <td><strong>Responsive Design</strong><br/>Works on all devices</td>
    </tr>
  </table>
</div>

---

## 🚀 Installation

### Quick Start

```bash
# Clone the repository
git clone https://github.com/Woffluon/LiveMD
cd livemd

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser and start writing!

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

---

## 🎯 Usage

### Writing Markdown

Simply type in the **Markdown** panel on the left. Your content appears instantly in the **Preview** panel on the right.

### Saving Documents

Click the **Save** button to store your document. It will appear in the **History** section below the editor.

### Managing History

- **Load**: Click any history item to load it
- **Rename**: Click the pencil icon to rename
- **Delete**: Click the trash icon to remove

### Switching Themes

Use the theme toggle button (☀️/🌙) in the header to switch between light and dark modes.

### Adjusting Layout

Drag the divider between panels to resize them according to your preference.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|-----------|---------|
| **Next.js 15** | React framework with App Router |
| **React 19** | UI library |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Styling framework |
| **react-markdown** | Markdown rendering |
| **react-syntax-highlighter** | Code syntax highlighting |
| **next-themes** | Theme management |
| **Geist Font** | Modern typography |

---

## 🎨 Customization

LiveMD is highly customizable. Modify theme colors in `app/globals.css`:

```css
:root {
  --background-color: #fafafa;
  --text-color: #2c3e50;
  --button-bg: #6366f1;
  /* ... more variables */
}
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Icons by [Streamline](https://streamlinehq.com)
- Fonts by [Vercel](https://vercel.com/font)
- Inspiration from modern Markdown editors

---

<div align="center">
  <p>Made with ❤️ by the LiveMD team</p>
  <p>
    <a href="https://github.com/Woffluon/LiveMD">⭐ Star us on GitHub</a> ·
    <a href="https://github.com/Woffluon/LiveMD/issues">🐛 Report Bug</a> ·
    <a href="https://github.com/Woffluon/LiveMD/issues">💡 Request Feature</a>
  </p>
</div>
