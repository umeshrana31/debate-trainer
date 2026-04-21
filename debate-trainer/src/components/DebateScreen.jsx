import { useState, useEffect, useRef } from "react";
import { PHASES } from "../lib/constants.js";
import { callClaude } from "../lib/api.js";
import { buildOpponentSystem } from "../lib/prompts.js";
import Message from "./Message.jsx";
import PhaseIndicator from "./PhaseIndicator.jsx";

export default function DebateScreen({ config, onFinish }) {
  const [transcript, setTranscript] = useState([]);
  const [currentPhase, setCurrentPhase] = useState("opening");
  const [userInput, setUserInput] = useState("");
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [error, setError] = useState(null);
  const transcriptEndRef = useRef(null);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [transcript, isAiThinking]);

  const phaseIdx = PHASES.findIndex((p) => p.id === currentPhase);
  const currentPhaseInfo = PHASES[phaseIdx];
  const debateComplete =
    transcript.filter((m) => m.speaker === "ai").length >= PHASES.length;

  async function handleSubmit() {
    const text = userInput.trim();
    if (text.length < 20) {
      setError("Make your case — at least a couple of sentences.");
      return;
    }
    setError(null);
    const newUserMsg = { speaker: "user", text, phase: currentPhase };
    const updatedTranscript = [...transcript, newUserMsg];
    setTranscript(updatedTranscript);
    setUserInput("");
    setIsAiThinking(true);

    try {
      const history = updatedTranscript.map((m) => ({
        role: m.speaker === "user" ? "user" : "assistant",
        content: m.text,
      }));
      const system = buildOpponentSystem({
        topic: config.topic,
        userStance: config.stance,
        difficulty: config.difficulty,
        phase: currentPhase,
      });
      const aiText = await callClaude(history, system);
      const aiMsg = { speaker: "ai", text: aiText, phase: currentPhase };
      const finalTranscript = [...updatedTranscript, aiMsg];
      setTranscript(finalTranscript);

      if (phaseIdx < PHASES.length - 1) {
        setCurrentPhase(PHASES[phaseIdx + 1].id);
      } else {
        setTimeout(() => onFinish(finalTranscript), 1200);
      }
    } catch (e) {
      setError(e.message || "The opponent is silent. Check your connection and try again.");
    } finally {
      setIsAiThinking(false);
    }
  }

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-body grain">
      {/* Top bar */}
      <div className="sticky top-0 z-10 bg-stone-950/95 backdrop-blur border-b border-stone-900">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-6 h-px bg-amber-500"></div>
              <span className="font-mono text-xs tracking-widest text-amber-500 uppercase">
                Resolution
              </span>
            </div>
            <span className="font-mono text-xs text-stone-500 uppercase tracking-wider">
              {config.difficulty} · You: {config.stance}
            </span>
          </div>
          <p className="font-display italic text-lg text-stone-200 mb-3">"{config.topic}"</p>
          <PhaseIndicator currentPhase={currentPhase} />
        </div>
      </div>

      {/* Transcript */}
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-10">
        {transcript.length === 0 && (
          <div className="text-center py-16">
            <p className="font-display italic text-2xl text-stone-400 mb-3">
              The floor is yours.
            </p>
            <p className="text-sm text-stone-600">{currentPhaseInfo.hint}</p>
          </div>
        )}
        {transcript.map((m, i) => (
          <Message key={i} speaker={m.speaker} text={m.text} stance={config.stance} />
        ))}
        {isAiThinking && <Message speaker="ai" text="" stance={config.stance} isLoading />}
        <div ref={transcriptEndRef}></div>
      </div>

      {/* Input */}
      {!isAiThinking && !debateComplete && (
        <div className="sticky bottom-0 bg-gradient-to-t from-stone-950 via-stone-950 to-stone-950/80 pt-4 pb-6 border-t border-stone-900">
          <div className="max-w-4xl mx-auto px-6">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs uppercase tracking-widest text-amber-500">
                {currentPhaseInfo.label}
              </span>
              <span className="font-mono text-xs text-stone-600">{userInput.length} chars</span>
            </div>
            <p className="text-xs text-stone-500 mb-3 italic">{currentPhaseInfo.hint}</p>
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) handleSubmit();
              }}
              placeholder="Make your case…"
              className="w-full px-5 py-4 bg-stone-900/50 border border-stone-800 focus:border-amber-500 font-display text-lg text-stone-100 placeholder:text-stone-600 min-h-32 resize-none"
            />
            {error && <p className="text-rose-400 text-sm mt-2">{error}</p>}
            <div className="flex items-center justify-between mt-3">
              <span className="font-mono text-xs text-stone-600 uppercase tracking-wider">
                ⌘ / Ctrl + Enter to submit
              </span>
              <button
                onClick={handleSubmit}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-display text-lg transition-colors"
              >
                Submit →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
