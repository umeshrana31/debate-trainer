import { useState, useEffect } from "react";
import { callClaude } from "../lib/api.js";
import { buildJudgeSystem } from "../lib/prompts.js";

const SCORE_LABELS = {
  argument_strength: "Argument Strength",
  evidence_use: "Evidence & Support",
  rebuttal_quality: "Rebuttal Quality",
  clarity: "Clarity & Structure",
  rhetoric: "Rhetoric & Style",
};

export default function FeedbackScreen({ config, transcript, onRestart }) {
  const [judgment, setJudgment] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const transcriptText = transcript
          .map(
            (m) =>
              `[${m.phase.toUpperCase()}] ${m.speaker === "user" ? "USER" : "OPPONENT"}: ${m.text}`
          )
          .join("\n\n");
        const prompt = `Resolution: "${config.topic}"
User's stance: ${config.stance.toUpperCase()}
Opponent difficulty: ${config.difficulty}

TRANSCRIPT:
${transcriptText}

Evaluate the USER.`;
        const raw = await callClaude(
          [{ role: "user", content: prompt }],
          buildJudgeSystem(),
          { maxTokens: 1200 }
        );
        const cleaned = raw.replace(/```json|```/g, "").trim();
        setJudgment(JSON.parse(cleaned));
      } catch (e) {
        setError(e.message || "The judge is deliberating longer than expected.");
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    })();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 font-body flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <p className="font-display italic text-2xl text-stone-400 mb-6">{error}</p>
          <button
            onClick={onRestart}
            className="px-6 py-3 bg-amber-500 text-stone-950 font-display text-lg"
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  if (!judgment) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 font-body grain flex items-center justify-center">
        <div className="text-center">
          <div className="flex gap-2 justify-center mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 dot-1"></span>
            <span className="w-2 h-2 rounded-full bg-amber-500 dot-2"></span>
            <span className="w-2 h-2 rounded-full bg-amber-500 dot-3"></span>
          </div>
          <p className="font-display italic text-2xl text-stone-400">The judge is deliberating…</p>
        </div>
      </div>
    );
  }

  const { scores, verdict, strengths, weaknesses, advice } = judgment;
  const total = Object.values(scores).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-body grain">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-12 fade-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-amber-500"></div>
            <span className="font-mono text-xs tracking-widest text-amber-500 uppercase">
              The Verdict
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-light mb-6">
            <em className="text-amber-500">{total}</em>
            <span className="text-stone-600 text-3xl">/50</span>
          </h1>
          <p className="font-display italic text-xl text-stone-300 leading-relaxed">"{verdict}"</p>
        </div>

        {/* Scores */}
        <section className="mb-12 fade-up" style={{ animationDelay: "0.15s" }}>
          <h2 className="font-mono text-xs uppercase tracking-widest text-stone-500 mb-5">
            Scorecard
          </h2>
          <div className="space-y-4">
            {Object.entries(scores).map(([key, val]) => (
              <div key={key}>
                <div className="flex items-baseline justify-between mb-1.5">
                  <span className="font-display text-lg">{SCORE_LABELS[key] || key}</span>
                  <span className="font-mono text-sm">
                    <span className="text-amber-500">{val}</span>
                    <span className="text-stone-600">/10</span>
                  </span>
                </div>
                <div className="h-px bg-stone-900 relative">
                  <div
                    className="absolute left-0 bg-amber-500"
                    style={{ width: `${val * 10}%`, height: "2px", top: "-0.5px" }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Strengths */}
        <section className="mb-10 fade-up" style={{ animationDelay: "0.3s" }}>
          <h2 className="font-mono text-xs uppercase tracking-widest text-emerald-500 mb-4">
            What Worked
          </h2>
          <ul className="space-y-2">
            {strengths.map((s, i) => (
              <li key={i} className="flex gap-4 text-stone-300">
                <span className="font-display text-emerald-500 text-xl leading-none">+</span>
                <span className="font-display text-lg leading-relaxed">{s}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Weaknesses */}
        <section className="mb-10 fade-up" style={{ animationDelay: "0.4s" }}>
          <h2 className="font-mono text-xs uppercase tracking-widest text-rose-500 mb-4">
            What to Fix
          </h2>
          <ul className="space-y-2">
            {weaknesses.map((w, i) => (
              <li key={i} className="flex gap-4 text-stone-300">
                <span className="font-display text-rose-500 text-xl leading-none">−</span>
                <span className="font-display text-lg leading-relaxed">{w}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Advice */}
        <section className="mb-12 fade-up" style={{ animationDelay: "0.5s" }}>
          <h2 className="font-mono text-xs uppercase tracking-widest text-amber-500 mb-4">
            Coaching Note
          </h2>
          <blockquote className="border-l-2 border-amber-500 pl-5 py-2">
            <p className="font-display italic text-xl text-stone-200 leading-relaxed">{advice}</p>
          </blockquote>
        </section>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 fade-up" style={{ animationDelay: "0.6s" }}>
          <button
            onClick={onRestart}
            className="px-6 py-5 border border-stone-800 hover:border-stone-600 font-display text-lg transition-colors"
          >
            New Topic
          </button>
          <button
            onClick={onRestart}
            className="px-6 py-5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-display text-lg transition-colors"
          >
            Debate Again →
          </button>
        </div>
      </div>
    </div>
  );
}
