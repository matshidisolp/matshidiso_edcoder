export default function App() {
  return (
    <div className="min-h-screen bg-purple-50 p-10">
      {/* Sticky Nav */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-semibold tracking-tight">
            Matshidiso Pitswane
          </a>

          <nav className="hidden gap-6 text-sm text-slate-600 sm:flex">
            <a className="hover:text-purple-600 transition" href="#projects">Projects</a>
            <a className="hover:text-purple-600 transition" href="#about">About</a>
            <a className="hover:text-purple-600 transition" href="#resume">Resume</a>
            <a className="hover:text-purple-600 transition" href="#contact">Contact</a>
          </nav>

          <a
            href="#contact"
            className="rounded-xl bg-purple-600 px-4 py-2 text-sm text-white hover:bg-purple-700"
          >
            Contact
          </a>
        </div>
      </header>

      {/* Hero */}
      <main id="top">
        <section className="mx-auto max-w-6xl px-5 py-16">
          <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm text-slate-700">
            <span className="h-2 w-2 rounded-full bg-purple-600" />
            Front-End Developer • EdTech-focused
          </p>

          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            I build clean, interactive web apps that make learning easier.
          </h1>

          <p className="mt-4 max-w-2xl text-slate-600">
            Former Grade 8 Math & Science teacher now focused on front-end development
            (React, Tailwind, Zustand, Firebase). I care about accessibility, clarity,
            and practice-first UX — especially for ESL learners.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-xl bg-purple-600 px-5 py-3 text-sm text-white hover:bg-purple-700"
            >
              View projects
            </a>
            <a
              href="#resume"
              className="rounded-xl border px-5 py-3 text-sm text-slate-800 hover:bg-slate-50"
            >
              Resume
            </a>
            <a
              href="https://github.com/matshidisolp"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border px-5 py-3 text-sm text-slate-800 hover:bg-slate-50"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/matshidiso-pitswane/"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border px-5 py-3 text-sm text-slate-800 hover:bg-slate-50"
            >
              LinkedIn
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 border-t bg-purple-50/40 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-semibold tracking-tight">Projects</h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Selected work showcasing my front-end skills and product thinking.
            </p>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <article className="rounded-2xl border bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">STEMulate Quiz App</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Science & Math quiz platform designed for ESL learners.
                    </p>
                  </div>
                  <span className="rounded-full bg-purple-100 px-3 py-1 text-xs text-purple-700">
                    Featured
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["React", "Tailwind", "Zustand", "Firebase"].map((t) => (
                    <span key={t} className="rounded-full border px-3 py-1 text-sm">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    className="rounded-xl bg-purple-600 px-4 py-2 text-sm text-white hover:bg-purple-700"
                    href="PASTE_NETLIFY_LINK_HERE"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live demo
                  </a>
                  <a
                    className="rounded-xl border px-4 py-2 text-sm hover:bg-slate-50"
                    href="https://github.com/matshidisolp/stemulate-quiz"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub repo
                  </a>
                </div>
              </article>

              <article className="rounded-2xl border bg-white p-5 shadow-sm">
                <h3 className="text-lg font-semibold">Next project</h3>
                <p className="mt-1 text-sm text-slate-600">
                  Add your next best project here (Nail bar / GitHub search / etc.).
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 border-t bg-purple-50/40 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-semibold tracking-tight">About</h2>
            <div className="rounded-2xl bg-white p-8 shadow-sm border border-purple-100">
              <p className="text-slate-700">
                I taught Science and Math to ESL learners, which made me obsessed with clarity:
                simple instructions, good feedback, and interfaces that reduce cognitive load.
                Now I build practical, accessible web apps with the same mindset.
              </p>
            </div>
          </div>
        </section>

        {/* Resume */}
        <section id="resume" className="scroll-mt-24 border-t bg-purple-50/40 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-semibold tracking-tight">Resume</h2>
            <p className="mt-2 text-slate-600">
              Add your PDF to the <span className="font-mono">public</span> folder and link it here.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                className="rounded-xl bg-purple-600 px-5 py-3 text-sm text-white hover:bg-purple-700"
                href="/Matshidiso_Pitswane_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View PDF
              </a>
              <a
                className="rounded-xl border px-5 py-3 text-sm hover:bg-slate-50"
                href="/Matshidiso_Pitswane_Resume.pdf"
                download
              >
                Download PDF
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 border-t bg-purple-50/40 py-20">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-3xl font-semibold tracking-tight">Contact</h2>
            <p className="mt-2 text-slate-600">
              If you're hiring for a front-end role, I’d love to chat.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                className="rounded-xl bg-purple-600 px-5 py-3 text-sm text-white hover:bg-purple-700"
                href="https://www.linkedin.com/in/matshidiso-pitswane/"
                target="_blank"
                rel="noreferrer"
              >
                Message on LinkedIn
              </a>
              <a
                className="rounded-xl border px-5 py-3 text-sm hover:bg-slate-50"
                href="mailto:YOUR_EMAIL_HERE"
              >
                Email me
              </a>
            </div>
          </div>
        </section>

        <footer className="border-t py-10 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Matshidiso Pitswane
        </footer>
      </main>
    </div>
  );
}

