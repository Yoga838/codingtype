# Design System — CodeType

**Version:** 1.1  
**Status:** Ready for Implementation  
**Product:** CodeType  
**Design Reference:** Monkeytype  
**Design Philosophy:** Minimalism, Readability, Precision.

---

# 1. Design Vision

CodeType harus terasa seperti Monkeytype yang dirancang khusus untuk programmer.

Antarmuka tidak boleh terlihat seperti IDE, dashboard admin, atau aplikasi belajar programming.

Pengalaman visual harus:
- Minimalis.
- Clean.
- Modern.
- Dark-first.
- Typography-focused.
- Nyaman untuk sesi typing panjang.
- Tidak memiliki elemen visual yang mengganggu konsentrasi.

## Core Design Principle

**The Code Is the Interface.**

Area typing merupakan elemen visual paling dominan. Semua elemen lain harus mendukung pengalaman mengetik, bukan bersaing mendapatkan perhatian pengguna.

---

# 2. Visual Identity

## Brand Identity

**Name:** CodeType

**Tagline:** Type Code. Build Speed. Master Precision.

**Brand Personality:**
- Technical.
- Minimalist.
- Developer-oriented.
- Modern.
- Focused.
- Calm.

## Logo Direction

Logo sederhana berupa wordmark `codetype`.

Karakteristik:
- Lowercase typography.
- Monospace-inspired.
- Tidak menggunakan ilustrasi kompleks.
- Dapat memiliki simbol cursor atau underscore sebagai identitas tambahan.

Logo harus tetap sederhana ketika digunakan dalam header kecil.

---

# 3. Color System

Gunakan warna netral sebagai fondasi utama.

## Default Theme — Dark

| Token | Hex | Usage |
|---|---|---|
| Background | #17191D | Main background |
| Surface | #202329 | Secondary surface |
| Surface Elevated | #282C34 | Popovers |
| Text Primary | #D1D5DB | Main text |
| Text Secondary | #858B98 | Secondary text |
| Text Muted | #646B78 | Disabled text |
| Untyped | #858B98 | Untyped code |
| Border | #30343D | Borders |
| Accent | #E5C76B | Active controls |
| Success | #A6E3A1 | Correct input |
| Error | #F38BA8 | Incorrect input |
| Cursor | #E5C76B | Typing cursor |

## Light Theme

| Token | Hex | Usage |
|---|---|---|
| Background | #F5F5F2 | Main background |
| Surface | #FFFFFF | Secondary surface |
| Surface Elevated | #ECEDE9 | Popovers |
| Text Primary | #30343B | Main text |
| Text Secondary | #686E77 | Secondary text |
| Text Muted | #9A9FA6 | Disabled text |
| Untyped | #686E77 | Untyped code |
| Cursor | #B18B32 | Typing cursor |
| Border | #E0E2DE | Borders |
| Accent | #B18B32 | Active controls |
| Success | #438B62 | Correct input |
| Error | #C23A52 | Incorrect input |

## Midnight Theme

| Token | Hex |
|---|---|
| Background | #0D1117 |
| Surface | #161B22 |
| Surface Elevated | #1F2630 |
| Text Primary | #C9D1D9 |
| Text Secondary / Untyped | #7D8590 |
| Text Muted | #545D68 |
| Border | #2A313C |
| Accent / Cursor | #7AA2F7 |
| Success | #9ECE6A |
| Error | #FF7B93 |

## Dracula Theme

| Token | Hex |
|---|---|
| Background | #282A36 |
| Surface | #21222C |
| Surface Elevated | #44475A |
| Text Primary | #F8F8F2 |
| Text Secondary / Untyped | #9AA0BC |
| Text Muted | #6272A4 |
| Border | #44475A |
| Accent / Cursor | #BD93F9 |
| Success | #50FA7B |
| Error | #FF6E6E |

## Theme Rules

- Dark menjadi default.
- Jangan menggunakan pure black sebagai default background.
- Hindari gradient dekoratif.
- Jangan menggunakan terlalu banyak accent color.
- Warna harus membantu pengguna memahami status karakter.

---

# 4. Typography

Typography adalah elemen desain paling penting.

## Primary Font

JetBrains Mono.

Fallback:
- Fira Code.
- IBM Plex Mono.
- Consolas.
- Monospace.

## Font Scale

| Element | Size | Weight |
|---|---|---|
| Logo | 20px | 600 |
| Navigation | 14px | 500 |
| Settings | 13px | 400 |
| Typing Text | 20px | 400 |
| Statistics Main | 32px | 500 |
| Statistics Label | 12px | 400 |
| Helper Text | 12px | 400 |

