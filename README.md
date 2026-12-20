# 🎓 VivaReady

🌐 **Live demo:** https://durveshgurav.github.io/VivaReady/

**Paste your code → get a formatted practical journal PDF + viva questions from your own code.**

Free, open-source tool for Indian polytechnic & engineering students. No login, no server — your data never leaves your browser.

## Features
- 📓 Journal generator: cover page, index table (with date/signature columns), aim, theory, code, output, conclusion
- 🎤 Viva generator: questions + answers detected from your own code (Java, C, C++, Python, HTML/CSS, SQL)
- 🖨️ Print / Save as PDF for journal and viva sheet
- 💾 Auto-saves in your browser (localStorage)
- 📱 Mobile-friendly

## Run locally
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Build (static, GitHub Pages ready)
```bash
npm run build
# static site exported to out/
```

## Tech
Next.js (static export) + React. No backend, no database, no tracking.

## License
MIT — free to use, fork and improve. Question-bank contributions welcome!
