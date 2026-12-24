# Implementation Plan — CodeType

**Version:** 1.1  
**Status:** Ready for Development  
**Based on:** PRD v1.1 + Design System v1.1  
**Project Type:** Frontend Web Application

---

# 1. Development Strategy

## 1.1 Objective

Membangun CodeType sebagai programming typing test application dengan pengalaman yang menyerupai Monkeytype.

Implementasi harus mengutamakan:

1. Typing engine accuracy.
2. Input responsiveness.
3. Random code generation.
4. Syntax highlighting.
5. Accurate statistics.
6. Consistent UI/UX.

## 1.2 Development Principles

- Build incrementally.
- Keep modules independent.
- Avoid unnecessary dependencies.
- Prioritize working functionality over decorative UI.
- Write reusable components.
- Test core logic before integrating UI.
- Avoid premature backend implementation.
- Never sacrifice typing responsiveness for visual effects.

## 1.3 Implementation Order

Development must follow this order:

1. Project initialization.
2. Design system foundation.
3. Core typing engine.
4. Timer engine.
5. Statistics engine.
6. Code generation engine.
7. Syntax highlighting.
8. Main application integration.
9. Result screen.
10. Persistence.
11. Additional language generators.
12. Testing and optimization.

Do not start implementing all language generators before the core typing engine is stable.

---

# 2. Technology Setup

## 2.1 Required Stack

| Technology | Purpose |
|---|---|
| React | UI framework |
| TypeScript | Type safety |
| Vite | Development and build |
| Tailwind CSS | Styling |
| Shiki | Syntax highlighting |
| Recharts | Statistics graph |
| Lucide React | Icons |

## 2.2 Project Initialization

Create a React + TypeScript project using Vite.

Configure:
- TypeScript strict mode.
- Tailwind CSS.
- ESLint.
- Prettier.
- Path aliases.
- Environment-independent frontend architecture.

