# codetype

Minimalist, offline-capable programming typing test inspired by Monkeytype.

## Features

- **15 Languages**: JavaScript, TypeScript, Python, PHP, Java, C, C++, C#, Go, Rust, HTML, CSS, SQL, Ruby, Kotlin
- **2 Test Modes**:
  - **Time**: `15s`, `30s`, `60s`, `120s`
  - **Words**: `10`, `25`, `50`, `100`, or `custom` (`1–500` code tokens)
- **4 Difficulty Tiers**: `easy`, `medium`, `hard`, `expert`, plus `punctuation` & `numbers` toggles
- **4 Themes**: `dark`, `light`, `midnight`, `dracula` with Shiki syntax highlighting
- **Smart Code Typing Engine**: auto-indent on `Enter`, immediate `Tab` guard after auto-indent, `Backspace` skips auto-indent and deletes the previous newline
- **Results & Persistence**: Net/Raw WPM, accuracy, consistency, error count, WPM timeline chart, and `localStorage` personal bests

## Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Esc` | Close modal/dropdown or restart same code |
| `Ctrl + Enter` / `Cmd + Enter` | Start new random test |
| `Shift + Tab` | Leave typing area |

## Development

```bash
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Typecheck and build production bundle to `dist/`
- `npm test` — Run unit tests (`node --test`)
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run lint` — Run ESLint

## Deploy

Ready for static hosting (Vercel, Netlify, Cloudflare Pages):
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
