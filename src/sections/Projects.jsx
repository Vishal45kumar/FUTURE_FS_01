import { ExternalLink } from "lucide-react";
import { FaGithub} from "react-icons/fa";
import { projects } from "../data/profile";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <p className="mb-4 flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-wide text-signal before:inline-block before:h-2 before:w-2 before:rounded-[1px] before:bg-signal">
          03 — build log
        </p>
        <h2 className="mb-3 text-[28px] text-paper sm:text-4xl">
          Things I've shipped
        </h2>
        <p className="mb-12 max-w-135 text-base text-slate">
          Three projects spanning patient care platforms, conversational AI, and
          computer vision for agriculture.
        </p>

        <div className="flex flex-col gap-6">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className={`grid grid-cols-1 gap-3 border-line min-[721px]:grid-cols-[64px_1fr] min-[721px]:gap-7 ${
                i === 0 ? "pt-0" : "border-t pt-8"
              } pb-8`}
            >
              <div className="font-mono text-sm text-slate min-[721px]:pt-1">
                {String(i + 1).padStart(2, "0")}
              </div>

              <div>
                <div className="mb-5 flex flex-col gap-3 min-[721px]:flex-row min-[721px]:items-start min-[721px]:justify-between min-[721px]:gap-6">
                  <div>
                    <h3 className="mb-1.5 text-2xl text-paper">
                      {project.name}
                    </h3>
                    <p className="text-[14.5px] text-slate">
                      {project.tagline}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col text-left min-[721px]:items-end min-[721px]:text-right">
                    <span className="font-mono text-[22px] font-semibold text-signal">
                      {project.metric.value}
                    </span>
                    <span className="mt-0.5 whitespace-nowrap text-[11.5px] text-slate">
                      {project.metric.label}
                    </span>
                  </div>
                </div>

                <ul className="mb-5 flex max-w-160 flex-col gap-2">
                  {project.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-4.5 text-[15px] leading-[1.55] text-paper-dim before:absolute before:left-0 before:top-2.25 before:h-[1.5px] before:w-1.5 before:bg-signal"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mb-5 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded border border-line bg-paper/3 px-2.75 py-1.25 font-mono text-[12.5px] text-paper-dim"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex gap-5">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 font-mono text-[13px] text-paper-dim transition-colors hover:text-signal"
                    >
                      {link.label.toLowerCase() === "github" ? (
                        <FaGithub size={14} />
                      ) : (
                        <ExternalLink size={14} />
                      )}
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
