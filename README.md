# Inject AI — AI Engineering Lab

> Inject Intelligence Into Software.

A production-grade personal AI engineering website built with Next.js 15, Fumadocs, and TailwindCSS v4.

## Tech Stack

- **Framework**: Next.js 15 App Router
- **Language**: TypeScript (Strict)
- **Content**: Fumadocs + MDX
- **Styling**: TailwindCSS v4 + Shadcn UI
- **Animation**: Framer Motion
- **Icons**: Lucide Icons
- **Theme**: next-themes

## Architecture

```
src/
├── app/           # Next.js App Router pages
├── components/    # UI components
│   ├── home/      # Homepage sections
│   ├── layout/    # Navigation & Footer
│   ├── shared/    # Shared providers
│   └── ui/        # Design system primitives
├── content/       # MDX content files
│   ├── research/  # Research articles
│   ├── experiments/ # Lab experiments
│   ├── projects/  # Open source projects
│   └── knowledge/ # Knowledge base entries
├── lib/           # Utilities & data layer
└── types/         # TypeScript type definitions
```

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

One-click deployment to Vercel:

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new)