Initial scripts:

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm run lint`
- `npm run typecheck`

## 2.3 Dependency Rules

- Avoid adding libraries without a clear requirement.
- Do not add a backend framework.
- Do not add a database.
- Do not use AI APIs for code generation.
- Keep Shiki language bundles optimized.
- Avoid unnecessary runtime dependencies.

---

# 3. Application Architecture

## 3.1 Folder Structure

```text
codetype/
├── public/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   └── providers.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   ├── typing/
│   │   │   ├── TypingArea.tsx
│   │   │   ├── TypingCursor.tsx
│   │   │   └── Character.tsx
│   │   ├── controls/
│   │   │   ├── LanguageSelector.tsx
│   │   │   ├── TimeSelector.tsx
│   │   │   ├── DifficultySelector.tsx
│   │   │   └── SettingsPanel.tsx
│   │   ├── results/
│   │   │   ├── ResultScreen.tsx
│   │   │   ├── StatisticsPanel.tsx
│   │   │   └── TypingGraph.tsx
│   │   └── ui/
│   ├── engines/
│   │   ├── typingEngine.ts
│   │   ├── timerEngine.ts
│   │   ├── statisticsEngine.ts
│   │   ├── codeGenerator.ts
│   │   └── syntaxEngine.ts
│   ├── generators/
│   │   ├── shared/
│   │   ├── javascript/
│   │   ├── typescript/
│   │   ├── python/
│   │   ├── php/
│   │   ├── java/
│   │   ├── c/
│   │   ├── cpp/
│   │   ├── csharp/
│   │   ├── go/
│   │   ├── rust/
│   │   ├── html/
│   │   ├── css/
│   │   ├── sql/
│   │   ├── ruby/
│   │   └── kotlin/
│   ├── hooks/
│   ├── stores/
│   ├── storage/
│   ├── themes/
│   ├── types/
│   ├── utils/
│   ├── styles/
│   └── main.tsx
├── tests/
│   ├── unit/
│   ├── integration/
│   └── fixtures/
├── package.json
└── vite.config.ts
```

Folder names can be adjusted when implementation requires it, but responsibilities must remain separated.

---

# 4. Phase 1 — Project Foundation

**Goal:** Establish a stable application foundation.

## Tasks

- Initialize React + TypeScript + Vite.
- Install and configure Tailwind CSS.
- Configure Lucide icons.
- Configure Shiki.
- Configure Recharts.
- Establish global CSS variables.
- Configure typography.
- Implement responsive page container.
- Create initial dark theme.
- Create shared UI components.

## Components

- App shell.
- Header.
- Footer.
- Theme provider.
- Language selector placeholder.
- Configuration bar placeholder.

## Acceptance Criteria

- Application runs successfully.
- Production build succeeds.
- TypeScript strict mode passes.
- Dark theme is applied.
- Responsive base layout works.
- Shared design tokens are available.

---

# 5. Phase 2 — Typing Engine

**Priority: Critical**

**Goal:** Implement accurate character-level typing.

This is the most important module in CodeType.

## 5.1 Core Input Model

Create a typing state model:

```ts
interface TypingState {
  target: string;
  input: string;
  cursor: number;
  errors: number;
  totalKeystrokes: number;
  correctKeystrokes: number;
  started: boolean;
  completed: boolean;
}
```

The engine must operate independently of React rendering.

## 5.2 Input Handling

Implement:
- Character insertion.
- Backspace.
- Tab insertion.
- Newline insertion with auto-indent.
- Space handling.
- Symbol handling.
- Cursor position tracking.
- Incorrect character detection.

## 5.3 Character Validation

Compare each typed character against the target character at the same position.

Example:

```ts
function validateCharacter(
  target: string,
  input: string,
  index: number
): boolean {
  return target[index] === input[index];
}
```

Validation must preserve:
- Spaces.
- Tabs.
- Newlines.
- Punctuation.
- Case sensitivity.

Do not trim or normalize code content.

## 5.4 Backspace Behavior

Backspace should:
- Remove the previous character.
- Move cursor backward.
- Update correctness.
- Recalculate error count.

Errors must represent the current input state, not permanently accumulate every historical typo. Keystroke counters never decrease, so corrected typos still lower accuracy.

At the start of a line, Backspace skips the auto-indent and removes the previous newline.

### Auto-indent

After a correct Enter, insert the next line's leading whitespace (spaces or tabs) automatically. These characters do not count toward statistics. A Tab pressed right after auto-indent is ignored.

## 5.5 Input Architecture

Use a hidden textarea or equivalent keyboard capture mechanism.

The visible typing surface must be custom rendered.

Requirements:
- Prevent browser shortcuts only when necessary.
- Preserve browser usability.
- Handle composition and mobile input gracefully.
- Prevent Tab from moving focus; keep Shift+Tab as the way out.
- `Esc` closes an open popover, otherwise restarts the same code. `Ctrl+Enter` / `Cmd+Enter` starts a new test.
- Avoid duplicate key event processing.
- Avoid full syntax re-tokenization on every keystroke.

## 5.6 Acceptance Criteria

- Every character is validated correctly.
- Backspace works.
- Tab works.
- Enter works.
- Auto-indent works with spaces and tabs, including Backspace across lines.
- Cursor remains synchronized.
- No character is duplicated.
- No input is lost.
- Input feels instantaneous.

---

# 6. Phase 3 — Timer Engine

**Goal:** Build a reliable typing timer.

## Requirements

- Timer starts on the first valid typing interaction.
- Countdown follows configured duration.
- Timer ends automatically at zero.
- Timer cannot become negative.
- Reset returns timer to initial duration.
- Completion triggers result calculation exactly once.

Use a monotonic time source such as performance.now() for elapsed-time measurement.

Do not rely solely on decrementing a counter using setInterval because browser throttling can cause timing inaccuracies.

## Acceptance Criteria

- Timer starts correctly.
- Timer ends correctly.
- Pausing or backgrounding does not corrupt elapsed time.
- Result is triggered once.
- Restart creates a fresh session.

---

# 7. Phase 4 — Statistics Engine

**Goal:** Calculate typing performance.

## Metrics

- Net Code WPM.
- Raw WPM.
- Accuracy.
- Errors.
- Correct characters.
- Total characters.
- Consistency.

## Formula

Net WPM:

```ts
(correctCharacters / 5) / elapsedMinutes
```

Raw WPM:

```ts
(totalKeystrokes / 5) / elapsedMinutes
```

Accuracy:

```ts
(correctKeystrokes / totalKeystrokes) * 100
```

Handle zero-character and zero-duration cases safely.

## Consistency

- Collect typing speed samples over regular intervals.
- Calculate variability of speed.
- Convert variability into a bounded percentage.
- Handle sessions with insufficient samples.
- Avoid presenting consistency as an absolute measure of typing ability.

## Acceptance Criteria

- Statistics match predefined test fixtures.
- Backspace changes current statistics correctly.
- Zero-input test does not produce NaN or Infinity.
- Final results remain stable after completion.

---

# 8. Phase 5 — Code Generator

**Goal:** Generate randomized programming source code.

## 8.1 Generator Architecture

Use a shared generator interface:

```ts
interface CodeGenerator {
  generate(options: {
    difficulty: Difficulty;
    punctuation: boolean;
    numbers: boolean;
    minLength: number;
  }): string;
}
```

Each language must implement its own generator.

## 8.2 Generation Strategy

Use a hybrid approach:

- Language-specific grammar.
- Reusable templates.
- Randomized identifiers.
- Randomized values.
- Randomized expressions.
- Structural combinations.

Avoid naive string replacement that produces invalid or unnatural syntax.

## 8.3 Development Order

Implement languages incrementally:

1. JavaScript.
2. TypeScript.
3. Python.
4. PHP.
5. HTML.
6. CSS.
7. SQL.
8. Java.
9. C.
10. C++.
11. C#.
12. Go.
13. Rust.
14. Ruby.
15. Kotlin.

## 8.4 Difficulty

Every generator must support:
- Easy.
- Medium.
- Hard.
- Expert.

Difficulty should change actual structural complexity.

## 8.5 Generation Rules

- Preserve syntax consistency.
- Avoid excessive repetition.
- Produce readable code.
- Punctuation off: reduce optional symbols, keep those required for valid syntax.
- Numbers off: no numeric literals.
- Generate sufficient text for the selected test duration.
- Avoid requiring compilation or external API calls.

Where feasible, use parser or formatter-based validation in development tests. Runtime generation must remain lightweight and offline.

## Acceptance Criteria

- Each language generates content.
- Content varies between sessions.
- Difficulty changes content complexity.
- No empty output.
- No infinite generation loops.
- Generator output has appropriate length.

---

# 9. Phase 6 — Syntax Highlighting

**Goal:** Render code using language-specific syntax colors.

## Tasks

- Integrate Shiki.
- Configure supported languages.
- Configure default theme.
- Implement token rendering.
- Preserve source positions.
- Overlay character validation states.
- Implement cursor rendering.

## Critical Architecture Rule

Syntax highlighting and typing validation must be separate systems.

Pipeline:

```text
Generated Source Code
        |
        v
   Syntax Engine
        |
        v
   Syntax Tokens
        |
        v
  Character Renderer
        |
        v
  Correctness Overlay
        |
        v
   Visible Typing UI
