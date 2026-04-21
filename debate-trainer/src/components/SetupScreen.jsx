import { useState } from "react";
import { PRESET_TOPICS, DIFFICULTY_DESC } from "../lib/constants.js";

export default function SetupScreen({ onStart }) {
  const [topic, setTopic] = useState(PRESET_TOPICS[0]);
  const [customTopic, setCustomTopic] = useState("");
  const [stance, setStance] = useState("pro");
  const [difficulty, setDifficulty] = useState("intermediate");
  const [useCustom, setUseCustom] = useState(false);

  const finalTopic = useCustom ? customTopic.trim() : topic;
  const canStart = finalTopic.length > 5;

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-body grain">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-16 fade-up">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-px bg-amber-500"></div>
            <span className="font-mono text-xs tracking-widest text-amber-500 uppercase">
              The Forum
            </span>
          </div>
          <h1 className="font-display text-6xl md:text-7xl font-light tracking-tight leading-none mb-4">
            Debate
            <br />
            <em className="text-amber-500 font-normal">Trainer</em>
          </h1>
          <p className="text-stone-400 text-lg max-w-xl font-light">
            Sharpen your argument against a worthy opponent. Choose your ground, pick your side,
            and defend it.
          </p>
        </div>

        {/* Topic */}
        <section className="mb-12 fade-up" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-display text-2xl">The Resolution</h2>
            <button
              onClick={() => setUseCustom(!useCustom)}
              className="font-mono text-xs uppercase tracking-wider text-stone-500 hover:text-amber-500 transition-colors"
            >
              {useCustom ? "← Use preset" : "Write your own →"}
            </button>
          </div>
          {!useCustom ? (
            <div className="space-y-2">
              {PRESET_TOPICS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTopic(t)}
                  className={`w-full text-left px-5 py-4 border transition-all ${
                    topic === t
                      ? "border-amber-500 bg-amber-500/5 text-stone-100"
                      : "border-stone-800 text-stone-400 hover:border-stone-600 hover:text-stone-200"
                  }`}
                >
                  <span className="font-display text-lg italic">"{t}"</span>
                </button>
              ))}
            </div>
          ) : (
            <textarea
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="Enter your resolution…  e.g. 'Cryptocurrency is a net positive for the global economy'"
              className="w-full px-5 py-4 bg-transparent border border-stone-800 focus:border-amber-500 font-display text-lg italic text-stone-100 placeholder:text-stone-600 min-h-28 resize-none"
            />
          )}
        </section>

        {/* Stance */}
        <section className="mb-12 fade-up" style={{ animationDelay: "0.2s" }}>
          <h2 className="font-display text-2xl mb-4">Your Position</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setStance("pro")}
              className={`px-6 py-8 border transition-all text-left ${
                stance === "pro"
                  ? "border-emerald-500/60 bg-emerald-500/5"
                  : "border-stone-800 hover:border-stone-600"
              }`}
            >
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-500 mb-2">
                Affirmative
              </div>
              <div className="font-display text-3xl">Pro</div>
              <div className="text-sm text-stone-500 mt-2">You defend the resolution.</div>
            </button>
            <button
              onClick={() => setStance("con")}
              className={`px-6 py-8 border transition-all text-left ${
                stance === "con"
                  ? "border-rose-500/60 bg-rose-500/5"
                  : "border-stone-800 hover:border-stone-600"
              }`}
            >
              <div className="font-mono text-xs uppercase tracking-widest text-rose-500 mb-2">
                Negative
              </div>
              <div className="font-display text-3xl">Con</div>
              <div className="text-sm text-stone-500 mt-2">You oppose the resolution.</div>
            </button>
          </div>
        </section>

        {/* Difficulty */}
        <section className="mb-12 fade-up" style={{ animationDelay: "0.3s" }}>
          <h2 className="font-display text-2xl mb-4">Opponent Skill</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {["novice", "intermediate", "expert"].map((d) => (
              <button
                key={d}
                onClick={() => setDifficulty(d)}
                className={`px-4 py-4 border transition-all text-left ${
                  difficulty === d
                    ? "border-amber-500 bg-amber-500/5"
                    : "border-stone-800 hover:border-stone-600"
                }`}
              >
                <div className="font-display text-xl capitalize mb-1">{d}</div>
                <div className="text-xs text-stone-500 leading-relaxed">{DIFFICULTY_DESC[d]}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Start */}
        <div className="fade-up" style={{ animationDelay: "0.4s" }}>
          <button
            onClick={() => canStart && onStart({ topic: finalTopic, stance, difficulty })}
            disabled={!canStart}
            className="w-full px-8 py-6 bg-amber-500 hover:bg-amber-400 disabled:bg-stone-800 disabled:text-stone-600 text-stone-950 font-display text-2xl transition-colors"
          >
            Begin the Debate →
          </button>
          <p className="text-center text-xs text-stone-600 mt-4 font-mono uppercase tracking-widest">
            Four phases · Opening · Two rebuttals · Closing
          </p>
        </div>
      </div>
    </div>
  );
}
