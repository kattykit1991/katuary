# 👻 KATUARY 💜

**Your Cozy Personal Workspace**

> One cozy place for all your chaos.
>
> A personal, cozy and modular desktop workspace for organizing ideas, projects, tasks and creative worlds.

---

## ✨ About

**KATUARY** is my personal desktop application for macOS and part of my **KATCODED** development universe.

I build KATUARY around my own needs and plan a locally installable macOS build for my own use. This app has no public release planned. Any future public base version would be a separate project.

KATUARY is designed to grow into a personal organization and command center, with features such as:

- A customizable dashboard with widgets.
- Personal spaces for different interests and projects.
- An independent personal calendar, tasks, notes and quick capture for spontaneous ideas.
- Project management and roadmaps.
- Integration with existing local development tools.
- Creative spaces and selected integration with independent worldbuilding tools.
- A private management interface for selected content published on [katcoded.de](https://katcoded.de).
- A small mobile companion and optional, permission-controlled AI integration.
- A separate, encrypted local-only vault for confidential files (planned; not available yet).

These are long-term product goals, not a list of already completed features.

KATUARY is also a personal learning project. I'm developing it primarily myself to strengthen my software engineering skills through practical experience.

---

## 🛠️ Tech

- **Tauri 2** — Desktop application framework
- **React 19** — User interface
- **TypeScript** — Frontend development
- **Vite** — Frontend development and build tooling
- **CSS** — Styling
- **Rust / Cargo** — Tauri's native application foundation
- **npm** — Package management

The KATCODED CUTE_COZY design system, PixelKat and the Tiny Chaos Crew form the visual foundation. My local app builds can include the full CUTE_COZY library. The library, private assets and personal data stay outside the public GitHub repository.

---

## 🚀 Run locally

### Prerequisites

- Node.js and npm
- Rust and Cargo
- macOS development tools (Xcode Command Line Tools)

### Start the application

Open a terminal in the KATUARY project directory.

Install dependencies:

```bash
npm install
```

Start the desktop application in development mode:

```bash
npm run tauri dev
```

Tauri launches the development server and opens the native application window.

---

## 📍 Status

**In development · Desktop foundation**

The macOS development app has a header, a collapsible sidebar and a central workspace with eleven sections. It opens on the dashboard and restores the previous window size, window position and sidebar state across restarts.

The CUTE_COZY interface includes an interactive Dingsies board. Notes can be created, edited, marked as important, deleted and moved freely. Notes are currently held in memory. Local SQLite storage is the next planned step.

---

## 👩‍💻 Developer

Built by **Kat**. 👻💜

Part of the **KATCODED** development universe.

Website: [katcoded.de](https://katcoded.de)

---

> 👻 Part of **KAT · DEV TOOLS** · katcoded.de
>
> See `dev-tools/DEV_TOOLS_README.md` for information about this toolkit.
