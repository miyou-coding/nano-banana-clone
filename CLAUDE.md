# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 15 application showcasing "Nano Banana" - an AI image editing landing page. It's built with the App Router, React Server Components, TypeScript, Tailwind CSS, and shadcn/ui components.

## Development Commands

### Running the Development Server
```bash
bun dev
# or
npm run dev
```
The dev server runs on `0.0.0.0` with Turbopack enabled for faster builds.

### Building for Production
```bash
bun run build
# or
npm run build
```

### Starting Production Server
```bash
bun start
# or
npm start
```

### Linting
```bash
bun run lint
# or
npm run lint
```
This runs TypeScript type checking (`tsc --noEmit`) followed by Next.js ESLint.

### Formatting
```bash
bun run format
# or
npm run format
```
Uses Biome for code formatting with double quotes and space indentation.

## Architecture

### Tech Stack
- **Framework**: Next.js 15.3.2 with App Router
- **Runtime**: Bun (preferred) or npm
- **Styling**: Tailwind CSS with custom configuration
- **UI Components**: shadcn/ui (New York style) with Radix UI primitives
- **Icons**: Lucide React
- **Linting/Formatting**: Biome + ESLint
- **Deployment**: Configured for Netlify

### Project Structure
- **`src/app/`**: Next.js App Router pages and layouts
  - `page.tsx`: Main landing page with all sections (hero, features, showcase, FAQ)
  - `layout.tsx`: Root layout with Geist fonts and same-runtime script
  - `ClientBody.tsx`: Client component wrapper to handle hydration class management
  - `globals.css`: Global styles and Tailwind directives
- **`src/components/ui/`**: shadcn/ui components (Button, Card, Badge, Accordion, DropdownMenu)
- **`src/lib/utils.ts`**: Utility functions (cn helper for class merging)

### Key Configuration Files
- **`components.json`**: shadcn/ui configuration with path aliases and New York style
- **`biome.json`**: Biome linter/formatter config with accessibility rules disabled
- **`next.config.js`**: Next.js config with image optimization disabled and allowed domains for external images
- **`tsconfig.json`**: TypeScript config with `@/*` path alias and custom JSX import source (`same-runtime/dist`)
- **`netlify.toml`**: Netlify deployment configuration

### Important Details

**Path Aliases**: The project uses `@/*` to reference `src/*` files. Always use these aliases when importing:
```typescript
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
```

**same-runtime Integration**: This project uses `same-runtime` for JSX transformation. The runtime is loaded via CDN in the layout head, and TypeScript is configured with `jsxImportSource: "same-runtime/dist"`.

**Image Handling**:
- Image optimization is disabled (`unoptimized: true`)
- Allowed domains: `source.unsplash.com`, `images.unsplash.com`, `ext.same-assets.com`, `ugc.same-assets.com`
- Remote patterns are configured in `next.config.js`

**Client/Server Components**:
- Most components are Server Components by default
- `ClientBody.tsx` is a Client Component (uses `"use client"`) to handle hydration
- Add `"use client"` directive when using hooks or browser APIs

**Styling Approach**:
- Tailwind utility classes throughout
- CSS variables for theming (zinc base color)
- Gradient backgrounds and animations for visual appeal
- Responsive design with mobile-first breakpoints

**Biome Configuration**:
- Accessibility rules are disabled for rapid prototyping
- `noUnusedVariables` is disabled
- Double quotes enforced
- Organizes imports automatically

## Development Notes

- The application is a single-page landing page with no routing beyond the root
- All content is in `src/app/page.tsx` - this is the main file to edit for content changes
- UI components follow shadcn/ui patterns and can be added via `npx shadcn@latest add [component]`
- The project uses Bun as the preferred package manager (note `bun.lock` file)
