import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { Scene3D } from './components/Scene3D';
import {
  CAPABILITIES,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
} from './data/portfolio';

const DEFAULT_ACCENT = '#cbd5e1';

export default function App() {
  const [accentColor, setAccentColor] = useState(DEFAULT_ACCENT);
  const [copied, setCopied] = useState(false);
  const scrollProgress = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07080a] text-[#e8eaed]">
      {/* Fixed interactive 3D background */}
      <Scene3D accentColor={accentColor} scrollProgress={scrollProgress} />

      {/* Minimal sticky header */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#07080a]/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a
            href="#top"
            className="font-display text-sm font-medium tracking-tight text-white transition-opacity hover:opacity-80"
          >
            burak<span className="text-white/40">.saribas</span>
          </a>

          <nav className="hidden items-center gap-8 text-xs tracking-wide text-white/60 md:flex">
            <a href="#work" className="transition-colors hover:text-white">
              Work
            </a>
            <a href="#experience" className="transition-colors hover:text-white">
              Experience
            </a>
            <a href="#capabilities" className="transition-colors hover:text-white">
              Capabilities
            </a>
            <a href="#contact" className="transition-colors hover:text-white">
              Contact
            </a>
          </nav>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/90 transition-all hover:border-white/30 hover:bg-white/[0.08]"
          >
            <FileText className="h-3.5 w-3.5 text-white/70" />
            Resume
          </a>
        </div>
      </header>

      {/* Main foreground content */}
      <main id="top" className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="flex min-h-[88vh] flex-col justify-center py-20">
          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="font-mono text-[11px] tracking-wide text-white/70">
                Available for opportunities · {PROFILE.location}
              </span>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.22em] text-white/50">
              {PROFILE.role}
            </p>

            <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-white sm:text-6xl sm:leading-[1.06]">
              {PROFILE.name}
            </h1>

            <p className="mt-6 text-base leading-relaxed text-white/65 sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-[#07080a] transition-opacity hover:opacity-90"
              >
                Selected Work
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-xs font-medium tracking-wide text-white/85 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.07]"
              >
                Get in Touch
              </a>
            </div>

            <div className="mt-10 flex items-center gap-5 text-xs text-white/50">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="scroll-mt-24 border-t border-white/[0.08] py-24">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
                01 / Selected Work
              </p>
              <h2 className="font-display mt-2 text-2xl font-medium tracking-tight text-white sm:text-3xl">
                Projects &amp; Published Tools
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-white/50">
              Production web applications, published browser extensions, and interactive systems.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                onMouseEnter={() => setAccentColor(project.accentColor)}
                onMouseLeave={() => setAccentColor(DEFAULT_ACCENT)}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0b0d11]/75 p-6 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-[#0e1117]/85"
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-white/45">
                    <span>
                      {project.index} · {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-display mt-3 text-xl font-medium tracking-tight text-white">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-white/65">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-white/55">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10.5px] text-white/65"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-white/55 transition-colors hover:text-white"
                      >
                        Code
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-white/90 transition-colors hover:text-white"
                      >
                        Live
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="scroll-mt-24 border-t border-white/[0.08] py-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
            02 / Background
          </p>
          <h2 className="font-display mt-2 text-2xl font-medium tracking-tight text-white sm:text-3xl">
            Experience &amp; Education
          </h2>

          <div className="mt-10 space-y-6">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.organization}-${item.period}`}
                className="grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-[#0b0d11]/70 p-6 backdrop-blur-md md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <p className="font-mono text-xs text-white/55">{item.period}</p>
                  <p className="mt-1 text-xs text-white/40">{item.location}</p>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-display text-lg font-medium text-white">
                    {item.role}{' '}
                    <span className="font-normal text-white/50">
                      — {item.organization}
                    </span>
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/65">
                    {item.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/40" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="scroll-mt-24 border-t border-white/[0.08] py-24">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
            03 / Capabilities
          </p>
          <h2 className="font-display mt-2 text-2xl font-medium tracking-tight text-white sm:text-3xl">
            Core Technologies
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CAPABILITIES.map((group) => (
              <div
                key={group.label}
                className="rounded-2xl border border-white/[0.08] bg-[#0b0d11]/70 p-6 backdrop-blur-md"
              >
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-white/50">
                  {group.label}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 border-t border-white/[0.08] py-24">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0b0d11]/75 p-8 backdrop-blur-md sm:p-12">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
              04 / Contact
            </p>
            <h2 className="font-display mt-3 max-w-lg text-2xl font-medium tracking-tight text-white sm:text-4xl">
              Open to software engineering roles and meaningful collaborations.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/60">
              Feel free to reach out directly via email or connect on GitHub and LinkedIn.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#07080a] transition-opacity hover:opacity-90"
              >
                <Mail className="h-3.5 w-3.5" />
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:bg-white/[0.07]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Email
                  </>
                )}
              </button>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:bg-white/[0.07]"
              >
                <FileText className="h-3.5 w-3.5" />
                View Resume
              </a>
            </div>
          </div>
        </section>

        <footer className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] py-8 text-xs text-white/40 sm:flex-row">
          <span>© {new Date().getFullYear()} {PROFILE.name}</span>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
