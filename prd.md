# PRD — CodeType
**Version:** 1.1  
**Status:** Ready for Development  
**Product Type:** Web Application  
**Working Title:** CodeType  
**Tagline:** Type Code. Build Speed. Master Precision.

---

## 1. Product Overview

### 1.1 Background

Monkeytype merupakan typing test platform yang memungkinkan pengguna melatih kecepatan dan akurasi mengetik menggunakan teks biasa.

CodeType mengadopsi konsep dan pengalaman Monkeytype, tetapi mengganti konten typing dari bahasa manusia menjadi bahasa pemrograman.

Pengguna akan mengetik potongan source code yang dihasilkan secara random berdasarkan bahasa pemrograman, tingkat kesulitan, dan konfigurasi test.

CodeType bukan IDE, coding simulator, atau platform pembelajaran programming.

Fokus utama produk adalah pengalaman typing test yang cepat, minimalis, akurat, dan menyenangkan.

### 1.2 Product Vision

Menjadi platform typing test khusus programming yang memberikan pengalaman serupa Monkeytype bagi developer, programmer, mahasiswa IT, dan siapa pun yang ingin melatih kecepatan mengetik kode.

### 1.3 Product Goals

1. Menghadirkan pengalaman typing test seperti Monkeytype.
2. Mendukung berbagai bahasa pemrograman.
3. Menghasilkan konten source code secara dinamis.
4. Memberikan feedback karakter secara real-time.
5. Menampilkan statistik performa typing.
6. Memiliki antarmuka minimalis dan nyaman digunakan dalam sesi panjang.
7. Dapat berjalan sepenuhnya di browser tanpa backend untuk MVP.

---

## 2. Target Users

### Primary Users
- Software developers.
- Web developers.
- Programmers.
- Computer science students.
- Programming enthusiasts.

### User Needs

Pengguna ingin:
- Melatih kecepatan mengetik syntax programming.
- Melatih akurasi penggunaan simbol programming.
- Menguji kemampuan mengetik dalam berbagai bahasa pemrograman.
- Mendapatkan statistik performa typing.
- Menjalankan typing test tanpa harus membuka IDE.

---

## 3. Core Product Experience

### 3.1 Main User Flow

1. Pengguna membuka CodeType.
2. Sistem menampilkan typing interface.
3. Pengguna memilih bahasa pemrograman.
4. Pengguna menentukan durasi dan tingkat kesulitan.
5. Sistem menghasilkan random source code.
6. Pengguna mulai mengetik.
7. Timer berjalan saat karakter pertama dimasukkan.
8. Sistem memvalidasi setiap karakter.
9. Test selesai ketika waktu habis atau seluruh teks selesai diketik.
10. Sistem menampilkan hasil typing.
11. Pengguna dapat mengulang test atau mengganti konfigurasi.

### 3.2 Core Design Principles

- Minimalist interface.
- Keyboard-first interaction.
- Instant feedback.
- Fast loading.
- Low visual distraction.
- Responsive layout.
- No unnecessary gamification.

---

## 4. Functional Requirements

### 4.1 Language Selection

Pengguna dapat memilih bahasa pemrograman yang digunakan sebagai sumber konten typing.

Initial supported languages:

| Language | Syntax Highlighting |
|---|---|
| JavaScript | Yes |
| TypeScript | Yes |
| Python | Yes |
| PHP | Yes |
| Java | Yes |
| C | Yes |
| C++ | Yes |
| C# | Yes |
| Go | Yes |
| Rust | Yes |
| HTML | Yes |
| CSS | Yes |
| SQL | Yes |
| Ruby | Yes |
| Kotlin | Yes |

Requirements:
- Bahasa dapat dipilih melalui language selector.
- Setiap bahasa memiliki generator tersendiri.
- Syntax highlighting harus menyesuaikan bahasa aktif.
- Pengguna dapat mengganti bahasa sebelum memulai test.
- Default language: JavaScript.

### 4.2 Random Code Generator

Sistem harus mampu menghasilkan source code secara dinamis tanpa membutuhkan external API.

Generator menggunakan pendekatan hybrid:
- Grammar-based generation.
- Code templates.
- Random identifiers.
- Random values.
- Randomized syntax structures.

Elemen yang dapat dihasilkan:

| Element | Examples |
|---|---|
| Variables | user, result, product |
| Functions | function calculate() |
| Conditions | if, else, switch |
| Loops | for, while, foreach |
| Arrays | [], array methods |
| Objects | key-value structures |
| Classes | class, constructor |
| Operators | ===, !==, =>, && |
| Async | async, await, Promise |
| Imports | import, export, require |
| Comments | Single-line and multiline |

