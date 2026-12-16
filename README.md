# SHIVA MEDICAL STORE

The original medicine carousel and drawer-based information site remain in `index.html`. A React search-and-filter panel is mounted below the animated hero; matching medicine cards are not rendered in the lower section. The header includes a persistent dark/light theme toggle, and a premium Manrope typeface is used throughout, with medium-weight copy and bold display text and controls.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

This project uses Vite, React, TypeScript, Tailwind CSS v4 and shadcn conventions. The `@` alias points to `src/`; shadcn UI components belong in `src/components/ui/` and are imported as `@/components/ui/...`. `components.json` records the aliases and Tailwind stylesheet path.