```

Syntax tokenization should happen when target code changes, not on every character typed.

## Acceptance Criteria

- All supported languages render correctly.
- Character positions match source positions.
- Newlines and indentation remain intact.
- Correctness styling overrides syntax colors when necessary.
- Typing remains responsive.

---

# 10. Phase 7 — Main UI Integration

**Goal:** Connect all core engines to the application interface.

## Components

- Header.
- Language selector.
- Time selector.
- Difficulty selector.
- Punctuation toggle.
- Numbers toggle.
- Typing area.
- Timer display.
- Statistics display.
- Restart controls.

## Interaction Flow

```text
Configuration
     |
     v
Generate Code
     |
     v
Render Syntax
     |
     v
Wait For Input
     |
     v
Start Timer
     |
     v
Validate Input
     |
     v
Update Statistics
     |
     v
Test Completed?
     |
   Yes
     |
     v
Show Results
```

## Acceptance Criteria

- Settings correctly affect generation.
- Language selection updates syntax.
- Restart repeats the same code; New test generates new code.
- Configuration cannot unexpectedly change during an active session.
- UI remains synchronized with engine state.

---

# 11. Phase 8 — Result Screen

**Goal:** Display typing performance.

## Tasks

- Create result layout.
- Display Net WPM.
- Display Raw WPM.
- Display Accuracy.
- Display Errors.
- Display Consistency.
- Display typing graph.
- Add restart action.
- Add new test action.

## Acceptance Criteria

- All metrics are correct.
- Graph uses recorded session data.
- Restart resets the session.
- New test generates fresh code.

---

# 12. Phase 9 — Local Persistence

**Goal:** Persist user preferences and personal records.

## Storage Modules

- settingsStorage.
- historyStorage (P1).
- personalBestStorage (P1).

## Data

Settings:
- Language.
- Duration.
- Difficulty.
- Theme.
- Font size.
- Punctuation.
- Numbers.

History (P1):
- Date.
- Language.
- Difficulty.
- WPM.
- Accuracy.
- Consistency.
- Errors.

## Acceptance Criteria

- Settings survive page refresh.
- Invalid stored data is handled safely.
- (P1) History is bounded to avoid unlimited storage growth.
- (P1) Personal best is updated correctly.

---

# 13. Phase 10 — Additional Language Generators

Implement all remaining language generators.

Each generator must:
- Follow its language syntax.
- Have its own templates.
- Support all difficulty levels.
- Support punctuation configuration.
- Support number configuration.
- Produce sufficient content.

All generators must use the same shared interface.

Do not implement language-specific input handling.

---

# 14. Phase 11 — Testing & Optimization

## Unit Tests

Test:
- Character validation.
- Backspace.
- Tab.
- Newline.
- Error calculations.
- WPM.
- Accuracy.
- Timer.
- Code generation.
- Storage.

## Integration Tests

Test:
- Language selection to generation.
- Generation to syntax rendering.
- Input to validation.
- Timer to result screen.
- Restart workflow.
- Settings persistence.

## Browser Tests

Verify:
- Chrome.
- Edge.
- Firefox.

## Performance Tests

Check:
- Long code snippets.
- Rapid keyboard input.
- Frequent backspace.
- Large syntax token counts.
- Theme switching.
- Multiple consecutive tests.

## Critical Performance Rule

Typing input must not wait for Shiki processing, graph rendering, or persistence operations.

Keep the typing engine isolated from expensive presentation updates.

---

# 15. Development Milestones

| Milestone | Deliverable |
|---|---|
| M1 | Project foundation |
| M2 | Working typing engine |
| M3 | Timer and statistics |
| M4 | JavaScript generator |
| M5 | Syntax highlighting |
| M6 | Integrated typing interface |
| M7 | Result screen |
| M8 | Local persistence |
| M9 | All 15 languages |
| M10 | Testing and optimization |

A milestone must pass its acceptance criteria before proceeding.

---

# 16. Agent Execution Rules

These instructions apply to OpenCode and other coding agents working on CodeType.

## General Rules

1. Read prd.md before implementation.
2. Read design.md before modifying UI.
3. Follow this implementation plan.
4. Do not skip milestones.
5. Do not implement out-of-scope features.
6. Do not introduce backend dependencies.
7. Do not use AI APIs for runtime code generation.
8. Keep TypeScript strict.
9. Keep core engines independently testable.
10. Update project documentation when architecture changes.

## Coding Rules

- Use small, focused modules.
- Avoid giant components.
- Avoid duplicated logic.
- Use shared types.
- Prefer pure functions for calculation logic.
- Use deterministic tests.
- Handle edge cases.
- Avoid unnecessary abstractions.

## Workflow

Before implementing a milestone:

1. Inspect existing project structure.
2. Identify required files.
3. Identify dependencies.
4. Implement the milestone.
5. Run relevant tests.
6. Run typecheck.
7. Run production build.
8. Report completed work and remaining issues.

Do not claim a milestone is complete if its acceptance criteria have not been verified.

---

# 17. Definition of Done

CodeType MVP is complete when:

- All P0 requirements from PRD are implemented.
- All design requirements from design.md are satisfied.
- All 15 languages are supported.
- Random generation works offline.
- Typing engine is accurate.
- Statistics are verified.
- Result screen works.
- Settings persist.
- Production build succeeds.
- Core tests pass.
- No critical typing performance issues remain.

---

# 18. Final Development Directive

Build CodeType as a focused programming typing test application.

Do not turn it into an IDE, educational platform, SaaS dashboard, or code execution environment.

The most important part of this product is the typing experience.

**If a feature makes typing slower, less accurate, or more distracting, it should not be prioritized.**

Build the smallest reliable system first, then expand.

**End of Implementation Plan — CodeType v1.1**