Generator requirements:
1. Menghasilkan konten berbeda setiap sesi.
2. Mempertahankan syntax yang valid atau setidaknya konsisten dengan grammar bahasa.
3. Menghindari pengulangan pola yang terlalu sering.
4. Mendukung empat tingkat kesulitan.
5. Menghasilkan teks yang cukup panjang untuk durasi test.
6. Tidak menggunakan AI API untuk generate konten.
7. Dapat bekerja secara offline.

### 4.3 Difficulty System

**Easy**
- Basic variables.
- Simple assignments.
- Basic functions.
- Simple conditions.

**Medium**
- Loops.
- Arrays.
- Objects.
- Multiple conditions.
- Basic methods.

**Hard**
- Nested functions.
- Classes.
- Async/await.
- Complex expressions.
- Chained methods.

**Expert**
- Generics.
- Nested structures.
- Complex declarations.
- Advanced syntax combinations.
- Long expressions.

Difficulty harus memengaruhi kompleksitas struktur dan penggunaan karakter, bukan hanya panjang kode.

### 4.4 Typing Engine

Typing engine merupakan komponen utama CodeType.

Requirements:
- Character-by-character validation.
- Real-time correctness feedback.
- Cursor position tracking.
- Incorrect character highlighting.
- Backspace support.
- Tab support.
- Newline support.
- Space validation.
- Automatic scrolling mengikuti posisi cursor.
- Keyboard-first interaction.

Character states:

| State | Visual |
|---|---|
| Correct | Syntax token color |
| Incorrect | Red background and underline |
| Pending | Muted gray |
| Active | Visible cursor |

Input behavior:

| Key | Action |
|---|---|
| A-Z | Character input |
| 0-9 | Number input |
| Symbols | Punctuation input |
| Space | Insert space |
| Tab | Insert tab (not needed for indentation) |
| Shift+Tab | Move focus out of typing area |
| Enter | Insert newline, then auto-indent |
| Ctrl+Enter (Cmd+Enter) | New test with new code |
| Backspace | Remove previous input |
| Escape | Close open popover; otherwise restart the same code |

Indentation:
- Setelah Enter yang benar, indentasi baris berikutnya diisi otomatis.
- Karakter auto-indent tidak dihitung dalam statistik.
- Backspace di awal baris melewati auto-indent dan menghapus newline sebelumnya.
- Tombol Tab di posisi tepat setelah auto-indent diabaikan.

Important:
- Jangan menggunakan native textarea sebagai tampilan utama typing.
- Input dapat menggunakan hidden textarea atau mekanisme keyboard capture.
- Rendering karakter harus terpisah dari input handler.
- Hindari full component re-render setiap karakter jika menyebabkan penurunan performa.
- Tab tidak boleh memindahkan browser focus.

### 4.5 Syntax Highlighting

Menggunakan Shiki sebagai syntax highlighting engine.

Requirements:
- Syntax highlighting mengikuti bahasa aktif.
- Warna syntax harus tetap terlihat ketika karakter sudah diketik.
- Status correct dan incorrect harus memiliki visual priority yang jelas.
- Syntax rendering tidak boleh mengganggu validasi karakter.
- Cursor harus terlihat jelas.
- Line breaks dan indentation harus dipertahankan.

Syntax highlighting hanya untuk presentasi. Validasi tetap membandingkan karakter asli, bukan HTML hasil rendering.

### 4.6 Test Configuration

Pengguna dapat mengatur:

**Time Mode**
- 15 seconds.
- 30 seconds.
- 60 seconds.
- 120 seconds.
- Custom duration (P1).

**Difficulty**
- Easy.
- Medium.
- Hard.
- Expert.

**Punctuation**
- Enable.
- Disable.

**Numbers**
- Enable.
- Disable.

**Language**
- Select programming language.

Punctuation dan Numbers:
- Punctuation disabled berarti simbol opsional dikurangi. Simbol yang wajib untuk syntax valid tetap ada.
- Numbers disabled berarti kode tidak memakai numeric literal.

Default configuration:
- Language: JavaScript.
- Time: 30 seconds.
- Difficulty: Medium.
- Punctuation: Enabled.
- Numbers: Enabled.

### 4.7 Statistics Engine

Statistik harus dihitung secara real-time.

Required metrics:

**Code WPM**

Menggunakan standar lima karakter sebagai satu word.

Net WPM:

`(Correct Characters / 5) / Elapsed Minutes`

Correct Characters dihitung dari input saat ini.

Raw WPM:

`(Total Keystrokes / 5) / Elapsed Minutes`

Total Keystrokes mencakup semua karakter yang pernah diketik, termasuk yang kemudian dihapus. Backspace dan auto-indent tidak dihitung.

