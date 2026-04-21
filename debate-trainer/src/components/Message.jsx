export default function Message({ speaker, text, stance, isLoading }) {
  const isUser = speaker === "user";
  const accentColor = isUser
    ? stance === "pro"
      ? "text-emerald-500"
      : "text-rose-500"
    : stance === "pro"
      ? "text-rose-500"
      : "text-emerald-500";
  const borderColor = isUser
    ? stance === "pro"
      ? "border-emerald-500/30"
      : "border-rose-500/30"
    : stance === "pro"
      ? "border-rose-500/30"
      : "border-emerald-500/30";

  return (
    <div className={`fade-up ${isUser ? "ml-12 md:ml-24" : "mr-12 md:mr-24"}`}>
      <div className="flex items-baseline gap-3 mb-2">
        <span className={`font-mono text-xs uppercase tracking-widest ${accentColor}`}>
          {isUser ? "You" : "Opponent"}
        </span>
        <span className="font-mono text-xs text-stone-600">
          {isUser
            ? stance === "pro"
              ? "Affirmative"
              : "Negative"
            : stance === "pro"
              ? "Negative"
              : "Affirmative"}
        </span>
      </div>
      <div className={`border-l-2 ${borderColor} pl-5 py-2`}>
        {isLoading ? (
          <div className="flex gap-1.5 py-2">
            <span className="w-1.5 h-1.5 rounded-full bg-stone-400 dot-1"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-stone-400 dot-2"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-stone-400 dot-3"></span>
          </div>
        ) : (
          <p className="font-display text-lg leading-relaxed text-stone-200 whitespace-pre-wrap">
            {text}
          </p>
        )}
      </div>
    </div>
  );
}
