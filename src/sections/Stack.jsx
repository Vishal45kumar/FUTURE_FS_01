import { skills } from "../data/profile";

export default function Stack() {
  const entries = Object.entries(skills);

  return (
    <section id="stack" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <p className="mb-4 flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-wide text-signal before:inline-block before:h-2 before:w-2 before:rounded-[1px] before:bg-signal">
          02 — capabilities
        </p>
        <h2 className="mb-3 text-[28px] text-paper sm:text-4xl">
          What I build with
        </h2>
        <p className="mb-12 max-w-[540px] text-base text-slate">
          Languages, frameworks, and concepts I reach for across full-stack
          products and deep learning systems.
        </p>

        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(([category, items]) => (
            <div
              key={category}
              className="rounded-lg border border-line bg-ink-raised px-[22px] py-6 transition-colors hover:border-signal-dim"
            >
              <h3 className="mb-4 font-mono text-[13px] tracking-wide text-amber">
                {category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-line bg-paper/[0.03] px-[11px] py-[5px] font-mono text-[12.5px] text-paper-dim"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