## Typing Typography

Default:
- Font size: 20px.
- Line height: 1.8.
- Font weight: 400.
- Letter spacing: normal.
- Font family: JetBrains Mono.

Typing font size harus dapat diubah pengguna.

Available sizes:
- Small: 16px.
- Medium: 20px.
- Large: 24px.
- Extra Large: 28px.

Jangan menggunakan bold font untuk seluruh kode karena dapat mengurangi keterbacaan.

---

# 5. Main Application Layout

## Layout Structure

Desktop viewport:

- Minimum recommended width: 1024px.
- Main content max width: 1100px.
- Centered layout.
- Horizontal padding: 32px.
- Header height: approximately 64px.

Application structure:

```text
┌──────────────────────────────────────────────┐
│                                              │
│  codetype            Theme  Settings  About  │
│                                              │
├──────────────────────────────────────────────┤
│                                              │
│  JavaScript   30s   Medium   Punc   Num      │
│                                              │
│                                              │
│                                              │
│         SYNTAX HIGHLIGHTED CODE               │
│                                              │
│         const user = await fetch(...)         │
│         if (user) {                           │
│             console.log(user);                │
│         }                                     │
│                                              │
│                                              │
│                                              │
├──────────────────────────────────────────────┤
│                                              │
│  esc: restart   ctrl+enter: new test   v1.1  │
│                                              │
└──────────────────────────────────────────────┘
```

The ASCII layout is a structural reference, not a literal implementation requirement.

---

# 6. Header Design

Header should remain subtle and compact.

## Left Section
- CodeType logo.
- Optional version indicator.

## Right Section
- Theme selector.
- Settings.
- About.

Design rules:
- No oversized navigation.
- Avoid large buttons.
- Use text-based navigation where possible.
- Icons should be small and consistent.
- Active selections use accent color.

---

# 7. Typing Configuration Bar

The configuration bar sits above the typing area.

Controls:

1. Language.
2. Time.
3. Difficulty.
4. Punctuation.
5. Numbers.

Design:

- Horizontal layout.
- Compact spacing.
- Muted inactive controls.
- Accent active controls.
- No heavy card backgrounds.
- Minimal borders.

Controls should be keyboard accessible.

When a test is running, configuration changes should be disabled or require resetting the current test.

---

# 8. Typing Area

## Primary Design Rule

The typing area must dominate the screen.

It should occupy the majority of the available content space.

Requirements:
- Large readable monospace text.
- Syntax highlighting.
- Visible cursor.
- Character-level feedback.
- Preserved indentation.
- Preserved newlines.
- Automatic scrolling.
- Smooth but subtle cursor movement.

## Character States

| State | Appearance |
|---|---|
| Untyped | Untyped token (single gray) |
| Correct | Syntax token color |
| Incorrect | Soft red background and underline |
| Active | Accent cursor |

Wrong spaces and newlines must also be visible (red block or `↵` marker).

Correctness feedback must take visual priority over syntax color when necessary.

Do not make incorrect characters difficult to distinguish.

## Syntax Highlighting Palette

Use a restrained syntax palette.

Suggested token colors:

| Token | Color |
|---|---|
| Keyword | #CBA6F7 |
| Function | #89B4FA |
| String | #A6E3A1 |
| Number | #FAB387 |
| Variable | #CDD6F4 |
| Operator | #89DCEB |
| Comment | #A6ADC8 |
| Class | #F9E2AF |
| Punctuation | #BAC2DE |

These colors are starting defaults for the dark theme. Shiki themes should be configured to maintain consistent contrast.

Other themes: Midnight reuses this palette, Light starts from Shiki `github-light`, and Dracula starts from Shiki `dracula` with comments overridden to #B0B8D1. Every typed token must stay distinct from the Untyped color.

## Cursor

- Thin vertical cursor.
- Accent color.
- Subtle blinking.
- No oversized block cursor.
- Cursor must remain visible during typing.

---

# 9. Result Screen

The result screen should preserve Monkeytype's minimalist visual language.

## Main Result

The primary metric is Code WPM.

Example:

```text
85

code wpm
```

This should be the most visually prominent result.

## Secondary Statistics

Display:
- Raw WPM.
- Accuracy.
- Consistency.
- Errors.
- Characters typed.

## Statistics Layout

Use a clean grid with minimal separators.

