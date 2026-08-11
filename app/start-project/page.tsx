"use client";

import { useState } from "react";
import Navbar from "@/components/navbar";

export default function StartProject() {
 const [projectType, setProjectType] = useState("");
const [submitting, setSubmitting] = useState(false);
const [submitted, setSubmitted] = useState(false);
const [error, setError] = useState("");

async function handleSubmit(
  event: React.FormEvent<HTMLFormElement>
) {
  event.preventDefault();

  setSubmitting(true);
  setError("");

  const form = event.currentTarget;
  const formData = new FormData(form);

  try {
    const response = await fetch(
      "https://formspree.io/f/xkjwryzj",
      {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error("Submission failed");
    }

    setSubmitted(true);
    form.reset();
    setProjectType("");
  } catch {
    setError(
      "Something went wrong. Please try again or email us directly."
    );
  } finally {
    setSubmitting(false);
  }
}

  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <Navbar />

      <section className="relative px-6 pb-24 pt-36 md:px-10">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.1]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(250,204,21,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,0.16) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Glow */}
        <div className="absolute left-1/2 top-24 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-yellow-400/[0.08] blur-[120px]" />

        <div className="relative mx-auto max-w-6xl">
          {/* Intro */}
          <div className="max-w-3xl">
            <div className="mb-7 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-yellow-400 shadow-[0_0_16px_rgba(250,204,21,0.8)]" />
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                Project Intake / 01
              </p>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl md:text-7xl">
              Tell us what you&apos;re
              <span className="block bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text pb-2 text-transparent">
                building.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-8 text-neutral-400 md:text-lg">
              Share the idea, what you need, and where you want to take it.
              We&apos;ll review the project and reach out with the next steps.
            </p>
          </div>

          {/* Main form panel */}
          <div className="mt-14 grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
            {/* Left info rail */}
            <aside className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl">
              <div className="absolute -left-16 -top-16 h-52 w-52 rounded-full bg-yellow-400/[0.08] blur-[70px]" />

              <div className="relative">
                <p className="font-mono text-xs text-yellow-400">
                  PROJECT / FLOW
                </p>

                <div className="mt-8 space-y-6">
                  {[
                    ["01", "Tell us the idea"],
                    ["02", "We review the scope"],
                    ["03", "We discuss timeline + quote"],
                    ["04", "We build"],
                  ].map(([number, label]) => (
                    <div
                      key={number}
                      className="flex items-center gap-4 border-b border-white/10 pb-5"
                    >
                      <span className="font-mono text-xs text-neutral-600">
                        {number}
                      </span>

                      <p className="text-sm text-neutral-300">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 rounded-2xl border border-yellow-400/20 bg-yellow-400/[0.05] p-5">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-yellow-400">
                    Not sure what you need?
                  </p>

                  <p className="mt-3 text-sm leading-6 text-neutral-400">
                    That&apos;s fine. Give us the idea in plain language and
                    we&apos;ll help figure out the technical side.
                  </p>
                </div>
              </div>
            </aside>

            {/* Form */}
           <form
  onSubmit={handleSubmit}
  className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl md:p-8"
>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                    Name *
                  </label>
                  <input
  name="name"
  required
  type="text"
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm outline-none transition placeholder:text-neutral-700 focus:border-yellow-400/40"
                  />
                </div>

                <div>
                  <label className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                    Email *
                  </label>
                  <input
  name="email"
  required
  type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm outline-none transition placeholder:text-neutral-700 focus:border-yellow-400/40"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  Company / Brand
                </label>
                <input
  name="company"
  type="text"
                  placeholder="Optional"
                  className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm outline-none transition placeholder:text-neutral-700 focus:border-yellow-400/40"
                />
              </div>

              <div className="mt-6">
                <label className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  Project Type *
                </label>

                <select
                  required
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-black/70 px-4 py-4 text-sm outline-none transition focus:border-yellow-400/40"
                >
                  <option value="">Select a project type</option>
                  <option value="website">Website</option>
                  <option value="mobile-app">Mobile App</option>
                  <option value="software">Custom Software</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="mt-6">
                <label className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                  Project Details *
                </label>

                <textarea
  name="projectDetails"
  required
                  rows={7}
                  placeholder="What are you trying to build? What should it do?"
                  className="w-full resize-none rounded-xl border border-white/10 bg-black/40 px-4 py-4 text-sm leading-7 outline-none transition placeholder:text-neutral-700 focus:border-yellow-400/40"
                />
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                    Budget
                  </label>

                  <select
  name="budget" className="w-full rounded-xl border border-white/10 bg-black/70 px-4 py-4 text-sm outline-none transition focus:border-yellow-400/40">
                    <option value="">Not sure yet</option>
                    <option value="under-1k">Under $1,000</option>
                    <option value="1k-2.5k">$1,000 – $2,500</option>
                    <option value="2.5k-5k">$2,500 – $5,000</option>
                    <option value="5k-plus">$5,000+</option>
                  </select>
                </div>

                <div>
                  <label className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                    Timeline
                  </label>

                  <select
  name="timeline" className="w-full rounded-xl border border-white/10 bg-black/70 px-4 py-4 text-sm outline-none transition focus:border-yellow-400/40">
                    <option value="">I&apos;m flexible</option>
                    <option value="asap">As soon as possible</option>
                    <option value="month">Within 1 month</option>
                    <option value="1-3-months">1–3 months</option>
                    <option value="3-plus">3+ months</option>
                  </select>
                </div>
              </div>

              <button
  type="submit"
  disabled={submitting}
  className="mt-8 w-full rounded-full border border-yellow-400/30 bg-yellow-400/10 px-8 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-yellow-300 transition hover:-translate-y-1 hover:bg-yellow-400/20 disabled:cursor-not-allowed disabled:opacity-50"
>
  {submitting ? "Sending..." : "Submit Project"}
</button>

{submitted && (
  <div className="mt-5 rounded-2xl border border-yellow-400/20 bg-yellow-400/[0.06] p-4 text-center">
    <p className="text-sm font-medium text-yellow-300">
      Project received.
    </p>

    <p className="mt-1 text-xs text-neutral-500">
      Thanks for reaching out. We&apos;ll review your request and get back to you soon.
    </p>
  </div>
)}

{error && (
  <p className="mt-5 text-center text-sm text-red-400">
    {error}
  </p>
)}

              <p className="mt-5 text-center text-xs leading-5 text-neutral-600">
                No commitment. We&apos;ll review the request before discussing
                pricing or next steps.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}