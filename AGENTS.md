# Inject AI — Project Guide

## Project Type
Next.js 16 App Router project with TypeScript strict mode.

## Tech Stack
- Next.js 16, React 19, TailwindCSS v4
- Fumadocs MDX for content management
- Framer Motion for animations
- next-themes for dark/light mode
- Lucide Icons

## Key Conventions
- Server Components by default, `'use client'` only when needed
- Content lives in `src/content/` as MDX files with frontmatter
- Run `npm run postinstall` (or `npx fumadocs-mdx`) after changing content
- All text content in English
- Dark mode first design

## Directory Structure
- `src/app/` — Next.js App Router pages
- `src/components/` — React components organized by feature
- `src/content/` — MDX content files
- `src/lib/` — Utilities, constants, data layer
- `src/types/` — TypeScript type definitions
