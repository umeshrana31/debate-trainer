<div align="center">

# 🎙️ AI Debate Trainer

**Sharpen your argument against a worthy opponent.**

An AI-powered debate coach. Pick a resolution, choose your side, and argue across four structured phases. An AI judge scores your performance and coaches you on how to improve.

Built with **React · Vite · Tailwind CSS · Anthropic Claude API**

[Features](#-features) • [How to Run](#-how-to-run-locally) • [Deploy](#-deploy-to-vercel-shareable-link) • [How It Works](#-how-it-works) • [Tech Stack](#️-tech-stack)

</div>

---

## 📖 About

Traditional debate practice needs a partner of matched skill and a willing judge — both hard to find. This app replaces both with a configurable AI opponent and an AI judge that grades your rhetoric in real time.

You pick a topic, choose Pro or Con, and argue across a formal four-phase debate (Opening → two Rebuttals → Closing). At the end, a separate AI reviews the full transcript and gives you a 50-point scorecard plus written coaching.

Built as a college project to explore practical applications of large language models in education.

## ✨ Features

- **Configurable resolutions** — pick from curated topics or write your own
- **Pro / Con stance selection** — defend or oppose the resolution; the AI takes the other side
- **Three difficulty levels** — Novice, Intermediate, and Expert, each with distinct argument sophistication
- **Four structured phases** — Opening → Rebuttal 1 → Rebuttal 2 → Closing, matching academic debate format
- **AI judge & scorecard** — evaluates you across Argument Strength, Evidence, Rebuttal Quality, Clarity, and Rhetoric (50 points total)
- **Written feedback** — strengths, weaknesses, and a personalized coaching note
- **Editorial-grade UI** — dark scholarly aesthetic, Fraunces serif display typography, designed to feel like a real debating chamber
- **Secure by default** — API key lives on the server in production via a Vercel serverless proxy

## 🖼️ Screenshots
<img width="1880" height="892" alt="Screenshot 2026-04-21 211328" src="https://github.com/user-attachments/assets/0bacaa90-161a-46bb-accd-c5b9164b8216" />

- Setup screen (topic + stance + difficulty)
- Active debate with phase tracker
- Final scorecard with coaching feedback

---

## 🚀 How to Run Locally

### Prerequisites

- [Node.js 18+](https://nodejs.org) (download the LTS version)
- An [Anthropic API key](https://console.anthropic.com) (free sign-up, starter credit included)

### Step-by-step

**1. Clone or download the repo**

```bash
git clone https://github.com/YOUR_USERNAME/debate-trainer.git
cd debate-trainer
```

Or download the ZIP from GitHub and extract it.

**2. Install dependencies**

```bash
npm install
```

This takes 30–60 seconds. Ignore the yellow warnings — they're normal.

**3. Add your API key**

Copy `.env.example` to `.env.local`:

```bash
# Mac/Linux
cp .env.example .env.local

# Windows (Command Prompt)
copy .env.example .env.local
```

Open `.env.local` in any text editor and paste your real key:

```env
VITE_ANTHROPIC_API_KEY=sk-ant-api03-your-actual-key-here
```

Save and close.

> ⚠️ **Set a spending limit** on your Anthropic account (Settings → Billing → Usage Limits). $5 is plenty. This prevents surprise charges if something goes wrong.

**4. Run the dev server**

```bash
npm run dev
```

You'll see:

```
  VITE v5.x.x  ready in 400 ms
  ➜  Local:   http://localhost:5173/
```

Open [http://localhost:5173](http://localhost:5173) in your browser. You're debating.

**To stop:** press `Ctrl + C` in the terminal.
**To run again later:** `npm run dev` (no need to reinstall).

### Available Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server at localhost:5173 |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## 🌐 Deploy to Vercel (shareable link)

The easiest way to get a public URL to share with others. Free, no credit card, ~5 minutes.

1. **Push the project to GitHub** (create a new repo at [github.com/new](https://github.com/new) and push, or drag-and-drop upload the files).

2. **Go to [vercel.com](https://vercel.com)** and sign in with GitHub.

3. **Import your repo** — click "Add New… → Project", pick `debate-trainer`, click Import.

4. **Add the environment variable** — expand "Environment Variables" and add:
   - **Name:** `ANTHROPIC_API_KEY` (⚠️ no `VITE_` prefix — that would leak the key to the browser)
   - **Value:** your Anthropic API key

5. **Click Deploy.** Wait ~60 seconds. You'll get a URL like `https://debate-trainer-abc.vercel.app`.

Share that URL. It works on any device, no setup required.

> **Delete the Vercel project when you're done** to kill the URL and stop any further API usage.

---

## 🧠 How It Works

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

### Two Prompts, Two Jobs

**The Opponent** (for each debate turn): takes the topic, the *opposite* stance of the user, the difficulty level, and the current phase. Instructed to stay in character, avoid pleasantries, and respect phase constraints (e.g. no new arguments in closing).

**The Judge** (after the debate ends): receives the full transcript and returns a structured JSON scorecard. The prompt enforces honest grading ("A 7 means genuinely good") to counter the typical LLM positivity bias.

Both prompts live in [`src/lib/prompts.js`](src/lib/prompts.js) — feel free to tweak them.

### Debate Phases

| Phase | What the AI does |
|---|---|
| **Opening** | Establishes 2–3 principal arguments. No rebuttals. |
| **Rebuttal 1** | Attacks weakest points in user's opening, reinforces one own-side argument. |
| **Rebuttal 2** | Deepens critique, exposes contradictions. |
| **Closing** | No new arguments — synthesizes and lands the final punch. |

### Scoring

The judge scores you 1–10 on:

- **Argument Strength** — logical validity and force of reasoning
- **Evidence Use** — concreteness of examples, data, and references
- **Rebuttal Quality** — how directly you engaged the opponent's claims
- **Clarity & Structure** — organization and ease of following
- **Rhetoric & Style** — persuasiveness, voice, memorability

Max possible score: **50**.

### API Key Safety

- **Local dev:** the key sits in `.env.local` on your laptop (never committed to git thanks to `.gitignore`) and the browser calls Anthropic directly. Only safe because it never leaves your machine.
- **Production:** the key is set as `ANTHROPIC_API_KEY` in Vercel's environment (no `VITE_` prefix, so it stays server-side). The React app calls `/api/claude`, which is a serverless function that holds the key and forwards requests to Anthropic. **The browser bundle never contains the key.**

---

## 📂 Project Structure

```
debate-trainer/
├── api/
│   └── claude.js                 # Vercel serverless proxy (hides API key)
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── SetupScreen.jsx       # Topic, stance, difficulty selection
│   │   ├── DebateScreen.jsx      # Active debate UI with phase tracker
│   │   ├── FeedbackScreen.jsx    # Final scorecard & coaching
│   │   ├── Message.jsx           # Reusable debate-message component
│   │   └── PhaseIndicator.jsx    # Horizontal phase progress UI
│   ├── lib/
│   │   ├── api.js                # Dual-path API wrapper (dev/prod)
│   │   ├── prompts.js            # System prompts (opponent + judge)
│   │   └── constants.js          # Preset topics, phase config
│   ├── App.jsx                   # Top-level state machine
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Tailwind directives + global styles
├── .env.example                  # Template — copy to .env.local
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── LICENSE
└── README.md
```

## 🛠️ Tech Stack

- **[React 18](https://react.dev)** — UI framework
- **[Vite](https://vitejs.dev)** — build tool and dev server
- **[Tailwind CSS](https://tailwindcss.com)** — utility-first styling
- **[Anthropic Claude API](https://docs.anthropic.com)** — LLM backend (Claude Sonnet 4)
- **[Vercel](https://vercel.com)** — static hosting + serverless functions
- **Typography:** [Fraunces](https://fonts.google.com/specimen/Fraunces) (display) · [Inter](https://fonts.google.com/specimen/Inter) (body) · [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) (accents)

## 🔧 Troubleshooting

<details>
<summary><strong>"npm: command not found"</strong></summary>
<br>
Node.js didn't install correctly. Restart your computer after installing it, then try again.
</details>

<details>
<summary><strong>"Missing VITE_ANTHROPIC_API_KEY" error in the browser</strong></summary>
<br>
Your <code>.env.local</code> file is missing, misnamed, or has the wrong variable name. Check:
<ul>
<li>The file is named exactly <code>.env.local</code> (not <code>.env.local.txt</code>)</li>
<li>It's in the project root, same folder as <code>package.json</code></li>
<li>The variable name is <code>VITE_ANTHROPIC_API_KEY</code> with underscores, not hyphens</li>
<li>After saving, <strong>stop and restart</strong> the dev server (Ctrl+C, then <code>npm run dev</code>)</li>
</ul>
</details>

<details>
<summary><strong>401 Unauthorized from the API</strong></summary>
<br>
Your API key is invalid, expired, or has no credit. Go to <a href="https://console.anthropic.com">console.anthropic.com</a>, create a fresh key, and check your billing status.
</details>

<details>
<summary><strong>Deployed site shows "Server is missing ANTHROPIC_API_KEY"</strong></summary>
<br>
You forgot to add the env variable in Vercel, or you added it with the <code>VITE_</code> prefix. In Vercel → Project Settings → Environment Variables, make sure the name is exactly <code>ANTHROPIC_API_KEY</code>. After adding it, redeploy from the Deployments tab.
</details>

<details>
<summary><strong>The AI opponent says weird or off-topic things</strong></summary>
<br>
Tweak the prompts in <code>src/lib/prompts.js</code>. The opponent prompt controls tone and phase behavior; the judge prompt controls scoring honesty.
</details>

## 🚧 Known Limitations

- **No persistence** — refreshing the page resets the debate. Could be added with `localStorage` or a database.
- **English only** — prompts are English; AI debate fluency in other languages untested.
- **Single opponent style** — one rhetorical style per difficulty tier. Future versions could offer debate personas (philosopher, policy wonk, polemicist).

## 🗺️ Future Improvements

- [ ] Per-phase **countdown timer** to simulate real debate pressure
- [ ] **Persona selection** for the opponent
- [ ] **Voice mode** — speech-to-text input and TTS playback
- [ ] **Transcript export** to PDF or Markdown
- [ ] **History library** to revisit and re-analyze past debates
- [ ] Multi-language support

## 📄 License

Released under the [MIT License](LICENSE) for educational purposes.

Powered by [Anthropic](https://www.anthropic.com)'s Claude API. Anthropic, Claude, and related marks belong to Anthropic.

## 🙏 Credits

Built by **[Your Name]** for **[Your Course]** at **[Your College]**, 2026.

---

<div align="center">
  <sub>⭐ If this helped you, a star on the repo is genuinely appreciated.</sub>
</div>
