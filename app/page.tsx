import Navbar from "@/components/navbar";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <Navbar />
      <section className="relative flex min-h-screen items-center justify-center px-6 pt-28">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(250,204,21,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,0.18) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Glow */}
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/10 blur-[120px]" />

        {/* Decorative tech elements */}
        <div className="absolute left-[8%] top-[20%] hidden h-24 w-24 rounded-full border border-yellow-400/20 md:block" />
        <div className="absolute left-[11%] top-[24%] hidden h-3 w-3 rounded-full bg-yellow-400 md:block" />

        <div className="absolute right-[10%] top-[18%] hidden text-xs uppercase tracking-[0.3em] text-neutral-600 md:block">
          Digital systems / 2026
        </div>

        <div className="relative z-10 max-w-6xl text-center">
          <div className="mx-auto mb-8 flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-yellow-400 shadow-[0_0_18px_rgba(250,204,21,0.8)]" />

            <p className="text-xs font-medium uppercase tracking-[0.32em] text-neutral-300">
              BeeDot Development
            </p>
          </div>

          <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-7xl md:text-[6.5rem]">
            We build ideas into
            <span className="mt-2 block bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text pb-3 text-transparent">
  digital experiences.
</span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-neutral-400 md:text-lg">
            Websites, mobile apps, and custom software designed with purpose,
            built with precision, and made to stand out.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#work"
              className="group rounded-full border border-yellow-400/30 bg-yellow-400/10 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-yellow-300 backdrop-blur-xl transition hover:-translate-y-1 hover:border-yellow-300 hover:bg-yellow-400/20"
            >
              View Our Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-xl transition hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.08]"
            >
              Start a Project
            </a>
          </div>

          {/* Floating capability panel */}
          <div className="mx-auto mt-16 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">
            <div className="grid gap-3 sm:grid-cols-3">
              {["Websites", "Mobile Apps", "Software"].map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-xl border border-white/5 bg-black/40 px-5 py-4"
                >
                  <span className="text-xs text-neutral-600">
                    0{index + 1}
                  </span>

                  <span className="text-sm uppercase tracking-[0.18em] text-neutral-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent" />
      </section>
      {/* Featured Work */}
<section
  id="work"
  className="relative border-t border-white/10 px-6 py-28 md:px-10"
>
  <div className="mx-auto max-w-7xl">
    {/* Section heading */}
    <div className="mb-14 flex items-end justify-between gap-6">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-yellow-400">
          Selected Work
        </p>

        <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          Built to be used.
          <span className="block text-neutral-600">
            Designed to stand out.
          </span>
        </h2>
      </div>

      <p className="hidden text-xs uppercase tracking-[0.25em] text-neutral-600 md:block">
        01 / Client Work
      </p>
    </div>

    {/* Relapse Project */}
    <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
      {/* Glow */}
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-yellow-400/[0.07] blur-[100px]" />

      <div className="relative grid lg:grid-cols-[1.1fr_0.9fr]">
        {/* Visual */}
        <div className="relative min-h-[450px] overflow-hidden border-b border-white/10 bg-neutral-950 lg:border-b-0 lg:border-r">
  <div className="absolute inset-0 opacity-[0.08]"
    style={{
      backgroundImage:
        "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
      backgroundSize: "32px 32px",
    }}
  />

  <div className="relative flex min-h-[450px] items-center justify-center p-6 md:p-10">
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl transition duration-500 group-hover:-translate-y-2">
      <Image
        src="/relapse-homepage.png"
        alt="Relapse Clothing website"
        fill
        className="object-cover object-top"
      />
    </div>
  </div>
</div>

        {/* Project info */}
        <div className="relative flex flex-col justify-between p-8 md:p-12">
          <div>
            <div className="flex flex-wrap gap-2">
              {["Next.js", "TypeScript", "Stripe", "Vercel"].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-neutral-400"
                >
                  {tech}
                </span>
              ))}
            </div>

            <h3 className="mt-8 text-4xl font-semibold tracking-tight">
              Relapse Clothing
            </h3>

            <p className="mt-5 max-w-lg leading-7 text-neutral-400">
              A full-stack e-commerce experience built for a growing clothing
              brand, from product browsing and cart management to secure
              checkout and production deployment.
            </p>
          </div>

          <div className="mt-12">
            <div className="mb-8 grid grid-cols-2 gap-6 border-y border-white/10 py-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600">
                  Type
                </p>
                <p className="mt-2 text-sm text-neutral-300">
                  E-Commerce
                </p>
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600">
                  Year
                </p>
                <p className="mt-2 text-sm text-neutral-300">
                  2026
                </p>
              </div>
            </div>

            <a
              href="https://relapse-website.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-yellow-300 transition hover:-translate-y-1 hover:bg-yellow-400/20"
            >
              View Live Project
              <span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Services */}
