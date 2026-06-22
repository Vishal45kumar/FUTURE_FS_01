import { useEffect, useState } from "react";

const LABELS = [
  { key: "fullstack", text: "Full-Stack", confidence: 0.94 },
  { key: "ml", text: "Deep Learning", confidence: 0.94 },
];

// Fixed layout for a small 3-layer node graph
const INPUT_NODES = 5;
const HIDDEN_NODES = 4;
const OUTPUT_NODES = 2;

const layerX = { input: 40, hidden: 150, output: 260 };

function nodeY(count, height, index) {
  const gap = height / (count + 1);
  return gap * (index + 1);
}

export default function InferenceVisual() {
  const [activeOutput, setActiveOutput] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveOutput((v) => (v + 1) % OUTPUT_NODES);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  const height = 280;
  const inputCoords = Array.from({ length: INPUT_NODES }, (_, i) => ({
    x: layerX.input,
    y: nodeY(INPUT_NODES, height, i),
  }));
  const hiddenCoords = Array.from({ length: HIDDEN_NODES }, (_, i) => ({
    x: layerX.hidden,
    y: nodeY(HIDDEN_NODES, height, i),
  }));
  const outputCoords = Array.from({ length: OUTPUT_NODES }, (_, i) => ({
    x: layerX.output,
    y: nodeY(OUTPUT_NODES, height, i),
  }));

  return (
    <div className="rounded-[10px] border border-line bg-ink-raised px-6 pb-5.5 pt-7">
      <svg
        viewBox="0 0 320 280"
        width="100%"
        height="100%"
        role="img"
        aria-label="Animated diagram representing a neural network classifying skills"
      >
        {/* connections: input -> hidden */}
        {inputCoords.map((a, ai) =>
          hiddenCoords.map((b, bi) => (
            <line
              key={`ih-${ai}-${bi}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className="stroke-line opacity-0 animate-fade-in"
              style={{ strokeWidth: 1, animationDelay: `${(ai + bi) * 0.08}s` }}
            />
          )),
        )}
        {/* connections: hidden -> output */}
        {hiddenCoords.map((a, ai) =>
          outputCoords.map((b, bi) => (
            <line
              key={`ho-${ai}-${bi}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              className={`opacity-0 animate-fade-in ${
                bi === activeOutput
                  ? "stroke-signal-dim animate-edge-pulse"
                  : "stroke-line"
              }`}
              style={{ strokeWidth: 1, animationDelay: `${(ai + bi) * 0.08}s` }}
            />
          )),
        )}

        {/* input nodes */}
        {inputCoords.map((n, i) => (
          <circle
            key={`in-${i}`}
            cx={n.x}
            cy={n.y}
            r="5"
            className="fill-ink-raised stroke-slate opacity-0 animate-fade-in"
            style={{ strokeWidth: 1.4, animationDelay: `${i * 0.12}s` }}
          />
        ))}
        {/* hidden nodes */}
        {hiddenCoords.map((n, i) => (
          <circle
            key={`hd-${i}`}
            cx={n.x}
            cy={n.y}
            r="6"
            className="fill-ink-raised stroke-paper-dim opacity-0 animate-fade-in"
            style={{ strokeWidth: 1.4, animationDelay: `${i * 0.12 + 0.2}s` }}
          />
        ))}
        {/* output nodes */}
        {outputCoords.map((n, i) => (
          <circle
            key={`out-${i}`}
            cx={n.x}
            cy={n.y}
            r="7"
            className={`stroke-amber transition-colors duration-300 ${
              i === activeOutput
                ? "fill-signal stroke-signal"
                : "fill-ink-raised"
            }`}
            style={{ strokeWidth: 1.4 }}
          />
        ))}
      </svg>

      <div className="mt-2 flex flex-col gap-3.5">
        {LABELS.map((label, i) => (
          <div
            key={label.key}
            className={`grid grid-cols-[100px_1fr_44px] items-center gap-2.5 transition-opacity duration-500 ${
              i === activeOutput ? "opacity-100" : "opacity-55"
            }`}
          >
            <span className="font-mono text-[12.5px] text-paper-dim">
              {label.text}
            </span>
            <div className="h-1.5 overflow-hidden rounded bg-paper/8">
              <div
                className="h-full rounded bg-signal transition-all duration-700"
                style={{
                  width:
                    i === activeOutput ? `${label.confidence * 100}%` : "8%",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
