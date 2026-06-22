import { useEffect, useState } from "react";

const STAGES = [
  { id: "hero", label: "profile" },
  { id: "stack", label: "stack" },
  { id: "projects", label: "build" },
  { id: "achievements", label: "record" },
  { id: "contact", label: "connect" },
];

export default function ProcessRail() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const sections = STAGES.map((s) => document.getElementById(s.id)).filter(
      Boolean,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="group fixed left-10 top-1/2 z-50 hidden -translate-y-1/2 min-[981px]:block"
      aria-label="Page sections"
    >
      <ol className="flex flex-col">
        {STAGES.map((stage, i) => {
          const isActive = stage.id === active;
          const activeIndex = STAGES.findIndex((s) => s.id === active);
          const isComplete = i < activeIndex;
          return (
            <li key={stage.id} className="flex flex-col items-start">
              <button
                className={`flex items-center gap-3 py-[7px] transition-colors ${
                  isActive ? "text-signal" : "text-slate hover:text-paper"
                }`}
                onClick={() => handleClick(stage.id)}
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  className={`h-[9px] w-[9px] flex-shrink-0 rounded-full border-[1.5px] transition-all ${
                    isActive
                      ? "border-signal bg-signal shadow-[0_0_0_4px_rgba(62,217,194,0.18)]"
                      : isComplete
                        ? "border-signal-dim bg-signal-dim"
                        : "border-slate bg-transparent"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`overflow-hidden whitespace-nowrap font-mono text-xs uppercase tracking-wide transition-all ${
                    isActive
                      ? "w-auto opacity-100"
                      : "w-0 opacity-0 group-hover:w-auto group-hover:opacity-100"
                  }`}
                >
                  {stage.label}
                </span>
              </button>
              {i < STAGES.length - 1 && (
                <span
                  className="ml-[4.5px] h-[22px] w-px bg-line"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
