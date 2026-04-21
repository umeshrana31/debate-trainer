import { useState } from "react";
import SetupScreen from "./components/SetupScreen.jsx";
import DebateScreen from "./components/DebateScreen.jsx";
import FeedbackScreen from "./components/FeedbackScreen.jsx";

/**
 * App state machine:
 *   setup   → user picks topic, stance, difficulty
 *   debate  → user debates the AI across four phases
 *   feedback → AI judge scores and coaches the user
 */
export default function App() {
  const [stage, setStage] = useState("setup");
  const [config, setConfig] = useState(null);
  const [transcript, setTranscript] = useState([]);

  function handleStart(cfg) {
    setConfig(cfg);
    setTranscript([]);
    setStage("debate");
  }

  function handleFinishDebate(finalTranscript) {
    setTranscript(finalTranscript);
    setStage("feedback");
  }

  function handleRestart() {
    setStage("setup");
    setConfig(null);
    setTranscript([]);
  }

  if (stage === "setup") return <SetupScreen onStart={handleStart} />;
  if (stage === "debate") return <DebateScreen config={config} onFinish={handleFinishDebate} />;
  return <FeedbackScreen config={config} transcript={transcript} onRestart={handleRestart} />;
}
