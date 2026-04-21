import { Fragment } from "react";
import { PHASES } from "../lib/constants.js";

export default function PhaseIndicator({ currentPhase }) {
  const currentIdx = PHASES.findIndex((p) => p.id === currentPhase);
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {PHASES.map((p, i) => (
        <Fragment key={p.id}>
          <div
            className={`font-mono text-xs uppercase tracking-wider transition-colors ${
              i === currentIdx
                ? "text-amber-500"
                : i < currentIdx
                  ? "text-stone-500"
                  : "text-stone-700"
            }`}
          >
            {p.label}
          </div>
          {i < PHASES.length - 1 && (
            <div
              className={`h-px w-6 ${i < currentIdx ? "bg-stone-500" : "bg-stone-800"}`}
            ></div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
