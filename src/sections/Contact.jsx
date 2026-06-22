import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { profile } from "../data/profile";

// Replace with your own Formspree endpoint (see README for setup —
// it's free and takes ~2 minutes at https://formspree.io).
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

const initialState = { name: "", email: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(initialState);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      if (res.ok) {
        setStatus("success");
        setValues(initialState);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto grid max-w-page grid-cols-1 gap-10 px-5 sm:px-8 min-[861px]:grid-cols-[0.85fr_1.15fr] min-[861px]:gap-14">
        <div>
          <p className="mb-4 flex items-center gap-2.5 font-mono text-[13px] uppercase tracking-wide text-signal before:inline-block before:h-2 before:w-2 before:rounded-[1px] before:bg-signal">
            05 — connect
          </p>
          <h2 className="mb-3 text-[28px] text-paper sm:text-4xl">
            Let's build something
          </h2>
          <p className="mb-2 max-w-[540px] text-base text-slate">
            Open to internships, full-time roles, and collaboration on
            full-stack or ML projects. Drop a message — it lands straight in my
            inbox.
          </p>

          <ul className="mt-4 flex flex-col gap-4">
            <li className="flex items-center gap-3 text-[15px] text-paper-dim">
              <Mail size={16} className="flex-shrink-0 text-signal" />
              <a href={`mailto:${profile.email}`} className="hover:text-signal">
                {profile.email}
              </a>
            </li>
            <li className="flex items-center gap-3 text-[15px] text-paper-dim">
              <Phone size={16} className="flex-shrink-0 text-signal" />
              <a href={`tel:${profile.phone}`} className="hover:text-signal">
                {profile.phone}
              </a>
            </li>
            <li className="flex items-center gap-3 text-[15px] text-paper-dim">
              <MapPin size={16} className="flex-shrink-0 text-signal" />
              <span>{profile.location}</span>
            </li>
          </ul>
        </div>

        <form
          className="flex flex-col gap-[18px] rounded-[10px] border border-line bg-ink-raised p-8"
          onSubmit={handleSubmit}
        >
          <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="font-mono text-xs uppercase tracking-wide text-slate"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={values.name}
              onChange={handleChange}
              placeholder="Your name"
              autoComplete="name"
              className="rounded border border-line bg-ink px-3.5 py-3 font-body text-[15px] text-paper placeholder:text-slate focus:border-signal focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="font-mono text-xs uppercase tracking-wide text-slate"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={values.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
              className="rounded border border-line bg-ink px-3.5 py-3 font-body text-[15px] text-paper placeholder:text-slate focus:border-signal focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="message"
              className="font-mono text-xs uppercase tracking-wide text-slate"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={values.message}
              onChange={handleChange}
              placeholder="What are you building?"
              className="resize-y rounded border border-line bg-ink px-3.5 py-3 font-body text-[15px] text-paper placeholder:text-slate focus:border-signal focus:outline-none"
            />
          </div>

          <button
            className="mt-1.5 inline-flex items-center justify-center gap-2 rounded bg-signal px-[22px] py-[13px] font-mono text-sm font-medium text-ink transition-all hover:-translate-y-px hover:bg-[#54e4cb] disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? (
              "Sending…"
            ) : (
              <>
                <Send size={16} /> Send message
              </>
            )}
          </button>

          {status === "success" && (
            <p className="-mt-1 flex items-center gap-2 text-[13.5px] text-signal">
              <CheckCircle2 size={16} /> Message sent — I'll get back to you
              soon.
            </p>
          )}
          {status === "error" && (
            <p className="-mt-1 flex items-center gap-2 text-[13.5px] text-danger">
              <AlertCircle size={16} /> Something went wrong. Email me directly
              instead.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
