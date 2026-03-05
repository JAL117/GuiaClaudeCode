# GuiaClaudeCode

## Project Overview
Interactive visual guide for Claude Code operation modes (Single Session, Sub-Agents, Agent Teams). Built with React + Vite + TypeScript.

## Tech Stack
- React 19 + TypeScript
- Vite (build tool)
- CSS Modules for styling
- SVG diagrams (inline React components)

## Project Structure
```
src/
  components/       # React components
    diagrams/       # SVG diagram components
    ui/             # Reusable UI components (Section, Tag, TokenBar)
    ClaudeCodeModes.tsx  # Main page component
  data/             # Static data (modes configuration)
  styles/           # CSS modules and global styles
  App.tsx           # Root component
  main.tsx          # Entry point
```

## Conventions
- Language: TypeScript strict mode
- Components: Named exports, PascalCase filenames
- Styles: CSS Modules (*.module.css), no inline styles
- Data: Separated from components in src/data/
- Imports: Use @/ alias for src/

## Commands
- `npm run dev` - Start dev server
- `npm run build` - Production build
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Run Prettier