**Accuracy**

`(Correct Keystrokes / Total Keystrokes) × 100`

Typo yang sudah diperbaiki tetap menurunkan accuracy.

**Errors**

Jumlah karakter pada input akhir yang tidak sesuai dengan target pada posisi masing-masing.

**Consistency**

Mengukur kestabilan kecepatan typing selama sesi menggunakan variasi WPM dalam interval waktu.

Statistics requirements:
- Timer harus akurat.
- Tidak menghitung idle time setelah test selesai.
- Statistik harus diperbarui selama test.
- Hasil akhir harus konsisten dengan data input.
- Error dan correction harus ditangani secara konsisten.

### 4.8 Result Screen

Setelah test selesai, tampilkan:

- Net Code WPM.
- Raw WPM.
- Accuracy.
- Total errors.
- Consistency.
- Total characters.
- Test duration.
- Language used.
- Difficulty used.

Additional visualization:
- Typing speed graph.
- Result summary.
- Personal best indicator (P1).

Actions:
- Restart test.
- New random code.
- Change language.
- Change settings.

### 4.9 Local Persistence

Menggunakan LocalStorage.

Data yang disimpan:
- User settings.
- Selected language.
- Selected theme.
- Previous test results (P1).
- Personal best (P1).
- Test preferences.

Tidak membutuhkan user authentication untuk MVP.

---

## 5. UI/UX Requirements

### 5.1 Design Direction

Referensi utama: Monkeytype.

Visual characteristics:
- Minimalist.
- Dark-first.
- Monospace typography.
- Large typing area.
- Minimal navigation.
- Subtle transitions.
- No unnecessary UI elements.

### 5.2 Color System

Initial dark theme:

| Element | Color |
|---|---|
| Background | #17191D |
| Surface | #202329 |
| Primary Text | #D1D5DB |
| Muted Text | #646B78 |
| Correct | #A6E3A1 |
| Incorrect | #F38BA8 |
| Accent | #E5C76B |

Warna syntax highlighting dapat menggunakan palette Shiki yang disesuaikan dengan theme aktif.

### 5.3 Typography

Primary font:
- JetBrains Mono.

Fallback:
- Fira Code.
- Consolas.
- Monospace.

### 5.4 Main Layout

**Header**
- CodeType logo.
- Theme selector.
- Settings.
- About.

**Configuration Bar**
- Language selector.
- Time selection.
- Difficulty selection.
- Punctuation.
- Numbers.

**Typing Area**
- Syntax-highlighted code.
- Character status.
- Cursor.
- Typing feedback.

**Footer**
- Keyboard shortcuts.
- Version information.

**Result Screen**
- Main WPM.
- Accuracy.
- Errors.
- Consistency.
- Performance graph.
- Restart controls.

### 5.5 Themes

Initial themes:
- Dark.
- Light.
- Midnight.
- Dracula.

Theme configuration harus dapat disimpan di LocalStorage.

---

## 6. Technical Requirements

### 6.1 Technology Stack

| Technology | Responsibility |
|---|---|
| React | UI framework |
| TypeScript | Application language |
| Vite | Build tooling |
| Tailwind CSS | Styling |
| Shiki | Syntax highlighting |
| Recharts | Statistics visualization |
| Lucide | Icons |
| LocalStorage | Local persistence |

### 6.2 Architecture

Frontend-only architecture.

Core modules:

**Components**
- Header.
- LanguageSelector.
- SettingsBar.
- TypingArea.
- ResultScreen.
- StatisticsPanel.
- ThemeSelector.

**Engine**
- typingEngine.ts
- timerEngine.ts
- statisticsEngine.ts
- codeGenerator.ts
- syntaxRenderer.ts

**Generators**
- One generator per programming language.
- Shared grammar utilities.
- Shared randomization utilities.
- Difficulty configuration.

**Storage**
- settingsStorage.ts
- historyStorage.ts
- personalBestStorage.ts

### 6.3 Project Structure

```text
codetype/
├── public/
├── src/
│   ├── components/
│   ├── engines/
│   ├── generators/
│   │   ├── javascript/
│   │   ├── typescript/
│   │   ├── python/
│   │   ├── php/
│   │   ├── java/
│   │   ├── cpp/
│   │   ├── c/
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
│   ├── themes/
│   ├── utils/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── package.json
└── vite.config.ts
```

### 6.4 Performance Requirements

- Initial page load should be lightweight.
- Typing feedback must feel instantaneous.
- Avoid unnecessary re-rendering.
- Code generation should happen locally.
- Syntax highlighting should not block typing.
- Application should support offline use after initial load.
- No external API dependency for core functionality.

