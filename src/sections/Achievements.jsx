import { Award, GraduationCap, BadgeCheck, Users } from "lucide-react";
import {
  achievements,
  education,
  certifications,
  extracurricular,
} from "../data/profile";

export default function Achievements() {
  return (
    <section id="achievements" className="border-b border-line py-16 sm:py-24">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <p className="mb-4 flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-wide text-signal before:inline-block before:h-2 before:w-2 before:rounded-[1px] before:bg-signal">
          04 — record
        </p>
        <h2 className="mb-3 text-[28px] text-paper sm:text-4xl">
          Track record
        </h2>
        <p className="mb-12 max-w-[540px] text-base text-slate">
          Academics, recognitions, and the communities I show up for.
        </p>

        <div className="grid grid-cols-1 gap-9 min-[861px]:grid-cols-2 min-[861px]:gap-x-14 min-[861px]:gap-y-10">
          <div>
            <h3 className="mb-5 flex items-center gap-2.5 border-b border-line pb-3.5 text-base text-paper [&>svg]:text-signal">
              <Award size={18} /> Achievements
            </h3>
            <ul className="flex flex-col gap-3.5">
              {achievements.map((a) => (
                <li
                  key={a.title}
                  className="flex flex-col gap-1 text-[15px] leading-[1.4] text-paper-dim"
                >
                  <span className="font-mono text-[13px] text-slate">
                    {a.year}
                  </span>
                  <span>{a.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2.5 border-b border-line pb-3.5 text-base text-paper [&>svg]:text-signal">
              <GraduationCap size={18} /> Education
            </h3>
            <ul className="flex flex-col gap-3.5">
              {education.map((e) => (
                <li
                  key={e.institution + e.period}
                  className="flex flex-col gap-1"
                >
                  <div className="flex justify-between gap-4">
                    <span className="text-[15px] text-paper-dim">
                      {e.degree}
                    </span>
                    <span className="flex-shrink-0 pt-px font-mono text-[13px] text-slate">
                      {e.period}
                    </span>
                  </div>
                  <span className="text-[13px] text-slate">
                    {e.institution} · {e.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2.5 border-b border-line pb-3.5 text-base text-paper [&>svg]:text-signal">
              <BadgeCheck size={18} /> Certifications
            </h3>
            <ul className="flex flex-col gap-3.5">
              {certifications.map((c) => (
                <li
                  key={c.title}
                  className="flex flex-col gap-1 text-[15px] text-paper-dim"
                >
                  <span>{c.title}</span>
                  <span className="text-[13px] text-slate">{c.issuer}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2.5 border-b border-line pb-3.5 text-base text-paper [&>svg]:text-signal">
              <Users size={18} /> Extracurricular
            </h3>
            <ul className="flex flex-col gap-3.5">
              {extracurricular.map((x) => (
                <li
                  key={x.org}
                  className="flex flex-col gap-1 text-[15px] text-paper-dim"
                >
                  <span>
                    {x.role}, {x.org}
                  </span>
                  <span className="text-[13px] text-slate">{x.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
