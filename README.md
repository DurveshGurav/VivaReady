<div align="center">

![VivaReady — Journal Done. Viva Ready.](./assets/banner.svg)

# VivaReady

### Paste your code → formatted practical journal PDF + a mock viva that actually prepares you.

[![Live Demo](https://img.shields.io/badge/Live_Demo-durveshgurav.github.io%2FVivaReady-6D28D9?style=for-the-badge)](https://durveshgurav.github.io/VivaReady/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-Static_Export-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![No Login](https://img.shields.io/badge/No_Login-100%25_Local-059669?style=for-the-badge)](#-privacy)

**[Open the live app](https://durveshgurav.github.io/VivaReady/)** · [Features](#-features) · [Mock Viva](#-mock-viva-simulator) · [Keyboard shortcuts](#-viva-mode--keyboard-shortcuts) · [Run locally](#-run-locally)

</div>

---

![VivaReady features](./assets/features.svg)

Free, open-source tool for Indian polytechnic & engineering students. No login, no server, no tracking — everything runs in your browser and your data never leaves your device.

<div align="center">

## ⬇️ Download VivaReady

[![Download v0.1.0](https://img.shields.io/badge/⬇_Download-v0.1.0-2ea44f?style=for-the-badge)](https://github.com/DurveshGurav/VivaReady/releases/tag/v0.1.0)

| Platform | Get it |
| :--- | :--- |
| 🤖 Android | [**Download v0.1.0**](https://github.com/DurveshGurav/VivaReady/releases/tag/v0.1.0) — APK — desktop builds coming soon |
| 📦 All versions | [GitHub Releases](https://github.com/DurveshGurav/VivaReady/releases) |

</div>

---

## ✨ Features

### 📓 Practical Journal Generator
- Student details saved once (name, roll no, class, subject, college)
- Add practicals: aim, theory, code, output, conclusion
- Auto cover page + index table with date/signature columns
- Print / save as PDF, exactly like a college journal
- Viva question cards generated from your own code (Java, C, C++, Python, HTML/CSS, SQL)

### 🎤 Mock Viva Simulator
![Mock Viva dashboard](./assets/dashboard.svg)

- **Session setup:** subject filter, 5/10/15 questions, timer Off/30s/60s/90s, difficulty — Fundamentals, Applied & Trade-offs, Panel Grill
- **One question at a time** with countdown (amber at 25% left, pulse at 10%)
- **Voice answers** via the Web Speech API with live transcript — graceful textarea fallback where unsupported
- **Side-by-side review:** your answer vs model answer, with key points hit/missed highlighted
- **Rubric self-rating (1–4):** Technical Accuracy · Clarity & Structure · Handling Edge Cases
- **Dynamic follow-up probes** when you score 1–2 or miss core keywords ("Why choose X over Y?", "What fails if input is zero?")

### 🧠 Spaced Repetition & Readiness
- SM-2 scheduling per question (`easeFactor`, `intervalDays`, `repetitions`, `nextReviewDate`) persisted in `localStorage` with schema versioning
- Ratings map to intervals: `1` = same-session queue, `2` = 1 day, `3` = SM-2 progression, `4` = accelerated
- **Readiness dashboard:** overall %, per-subject %, reviews due today, Top 3 highest-risk questions
- **Quick 5-Min Cram** — one tap launches overdue + high-risk questions only
- **Export backup / Import & merge** progress as JSON, so you never lose it across browsers

### ⌨️ Viva Mode & Keyboard Shortcuts
Distraction-free sessions: navigation and footer hide, only progress, timer, question and controls remain. Light / Dark / System theme (zero-flash), WCAG AA contrast, visible focus rings, reduced-motion support, sticky thumb bar on mobile.

| Key | Action |
|---|---|
| `Space` | Start/stop voice recording, or reveal model answer |
| `1` – `4` | Rate yourself and advance |
| `N` / `→` | Next question |
| `P` / `←` | Previous question |
| `Esc` | Exit Viva Mode (confirms mid-session) |

## 🚀 Run locally

```bash
git clone https://github.com/DurveshGurav/VivaReady.git
cd VivaReady
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/ (GitHub Pages ready)
```

The live site is a single self-contained `index.html` on GitHub Pages — open it in any browser, no build step needed.

## 🏗️ Architecture

```text
VivaReady/
├── index.html          # Live single-file app (GitHub Pages)
├── app/                # Next.js app (page, layout, styles)
├── lib/
│   ├── viva.js         # Question bank + concept detection from code
│   ├── srs.js          # SM-2 scheduler, readiness, risk ranking (pure)
│   ├── storage.js      # Versioned localStorage, export/import merge
│   └── speech.js       # useSpeechRecognition hook (Web Speech API)
└── assets/             # README banner & mockups (SVG)
```

## 🔒 Privacy

- 100% client-side. Practicals, progress and settings live in your browser's `localStorage`.
- Voice recognition uses your browser's built-in speech service; VivaReady itself sends nothing anywhere.
- Optional BYOK API key field is stored locally only and never used without your action.

## 🤝 Contributing

Question-bank contributions are the easiest first PR: add Q&A entries in `lib/viva.js` for your subject. Bug reports and new subjects (MSBTE formats, more languages) welcome via Issues.

## 📄 License

MIT — free to use, fork and improve. Built for students, by a student. 🇮🇳
