import { ArrowDown, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../data/profile";
import InferenceVisual from "../components/InferenceVisual";

export default function Hero() {
  return (
    <section
      id="hero"
      className="border-b border-line pb-16 pt-10 sm:pt-22"
    >
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 min-[981px]:grid-cols-[1.1fr_0.9fr] min-[981px]:gap-12">
          <div>
            <p className="mb-4 flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-wide text-signal before:inline-block before:h-2 before:w-2 before:rounded-[1px] before:bg-signal">
              {profile.location} · open to opportunities
            </p>
            <h1 className="mb-3.5 text-[40px] leading-[1.1] text-paper sm:text-[52px] lg:text-[68px]">
              {profile.name}
            </h1>
            <p className="mb-6 font-mono text-[15px] tracking-tight text-signal">
              {profile.role} · {profile.tagline}
            </p>
            <p className="mb-9 max-w-135 text-[17px] leading-[1.65] text-paper-dim">
              {profile.summary}
            </p>

            <div className="mb-8 flex flex-wrap gap-3.5">
              <a
                className="inline-flex items-center gap-2 rounded bg-signal px-5.5 py-3.25 font-mono text-sm font-medium text-ink transition-all hover:-translate-y-px hover:bg-[#54e4cb]"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Start a conversation
              </a>
              <a
                className="inline-flex items-center gap-2 rounded border border-line px-5.5 py-3.25 font-mono text-sm font-medium text-paper transition-all hover:border-signal hover:text-signal"
                href="/Vishal_Kumar_Resume.pdf"
                download
              >
                <Download size={16} /> Resume
              </a>
            </div>

            <div className="flex gap-4.5 text-slate">
              <a
                href={profile.github}
                aria-label="GitHub profile"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-signal"
              >
                <FaGithub size={20} />
              </a>
              <a
                href={profile.linkedin}
                aria-label="LinkedIn profile"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-signal"
              >
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          <InferenceVisual />
        </div>

        <a
          href="#stack"
          className="mx-auto mt-14 flex w-fit animate-bob items-center gap-2 font-mono text-xs uppercase tracking-wide text-slate"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("stack")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <span>scroll</span>
          <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
}