<section
  id="services"
  className="relative border-t border-white/10 px-6 py-28 md:px-10"
>
  <div className="mx-auto max-w-7xl">
    {/* Heading */}
    <div className="grid gap-8 md:grid-cols-2 md:items-end">
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-yellow-400">
          What We Build
        </p>

        <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          From concept
          <span className="block text-neutral-600">to launch.</span>
        </h2>
      </div>

      <p className="max-w-lg leading-7 text-neutral-400 md:justify-self-end">
        We turn ideas into polished digital products through thoughtful
        design, modern development, and technology built around what the
        project actually needs.
      </p>
    </div>

    {/* Service Cards */}
    <div className="mt-16 grid gap-4 lg:grid-cols-3">
      {/* Web */}
      <div className="group relative min-h-[360px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-yellow-400/30">
        <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-yellow-400/[0.06] blur-[70px] transition group-hover:bg-yellow-400/[0.12]" />

        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-yellow-400">01</span>

            <span className="h-2 w-2 rounded-full bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.8)]" />
          </div>

          <div>
            <p className="mb-5 font-mono text-xs text-neutral-600">
              &lt;WEB /&gt;
            </p>

            <h3 className="text-3xl font-semibold">
              Web
              <span className="block text-neutral-500">Development</span>
            </h3>

            <p className="mt-5 leading-7 text-neutral-400">
              Responsive websites and web applications built to look sharp,
              perform smoothly, and work across devices.
            </p>
          </div>
        </div>
      </div>

      {/* Mobile */}
      <div className="group relative min-h-[360px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-yellow-400/30">
        <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-yellow-400/[0.06] blur-[70px] transition group-hover:bg-yellow-400/[0.12]" />

        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-yellow-400">02</span>

            <span className="h-2 w-2 rounded-full border border-neutral-600" />
          </div>

          <div>
            <p className="mb-5 font-mono text-xs text-neutral-600">
              [ MOBILE ]
            </p>

            <h3 className="text-3xl font-semibold">
              Mobile App
              <span className="block text-neutral-500">Development</span>
            </h3>

            <p className="mt-5 leading-7 text-neutral-400">
              Cross-platform mobile experiences designed around intuitive
              interfaces, real users, and scalable functionality.
            </p>
          </div>
        </div>
      </div>

      {/* Software */}
      <div className="group relative min-h-[360px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-yellow-400/30">
        <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-yellow-400/[0.06] blur-[70px] transition group-hover:bg-yellow-400/[0.12]" />

        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-yellow-400">03</span>

            <span className="font-mono text-xs text-neutral-600">
              SYS
            </span>
          </div>

          <div>
            <p className="mb-5 font-mono text-xs text-neutral-600">
              {"{ SOFTWARE }"}
            </p>

            <h3 className="text-3xl font-semibold">
              Custom
              <span className="block text-neutral-500">Software</span>
            </h3>

            <p className="mt-5 leading-7 text-neutral-400">
              Purpose-built software solutions for ideas and workflows that
              need more than an off-the-shelf product.
            </p>
          </div>
        </div>
      </div>
    </div>

    {/* Bottom system line */}
    <div className="mt-8 flex items-center gap-4 text-[10px] uppercase tracking-[0.25em] text-neutral-700">
      <span>Design</span>
      <div className="h-px flex-1 bg-white/10" />
      <span>Develop</span>
      <div className="h-px flex-1 bg-white/10" />
      <span>Deploy</span>
    </div>
  </div>
</section>
</section>

{/* About */}
<section
  id="about"
  className="relative border-t border-white/10 px-6 py-28 md:px-10"
