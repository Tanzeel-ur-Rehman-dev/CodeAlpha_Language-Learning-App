# LingoVault — Language Learning PWA 🎓📱

LingoVault is a premium mobile-first Progressive Web App designed to help users master vocabulary, phrases, and grammar in Spanish (🇪🇸), French (🇫🇷), and German (🇩🇪) using interactive flashcards, pronunciation audio, and practice quizzes.

## Features

- 🌍 **Multiple Languages** — Toggle seamlessly between Spanish, French, and German using the header dropdown.
- 📝 **Three Study Categories** — Toggle between **Vocab**, **Phrases**, and **Grammar** rules.
- 🔄 **3D Flipping Flashcards** — Tap cards to flip between front (foreign language term) and back (translation, part of speech, contextual examples, and English translations).
- 🔊 **Voice Pronunciation** — Tap the audio button to hear native pronunciation spoken in the target language (utilizes the browser's Web Speech API).
- ✅ **Learned Progress Tracking** — Mark words as "Learned" to save them to your custom learning library.
- 🎯 **Interactive Quizzes** — Choose a category to take a 5-question multi-choice test. Shows immediate correct (green) or wrong (red) answer highlights, tracks your score, and updates dashboard statistics on completion.
- 🔥 **Daily Streaks** — Automatically tracks and awards active study streaks.
- 🌙 **Modern Premium UI** — Beautiful dark indigo themed layout, complete with responsive card interactions and custom animated splash screen.
- 🔋 **Zero Mock Elements** — Contains no fake status bar indicators; every navigation bar tab and button is fully functional.
- 🔌 **Works Offline** — Built-in Service Worker caches assets so you can keep learning on-the-go without internet access.

## How to Run

### Option 1: GitHub Pages (Recommended)
1. Push this folder to your GitHub repository.
2. In your repository, go to **Settings → Pages → Source: main branch**.
3. Your app goes live at `https://yourusername.github.io/repo-name/language_learner/`
4. Open the link on your phone, then add it to your home screen!

### Option 2: Local Run
Open a terminal in the folder and start any local server:
```bash
python -m http.server 8000
```
Then navigate to `http://localhost:8000`.

## Tech Stack

- **HTML5 & CSS3** — Semantic mobile interface with glassmorphic cards and 3D transition transforms.
- **Vanilla JavaScript** — Handles custom quiz generations, speech voice code selections, score math, state management, and updates.
- **Web Speech API** — Speaks translations natively.
- **LocalStorage API** — Automatically syncs user progress, streaks, and learned words locally.
- **PWA Manifest & Service Worker** — Enables system-level app installations.