Avoid:
- Large colorful cards.
- Heavy shadows.
- Excessive borders.
- Decorative illustrations.

## Performance Graph

Graph requirements:
- Simple line chart.
- Thin stroke.
- Subtle grid.
- Minimal labels.
- No unnecessary gradients.
- Clearly indicate speed changes throughout the session.

## Result Actions

- Restart (same code, `Esc`).
- New test (new code, `Ctrl+Enter`).
- Change language.
- Open settings.

Restart should be the primary action.

---

# 10. Theme System

Initial themes:

## Dark
Default charcoal theme.

## Light
Soft off-white background with dark typography.

## Midnight
Deep blue-black background.

## Dracula
Dracula-inspired syntax and interface colors.

Theme requirements:
- Theme switching must be immediate.
- Syntax highlighting must adapt.
- Correct and incorrect states must remain readable.
- Theme preference persists in LocalStorage.

---

# 11. Interactive Components

## Language Selector

- Compact dropdown.
- Searchable language list.
- Active language indicator.
- Keyboard navigation.

## Time Selector

Options:
- 15s.
- 30s.
- 60s.
- 120s.
- Custom (P1).

## Difficulty Selector

Options:
- Easy.
- Medium.
- Hard.
- Expert.

## Settings Panel

Settings:
- Font size.
- Theme.
- Sound (P1).
- Punctuation.
- Numbers.
- Cursor style (P1).
- Smooth scrolling (P1).

Settings panel should be a lightweight popover or modal, not a separate dashboard.

---

# 12. Motion & Animation

Animations should be subtle and functional.

| Interaction | Animation |
|---|---|
| Theme switch | 150ms |
| Dropdown open | 120ms |
| Cursor blink | 500ms cycle |
| Result appearance | 200ms |
| Button hover | 120ms |

Rules:
- No excessive motion.
- No bouncing elements.
- No animated backgrounds.
- No distracting particle effects.
- Respect reduced-motion preferences.

Typing must never wait for an animation to finish.

---

# 13. Responsive Design

## Desktop

Primary target.

- Full horizontal configuration bar.
- Large typing area.
- Centered layout.
- Full statistics display.

## Tablet

- Reduced horizontal padding.
- Compact header.
- Smaller typing font.
- Configuration controls may wrap.

## Mobile

- Simplified header.
- Stacked configuration controls.
- Reduced typing font.
- Touch-friendly settings.
- Support mobile keyboard input where practical.

Desktop keyboard experience remains the primary product priority.

---

# 14. Accessibility

- Keyboard navigation.
- `Shift+Tab` leaves the typing area, so capturing `Tab` does not trap focus.
- Visible focus states.
- Sufficient contrast.
- No color-only status indication.
- Adjustable typography.
- Reduced motion support.
- Semantic HTML.
- Screen reader labels for controls.

---

# 15. Component Design Guidelines

All components must follow a shared design language.

| Component | Design |
|---|---|
| Button | Minimal, subtle hover |
| Dropdown | Dark elevated surface |
| Toggle | Compact |
| Tooltip | Small, muted |
| Modal | Minimal surface |
| Input | Simple border |
| Graph | Thin line |
| Navigation | Text-based |
| Icon | Lucide, consistent stroke |

Use reusable design tokens instead of hardcoding colors throughout components.

---

# 16. Design Anti-Patterns

Strictly avoid:

1. IDE-like sidebars.
2. File explorers.
3. Terminal panels.
4. Code execution buttons.
5. Large dashboard cards.
6. Excessive gradients.
7. Glassmorphism.
8. Heavy shadows.
9. Overly rounded UI.
10. Unnecessary illustrations.
11. Excessive animations.
12. Large marketing-style hero sections.

CodeType is a typing application, not a SaaS dashboard.

---

# 17. Design Acceptance Criteria

The design is considered complete when:

- Main interface follows minimalist Monkeytype-inspired layout.
- Typing area is the dominant visual element.
- Syntax highlighting is readable.
- Character states are distinguishable.
- Cursor position is clear.
- Theme switching works consistently.
- Result screen is visually clean.
- Layout works on desktop, tablet, and mobile.
- All components use shared design tokens.
- No unnecessary visual elements interfere with typing.

---

# 18. Final Design Direction

**CodeType should look and feel like Monkeytype, with the visual richness of syntax-highlighted source code.**

The application should not compete with code editors.

It should provide one focused experience:

Open. Select a language. Type. Improve.

**End of Design System — CodeType v1.1**