>
  <div className="mx-auto max-w-7xl">
    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
      {/* Left */}
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-yellow-400">
          About BeeDot
        </p>

        <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
          Built for ideas
          <span className="block text-neutral-600">
            that deserve more.
          </span>
        </h2>

        <p className="mt-8 max-w-xl leading-7 text-neutral-400">
          BeeDot Development is a software and digital product studio focused
          on creating websites, mobile applications, and custom software that
          are functional, polished, and built around the people who use them.
        </p>

        <p className="mt-5 max-w-xl leading-7 text-neutral-500">
          We work from concept through launch, combining development and design
          to turn ideas into products that feel intentional instead of generic.
        </p>
      </div>

      {/* Right */}
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 md:p-8">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(250,204,21,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(250,204,21,.15) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />

        <div className="relative grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-xl">
            <p className="font-mono text-xs text-yellow-400">
              01 / APPROACH
            </p>

            <h3 className="mt-6 text-xl font-semibold">
              Design with purpose.
            </h3>

            <p className="mt-3 text-sm leading-6 text-neutral-500">
              Every interface and feature should have a reason to exist.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-xl">
            <p className="font-mono text-xs text-yellow-400">
              02 / BUILD
            </p>

            <h3 className="mt-6 text-xl font-semibold">
              Develop for real use.
            </h3>

            <p className="mt-3 text-sm leading-6 text-neutral-500">
              Products should work beyond the demo and stay maintainable as
              they grow.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-xl">
            <p className="font-mono text-xs text-yellow-400">
              03 / COLLABORATE
            </p>

            <h3 className="mt-6 text-xl font-semibold">
              Build with the client.
            </h3>

            <p className="mt-3 text-sm leading-6 text-neutral-500">
              Ideas get better when communication stays part of the process.
            </p>
          </div>

          <div className="rounded-2xl border border-yellow-400/20 bg-yellow-400/[0.06] p-6 backdrop-blur-xl">
            <p className="font-mono text-xs text-yellow-400">
              04 / SHIP
            </p>

            <h3 className="mt-6 text-xl font-semibold">
              Turn ideas into products.
            </h3>

            <p className="mt-3 text-sm leading-6 text-neutral-400">
              The goal is not just to build something. The goal is to launch
              something useful.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Contact */}
<section
  id="contact"
  className="relative border-t border-white/10 px-6 py-28 md:px-10"
>
  <div className="mx-auto max-w-7xl">
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:p-12">
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-yellow-400/[0.08] blur-[100px]" />

      <div className="relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-yellow-400">
            Start a Project
          </p>

          <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
            Have an idea?
            <span className="block text-neutral-600">
              Let&apos;s build it.
            </span>
          </h2>

          <p className="mt-7 max-w-xl leading-7 text-neutral-400">
            Whether you need a website, mobile app, or custom software,
            BeeDot Development can help turn the idea into something real.
          </p>

          <a
            href="mailto:beedotdevelopment@gmail.com"
            className="mt-9 inline-flex rounded-full border border-yellow-400/30 bg-yellow-400/10 px-7 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-yellow-300 transition hover:-translate-y-1 hover:bg-yellow-400/20"
          >
            Start a Conversation
          </a>
        </div>

        <div className="grid gap-3">
          <a
            href="mailto:beedotdevelopment@gmail.com"
            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-5 transition hover:border-white/20"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600">
                Email
              </p>

              <p className="mt-2 text-sm text-neutral-300">
                beedotdevelopment@gmail.com
              </p>
            </div>

            <span className="text-neutral-600 transition group-hover:text-yellow-400">
              ↗
            </span>
          </a>

         <a
  href="https://www.instagram.com/beedotdevelopment"
  target="_blank"
  rel="noopener noreferrer"
  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-5 transition hover:border-white/20"
>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600">
                Instagram
              </p>

              <p className="mt-2 text-sm text-neutral-300">
                @beedotdevelopment
              </p>
            </div>

            <span className="text-neutral-600 transition group-hover:text-yellow-400">
              ↗
            </span>
          </a>

          <a
  href="https://www.linkedin.com/company/beedotdevelopment"
  target="_blank"
  rel="noopener noreferrer"
  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-5 transition hover:border-white/20"
>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-600">
                LinkedIn
              </p>

              <p className="mt-2 text-sm text-neutral-300">
                BeeDot Development
              </p>
            </div>

            <span className="text-neutral-600 transition group-hover:text-yellow-400">
              ↗
            </span>
          </a>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Footer */}
<footer className="border-t border-white/10 px-6 py-8 md:px-10">
  <div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs uppercase tracking-[0.18em] text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
    <p>© 2026 BeeDot Development</p>

    <p>
      Websites • Mobile Apps • Software
    </p>
  </div>
</footer>
    </main>
  );
}