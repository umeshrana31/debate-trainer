<div align="center">

# 🎙️ Debate Trainer

**An AI-powered debate coach that trains you against a worthy opponent.**

Pick a resolution. Choose your side. Argue across four structured phases — opening, two rebuttals, and a closing. An AI judge scores your performance and coaches you on how to improve.

Built with **React · Vite · Tailwind CSS · Anthropic Claude API**

[Features](#features) • [Demo Flow](#demo-flow) • [Setup](#getting-started) • [How It Works](#how-it-works) • [Project Structure](#project-structure)

</div>

---

## About

Debate Trainer is an interactive web application designed to help students, public speakers, and anyone interested in rhetoric practice formal argumentation. Traditional debate practice requires a partner of matched skill — this app replaces that partner with a configurable AI opponent and provides structured feedback impossible to get from a human judge in real time.

This project was built as a college assignment to explore practical applications of large language models in education.

## Features

- **Configurable resolutions** — pick from curated debate topics or write your own
- **Pro / Con stance selection** — defend or oppose the resolution; the AI takes the other side
- **Three difficulty levels** — Novice, Intermediate, and Expert, each with distinct argument sophistication
- **Four structured phases** — Opening Statement → First Rebuttal → Second Rebuttal → Closing Statement, matching academic debate format
- **AI judge & scorecard** — evaluates your performance across five dimensions (argument strength, evidence, rebuttal quality, clarity, rhetoric) on a 50-point scale
- **Written feedback** — strengths, weaknesses, and a personalized coaching note
- **Editorial-grade UI** — dark scholarly aesthetic with Fraunces serif display typography, designed to feel like a real debating chamber rather than a chatbot

## Demo Flow

1. **Setup** — Choose a resolution, pick Pro or Con, set opponent difficulty.
2. **Debate** — Deliver your opening. The AI responds. Repeat across three more phases. Each phase has a different strategic purpose hinted in the UI.
3. **Verdict** — An AI judge reviews the full transcript, awards a score out of 50, highlights what you did well, what to fix, and gives coaching advice.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- An [Anthropic API key](https://console.anthropic.com/) (free credit available for new accounts)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/debate-trainer.git
cd debate-trainer

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env.local
# Open .env.local and paste your Anthropic API key

# 4. Run the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build locally |

### Environment Variables

Create a `.env.local` file in the project root:

```env
VITE_ANTHROPIC_API_KEY=sk-ant-api03-...
```

> 🔒 **How the API key stays safe:** In local dev, the key lives in `.env.local` on your laptop and never leaves it. In production (Vercel), the app calls `/api/claude` — a serverless function that holds the key server-side and proxies requests to Anthropic. The key is never shipped to the browser. See [`api/claude.js`](api/claude.js).

## Deploy to Vercel (get a shareable link)

The easiest way to share this project with a professor or reviewer is to deploy it to Vercel. Free tier, no credit card, under 5 minutes.

### Step-by-step

1. **Push this project to GitHub.** (If you haven't: `git init && git add . && git commit -m "initial" && git remote add origin <your-repo-url> && git push -u origin main`)
2. Go to **[vercel.com](https://vercel.com)** and sign up with your GitHub account.
3. Click **Add New… → Project**, select your `debate-trainer` repository, and click **Import**.
4. In the import screen, expand **Environment Variables** and add:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your Anthropic API key (starts with `sk-ant-…`)
   - ⚠️ Use `ANTHROPIC_API_KEY`, **not** `VITE_ANTHROPIC_API_KEY`. The `VITE_` prefix would expose it in the browser bundle. Without the prefix it stays server-side, which is what we want.
5. Click **Deploy**. Wait ~60 seconds.
6. You'll get a live URL like `https://debate-trainer-abc123.vercel.app`. Send that link to your teacher — it works on any laptop, no setup required.

### After deploying

- Any future `git push` to the `main` branch auto-deploys the latest version.
- You can set a custom domain for free in the Vercel dashboard.
- Monitor your API usage at [console.anthropic.com](https://console.anthropic.com) — set a **spending limit** before going public so a typo in a loop or an abusive visitor can't drain your account.
- When grading is done, you can **delete the Vercel project** to kill the URL and stop any further API usage.

## How It Works

### Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌──────────────────┐
│   Setup Screen  │ ──► │  Debate Screen   │ ──► │ Feedback Screen  │
│                 │     │                  │     │                  │
│ topic + stance  │     │  4 phases with   │     │ AI judge scores  │
│  + difficulty   │     │  AI opponent     │     │ + coaching note  │
└─────────────────┘     └──────────────────┘     └──────────────────┘
                                │                         │
                                ▼                         ▼
                   ┌────────────────────────────────────┐
                   │   /api/claude (Vercel serverless)  │  ◄── holds API key
                   └────────────────────────────────────┘
                                      │
                                      ▼
                   ┌────────────────────────────────────┐
                   │       Anthropic Claude API         │
                   │ (claude-sonnet-4 via /v1/messages) │
                   └────────────────────────────────────┘
```

### Prompt Engineering

Two separate system prompts drive the AI:

1. **The Opponent** — is given the topic, the stance *opposite* the user's, the difficulty level, and the current phase. It's instructed to stay in character, avoid pleasantries, and respect phase constraints (e.g. no new arguments in closing).

2. **The Judge** — receives the full debate transcript and returns a structured JSON scorecard. The prompt enforces honest grading (a 7 means genuinely good) to avoid the typical LLM positivity bias.

Both prompts live in [`src/lib/prompts.js`](src/lib/prompts.js) and are easy to modify.

### Debate Phases

Each phase comes with a distinct instruction to the AI:

| Phase | AI Behavior |
|---|---|
| **Opening** | Establishes 2–3 principal arguments. No rebuttals. |
| **Rebuttal 1** | Attacks weakest points in user's opening, reinforces one own-side argument. |
| **Rebuttal 2** | Deepens critique, exposes contradictions. |
| **Closing** | No new arguments — synthesizes and closes strong. |

### Scoring Dimensions

The judge evaluates on a 1–10 scale across:

- **Argument Strength** — logical validity and force of the reasoning
- **Evidence Use** — concreteness of examples, data, and references
- **Rebuttal Quality** — how directly user's responses engaged opponent's claims
- **Clarity & Structure** — organization and ease of following
- **Rhetoric & Style** — persuasiveness, voice, memorability

## Project Structure

```
debate-trainer/
├── api/
│   └── claude.js                 # Vercel serverless proxy (hides API key)
├── public/
├── src/
│   ├── components/
│   │   ├── SetupScreen.jsx       # Topic, stance, difficulty selection
│   │   ├── DebateScreen.jsx      # Active debate UI with phase tracker
│   │   ├── FeedbackScreen.jsx    # Final scorecard & coaching
│   │   ├── Message.jsx           # Reusable debate-message component
│   │   └── PhaseIndicator.jsx    # Horizontal phase progress UI
│   ├── lib/
│   │   ├── api.js                # Anthropic API wrapper (dual-path: dev/prod)
│   │   ├── prompts.js            # System prompts (opponent + judge)
│   │   └── constants.js          # Preset topics, phase config
│   ├── App.jsx                   # Top-level state machine (setup/debate/feedback)
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Tailwind directives + global fonts
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── README.md
```

## Tech Stack

- **[React 18](https://react.dev/)** — UI framework
- **[Vite](https://vitejs.dev/)** — build tool and dev server
- **[Tailwind CSS](https://tailwindcss.com/)** — utility-first styling
- **[Anthropic Claude API](https://docs.anthropic.com/)** — LLM backend (Claude Sonnet 4)
- **[Fraunces](https://fonts.google.com/specimen/Fraunces)**, **[Inter](https://fonts.google.com/specimen/Inter)**, **[JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)** — typography

## Known Limitations

- **No persistence** — refreshing the page resets the debate. A future version could use `localStorage` to save transcripts.
- **English only** — the prompts are written in English. They could be translated, but the AI's debate fluency in other languages hasn't been tested.
- **Browser-side API key** — fine for local use and demos; do not deploy publicly without a backend proxy (see security note above).
- **Single opponent style** — the AI currently uses one rhetorical style per difficulty tier. A richer version might offer distinct personas (philosopher, policy wonk, cross-examiner, etc.).

## Future Improvements

- [ ] Add a **timer per phase** to simulate real debate pressure
- [ ] **Persona selection** for the opponent (Socratic, policy wonk, polemicist)
- [ ] **Voice mode** — speech-to-text input and TTS playback for practice
- [ ] **Transcript export** to PDF or Markdown
- [ ] **Historical debates library** to revisit and re-analyze past sessions
- [ ] **Multi-language support** with translated prompts
- [ ] Cloudflare Workers **backend proxy** for safe public deployment

## Credits & License

Built by **[Your Name]** for **[Your Course]** at **[Your College]**, 2026.

Powered by Anthropic's Claude API. The Claude API, models, and any associated marks belong to Anthropic.

Released under the [MIT License](LICENSE) for educational purposes.

---

<div align="center">
  <sub>If this helped you, a ⭐ on the repo is genuinely appreciated.</sub>
</div>
