import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile";

const LINKS = [
  { id: "hero", label: "Profile" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Build" },
  { id: "achievements", label: "Record" },
  { id: "contact", label: "Connect" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNav = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-100 border-b border-line bg-ink/85 backdrop-blur-md">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <div className="flex h-18 items-center justify-between">
          <a
            href="#hero"
            className="font-mono text-lg font-semibold tracking-tight text-paper"
            onClick={(e) => {
              e.preventDefault();
              handleNav("hero");
            }}
          >
            {profile.name.split(" ")[0].toLowerCase()}
            <span className="text-signal">.</span>
          </a>

          <nav className="hidden gap-7 min-[861px]:flex" aria-label="Primary">
            {LINKS.map((link) => (
              <button
                key={link.id}
                className="font-mono text-[13px] uppercase tracking-wide text-paper-dim transition-colors hover:text-signal"
                onClick={() => handleNav(link.id)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <a
            className="hidden items-center gap-2 rounded border border-line px-5.5 py-3.25 font-mono text-sm font-medium text-paper transition-all hover:border-signal hover:text-signal min-[861px]:inline-flex"
            href={`mailto:${profile.email}`}
          >
            Say hello
          </a>

          <button
            className="text-paper min-[861px]:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="flex flex-col gap-1 border-t border-line px-5 pb-6 pt-4">
          {LINKS.map((link) => (
            <button
              key={link.id}
              className="border-b border-line px-1 py-3 text-left font-mono text-sm uppercase tracking-wide text-paper-dim"
              onClick={() => handleNav(link.id)}
            >
              {link.label}
            </button>
          ))}
          <a
            className="mt-3.5 inline-flex items-center justify-center gap-2 rounded bg-signal px-5.5 py-3.25 font-mono text-sm font-medium text-ink"
            href={`mailto:${profile.email}`}
          >
            Say hello
          </a>
        </div>
      )}
    </header>
  );
}