---

## 7. Non-Functional Requirements

### Performance
- Smooth typing experience.
- Responsive keyboard input.
- No noticeable input lag.
- Efficient rendering of long code snippets.

### Compatibility
- Latest Chrome.
- Latest Edge.
- Latest Firefox.
- Desktop and laptop browsers.

### Accessibility
- Keyboard-first navigation.
- Clear cursor visibility.
- Sufficient color contrast.
- Adjustable font size.

### Reliability
- No loss of typing progress during a running test due to unnecessary re-rendering.
- Correct timer handling.
- Consistent statistics calculation.
- Safe handling of browser refresh and reset.

---

## 8. MVP Scope

### P0 — Mandatory

- [ ] Main typing interface.
- [ ] 15 programming languages.
- [ ] Random code generator.
- [ ] Four difficulty levels.
- [ ] Syntax highlighting.
- [ ] Character validation.
- [ ] Cursor tracking.
- [ ] Backspace, Tab, and Enter support.
- [ ] Timer system.
- [ ] WPM calculation.
- [ ] Accuracy calculation.
- [ ] Error tracking.
- [ ] Result screen.
- [ ] Restart functionality.
- [ ] LocalStorage settings.
- [ ] Four themes (Dark, Light, Midnight, Dracula).
- [ ] Responsive desktop layout.

### P1 — After MVP

- [ ] Typing history.
- [ ] Personal best tracking.
- [ ] Themes beyond the initial four.
- [ ] Custom snippets.
- [ ] Custom test duration.
- [ ] Advanced statistics.
- [ ] Sound, cursor style, and smooth scrolling settings.
- [ ] Fullscreen typing mode.

### P2 — Future Development

- [ ] User accounts.
- [ ] Online leaderboard.
- [ ] Global statistics.
- [ ] Multiplayer typing competition.
- [ ] Daily challenges.
- [ ] Community-generated snippets.

---

## 9. Acceptance Criteria

MVP is considered complete when:

1. Users can select all 15 initial programming languages.
2. Each test generates new randomized code.
3. Generated content follows the selected language's syntax rules.
4. Syntax highlighting works correctly.
5. Character validation is accurate.
6. Spaces, tabs, symbols, and newlines are validated.
7. Timer starts on the first keystroke.
8. Timer ends correctly.
9. WPM, accuracy, and error calculations are correct.
10. Result screen displays complete test statistics.
11. Users can restart without refreshing the browser.
12. Settings persist after browser reload.
13. The application can work offline after initial loading.
14. Typing remains responsive throughout the test.

---

## 10. Development Phases

### Phase 1 — Foundation
- Initialize React + TypeScript + Vite.
- Configure Tailwind CSS.
- Create base layout.
- Implement theme system.

### Phase 2 — Typing Engine
- Implement input handling.
- Character validation.
- Cursor tracking.
- Timer engine.
- Backspace, Tab, and Enter handling.

### Phase 3 — Code Generator
- Implement shared generation engine.
- Implement language-specific grammar.
- Add difficulty levels.
- Add randomization.

### Phase 4 — Syntax Rendering
- Integrate Shiki.
- Implement per-character state styling.
- Optimize rendering performance.

### Phase 5 — Statistics
- WPM calculation.
- Accuracy.
- Error tracking.
- Consistency.
- Result screen.

### Phase 6 — Persistence & Polish
- LocalStorage.
- Themes.
- Typing history (P1).
- Responsive layout.
- Browser testing.
- Performance optimization.

---

## 11. Out of Scope

The following are explicitly excluded from MVP:

- Code execution.
- Code compilation.
- IDE functionality.
- Debugging.
- Programming tutorials.
- AI-generated code.
- External API-based generation.
- Backend database.
- User authentication.
- Online multiplayer.
- Social networking.

---

## 12. Product Success Metrics

Initial product quality targets:

| Metric | Target |
|---|---|
| Supported languages | 15 |
| Typing feedback | Instantaneous |
| Core API dependencies | 0 |
| Generator availability | Offline |
| Statistics accuracy | 100% against test fixtures |
| Core feature completion | 100% of P0 |
| Browser compatibility | 3 browsers (Chrome, Edge, Firefox) |

---

## 13. Final Product Definition

CodeType is a browser-based programming typing test inspired by Monkeytype.

It provides a minimalist typing experience where users type dynamically generated programming code instead of ordinary text.

Its core functionality consists of language selection, randomized code generation, syntax highlighting, character validation, timing, and typing performance statistics.

**The product must prioritize typing experience above everything else.**

The application should feel like Monkeytype, not like a code editor.

**End of PRD — CodeType v1.1**