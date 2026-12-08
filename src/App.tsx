import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileText,
  Github,
  Layers,
  Linkedin,
  Mail,
} from 'lucide-react';
import { ArchitectureDrawer } from './components/ArchitectureDrawer';
import { ContactModal } from './components/ContactModal';
import { FrameScrollCanvas } from './components/FrameScrollCanvas';
import { Navbar } from './components/Navbar';
import { ProjectPreviewCard } from './components/ProjectPreviewCard';
import { ResumeModal } from './components/ResumeModal';
import { sendContactEmail } from './lib/emailjs';
import {
  PIPELINE_PHASES,
  PROFILE,
  PROJECTS,
  SECTION_ANCHORS,
  SectionId,
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activePipelineIndex, setActivePipelineIndex] = useState(0);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Inline contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('Full-Time / Internship Role');
  const [contactMessage, setContactMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSent, setFormSent] = useState(false);
  const [isSendingContact, setIsSendingContact] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handleChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Track active nav section using lightweight IntersectionObserver
  useEffect(() => {
    const sections = SECTION_ANCHORS.map((a) => document.getElementById(a.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { threshold: [0.2, 0.45, 0.7] },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback(
    (section: SectionId) => {
      const target = document.getElementById(section);
      if (!target) return;
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    },
    [reducedMotion],
  );

  const selectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId],
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleInlineSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMessage = contactMessage.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email, and project/role details.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    setFormError('');
    setIsSendingContact(true);
    try {
      await sendContactEmail({
        name: trimmedName,
        email: trimmedEmail,
        inquiryType,
        message: trimmedMessage,
      });
      setFormSent(true);
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : 'The message could not be sent. Please try again.',
      );
    } finally {
      setIsSendingContact(false);
    }
  };

  const credentials = [
    { label: 'AI/ML Intern — Twilight Solutions', meta: 'Nov 2026' },
    { label: 'Anthropic AI Fluency', meta: 'Certified' },
    { label: 'AWS Academy', meta: 'Certified' },
    { label: 'SMVEC B.Tech CSE', meta: '7.9 CGPA' },
  ];

  // Shared strict 3-column grid: 33% Left Rail | 34% Open Center Portrait | 33% Right Rail (active >= 640px)
  const splitGridClass =
    'grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,33%)_1fr_minmax(0,33%)] sm:gap-4 lg:gap-8';

  return (
    <div className="relative min-h-screen bg-[#060609] text-zinc-100">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Full-bleed Fixed Portrait Scrubbed Seamlessly With Scroll */}
      <FrameScrollCanvas reducedMotion={reducedMotion} />

      <main className="relative z-10">
        {/* SECTION 1: HERO (Strictly Left & Right Side Rails — Zero Center Intrusion) */}
        <section
          id="home"
          className="mx-auto flex min-h-screen max-w-[1440px] flex-col justify-end px-4 pt-24 pb-10 sm:justify-center sm:px-6 lg:px-10"
        >
          <div className={`${splitGridClass} items-center`}>
            {/* Left Side Rail */}
            <div className="rounded-2xl bg-[#07070c]/85 p-4 sm:bg-transparent sm:p-0">
              <p className="text-xs font-medium text-[#ff4d1c] sm:text-sm">
                Hey, I&apos;m {PROFILE.name.split(' ')[0]}
              </p>
              <h1 className="font-display mt-2.5 text-[clamp(1.75rem,3.3vw,3.5rem)] font-bold leading-[1.03] tracking-tight text-white [text-wrap:balance]">
                Software Engineer &amp; AI/ML
              </h1>
              <p className="mt-3 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {PROFILE.education.degree} · {PROFILE.education.institution}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3.5 py-1 text-xs font-medium text-zinc-200 hover:border-white/35 hover:text-white transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3.5 py-1 text-xs font-medium text-zinc-200 hover:border-white/35 hover:text-white transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsResumeOpen(true)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3.5 py-1 text-xs font-medium text-zinc-200 hover:border-white/35 hover:text-white transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>View Resume</span>
                </button>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/15 pt-4">
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#ff4d1c]">01</p>
                  <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                    Machine Learning &amp; AI
                  </p>
                </div>
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#ff4d1c]">02</p>
                  <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                    Full-Stack Systems
                  </p>
                </div>
              </div>
            </div>

            {/* Open Center Portrait Safe Zone */}
            <div className="hidden sm:block" aria-hidden="true" />

            {/* Right Side Rail */}
            <div className="rounded-2xl bg-[#07070c]/85 p-4 sm:bg-transparent sm:p-0">
              <h2 className="font-display text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-snug tracking-tight text-white [text-wrap:balance]">
                Intelligent systems should feel effortless.
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                From Python ML pipelines to production Next.js interfaces, I engineer software that solves real-world problems cleanly.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-4">
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#ff4d1c]">03</p>
                  <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                    Cloud &amp; Data Pipelines
                  </p>
                </div>
                <div>
                  <p className="font-mono-tabular text-xs font-semibold text-[#ff4d1c]">04</p>
                  <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                    UI Architecture &amp; Mobile
                  </p>
                </div>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                  Verified Credentials
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {credentials.map((cred) => (
                    <button
                      key={cred.label}
                      type="button"
                      onClick={() => setIsResumeOpen(true)}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-medium text-zinc-200 hover:border-white/35 hover:text-white transition-colors"
                    >
                      <Award className="h-3 w-3 text-[#ff4d1c] shrink-0" />
                      <span>{cred.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FEATURED PROJECTS (Left Rail + Right Rail Flanking the Portrait) */}
        <section
          id="projects"
          className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10"
        >
          <div className={`${splitGridClass} items-start`}>
            {/* Left Side Rail: Heading + NeuronNook + RakshaYatra */}
            <div className="flex flex-col gap-6">
              <div>
                <p className="text-xs font-medium text-[#ff4d1c]">Featured Engineering Work</p>
                <h2 className="font-display mt-2 text-[clamp(1.6rem,2.7vw,2.5rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                  Building Applied AI &amp; Full-Stack Systems
                </h2>
              </div>

              {[PROJECTS[0], PROJECTS[2]].map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0a0c14]/92 p-4 transition-colors duration-150 hover:border-white/25 sm:p-5"
                >
                  <div>
                    <ProjectPreviewCard projectId={project.id} />

                    <h3 className="font-display mt-4 text-base font-semibold text-white sm:text-lg">
                      {project.title} — {project.subtitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {project.summary}
                    </p>
                    <p className="mt-2.5 text-[11px] text-zinc-400">
                      {project.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Repository</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-white hover:border-[#ff4d1c]/60 hover:bg-[#ff4d1c]/15 transition-colors"
                    >
                      <Layers className="h-3.5 w-3.5 text-[#ff4d1c]" />
                      <span>Architecture</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Open Center Portrait Safe Zone */}
            <div className="hidden sm:block" aria-hidden="true" />

            {/* Right Side Rail: Overview + Nexus-Lab */}
            <div className="flex flex-col gap-6">
              <div className="rounded-2xl bg-[#07070c]/85 p-4 sm:bg-transparent sm:p-0">
                <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  I engineer unified cloud workspaces, autonomous Neo4j cognitive graphs, and geospatial XGBoost route optimization platforms built for production reliability.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleNavigate('contact')}
                    className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-100 transition-colors"
                  >
                    <span>Collaborate</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff4d1c] text-white">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                  <span className="text-xs text-zinc-400">
                    Click Architecture on any card to inspect layers.
                  </span>
                </div>
              </div>

              {[PROJECTS[1]].map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0a0c14]/92 p-4 transition-colors duration-150 hover:border-white/25 sm:p-5"
                >
                  <div>
                    <ProjectPreviewCard projectId={project.id} />

                    <h3 className="font-display mt-4 text-base font-semibold text-white sm:text-lg">
                      {project.title} — {project.subtitle}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {project.summary}
                    </p>
                    <p className="mt-2.5 text-[11px] text-zinc-400">
                      {project.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3.5">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 hover:text-white transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>Repository</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-white hover:border-[#ff4d1c]/60 hover:bg-[#ff4d1c]/15 transition-colors"
                    >
                      <Layers className="h-3.5 w-3.5 text-[#ff4d1c]" />
                      <span>Architecture</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: ENGINEERING PIPELINE (Strictly Left & Right Flanking Cards — Open Center) */}
        <section
          id="pipeline"
          className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10"
        >
          <div className={`${splitGridClass} items-start`}>
            {/* Left Side Rail: Headline + Phases 01 & 02 */}
            <div className="flex flex-col gap-5">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#ff4d1c]">
                  Engineering Pipeline
                </p>
                <h2 className="font-display mt-2 text-[clamp(1.6rem,2.6vw,2.45rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                  End-to-end{' '}
                  <span className="font-editorial italic font-medium text-zinc-100">
                    engineering pipeline
                  </span>{' '}
                  from data modeling to deployment.
                </h2>
              </div>

              {PIPELINE_PHASES.slice(0, 2).map((phase, idx) => {
                const isSelected = activePipelineIndex === idx;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => setActivePipelineIndex(idx)}
                    className={`w-full rounded-2xl border p-4 text-left transition-colors duration-150 ${
                      isSelected
                        ? 'border-white/30 bg-[#0d101a]/95'
                        : 'border-white/12 bg-[#090b12]/90 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-[#ff4d1c]">
                        Phase {phase.index}
                      </span>
                      <span className="text-xs text-zinc-400">{phase.domain}</span>
                    </div>
                    <h3 className="font-display mt-1.5 text-base font-semibold text-white">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {phase.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Open Center Portrait Safe Zone */}
            <div className="hidden sm:block" aria-hidden="true" />

            {/* Right Side Rail: Summary + Phases 03 & 04 */}
            <div className="flex flex-col gap-5">
              <div className="rounded-2xl bg-[#07070c]/85 p-4 sm:bg-transparent sm:p-0">
                <p className="text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  Every system starts with clear problem framing and clean data schemas, progresses through resilient backend APIs and trained ML models, and ships with accessible, high-framerate user interfaces.
                </p>
              </div>

              {PIPELINE_PHASES.slice(2, 4).map((phase, offsetIdx) => {
                const idx = offsetIdx + 2;
                const isSelected = activePipelineIndex === idx;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => setActivePipelineIndex(idx)}
                    className={`w-full rounded-2xl border p-4 text-left transition-colors duration-150 ${
                      isSelected
                        ? 'border-white/30 bg-[#0d101a]/95'
                        : 'border-white/12 bg-[#090b12]/90 hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-[#ff4d1c]">
                        Phase {phase.index}
                      </span>
                      <span className="text-xs text-zinc-400">{phase.domain}</span>
                    </div>
                    <h3 className="font-display mt-1.5 text-base font-semibold text-white">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {phase.summary}
                    </p>
                  </button>
                );
              })}

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedProjectId(PIPELINE_PHASES[activePipelineIndex].linkedProjectId)
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff4d1c] hover:text-rose-300 transition-colors"
                >
                  <span>Inspect {PIPELINE_PHASES[activePipelineIndex].title} in project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: TECHNICAL STACK (Strictly Left & Right Flanking Cards — Open Center) */}
        <section
          id="stack"
          className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10"
        >
          <div className={`${splitGridClass} items-start`}>
            {/* Left Side Rail: Stack Heading + Backend & Frontend Quadrants */}
            <div className="flex flex-col gap-5">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#ff4d1c]">
                  Technical Stack
                </p>
                <h2 className="font-display mt-2 text-[clamp(1.6rem,2.6vw,2.45rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                  Core tools across AI/ML,{' '}
                  <span className="text-[#ff4d1c]">backend systems</span> &amp; frontends.
                </h2>
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#0a0c14]/92 p-4 sm:p-5">
                <p className="font-display text-sm font-semibold text-white">
                  Languages &amp; Backend
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Type-safe APIs, asynchronous services, OAuth gateways, and systems foundations.
                </p>
                <div className="mt-3.5 space-y-2 border-t border-white/10 pt-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-400">Languages</span>
                    <span className="text-right font-medium text-zinc-100">
                      TypeScript · Python · Java · C
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-400">APIs</span>
                    <span className="text-right font-medium text-zinc-100">
                      Node.js · Express · FastAPI · Socket.io
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#0a0c14]/92 p-4 sm:p-5">
                <p className="font-display text-sm font-semibold text-white">
                  Frontend &amp; Mobile
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Component-driven web workspaces and cross-platform vector mapping apps.
                </p>
                <div className="mt-3.5 space-y-2 border-t border-white/10 pt-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-400">Web</span>
                    <span className="text-right font-medium text-zinc-100">
                      Next.js 14 · React · Vue.js · Tailwind
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-400">Mobile</span>
                    <span className="text-right font-medium text-zinc-100">
                      Flutter · React Native · MapLibre
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Open Center Portrait Safe Zone */}
            <div className="hidden sm:block" aria-hidden="true" />

            {/* Right Side Rail: AI/ML & Cloud Quadrants */}
            <div className="flex flex-col gap-5 sm:pt-10">
              <div className="rounded-2xl border border-white/12 bg-[#0a0c14]/92 p-4 sm:p-5">
                <p className="font-display text-sm font-semibold text-white">
                  AI/ML &amp; Data Stores
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Predictive pipelines, prompt workflows, relational schemas, and graph stores.
                </p>
                <div className="mt-3.5 space-y-2 border-t border-white/10 pt-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-400">AI / ML</span>
                    <span className="text-right font-medium text-zinc-100">
                      XGBoost · ML Pipelines · AI Agents
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-400">Databases</span>
                    <span className="text-right font-medium text-zinc-100">
                      PostgreSQL · PostGIS · Neo4j · MongoDB
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/12 bg-[#0a0c14]/92 p-4 sm:p-5">
                <p className="font-display text-sm font-semibold text-white">
                  Cloud &amp; DevOps
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Containerized local orchestration, monorepo CI checks, and cloud deployments.
                </p>
                <div className="mt-3.5 space-y-2 border-t border-white/10 pt-3 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-400">Cloud</span>
                    <span className="text-right font-medium text-zinc-100">
                      AWS (Certified) · Azure · Vercel
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-400">Tooling</span>
                    <span className="text-right font-medium text-zinc-100">
                      Docker · Turborepo · Git · CI/CD
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: EXPERIENCE & ACADEMIC FOUNDATION (Strictly Left & Right — Open Center) */}
        <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
          <div className={`${splitGridClass} items-start border-y border-white/10 py-10`}>
            <div>
              <p className="text-xs font-medium text-zinc-400">Internship &amp; ML Delivery</p>
              <div className="mt-2.5 flex flex-wrap items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold text-white sm:text-4xl">
                  {PROFILE.experience.company}
                </span>
                <span className="font-display text-base font-semibold text-[#ff4d1c]">
                  {PROFILE.experience.role}
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {PROFILE.experience.summary}
              </p>
            </div>

            <div className="hidden sm:block" aria-hidden="true" />

            <div>
              <p className="text-xs font-medium text-zinc-400">Academic Foundation</p>
              <div className="mt-2.5 flex flex-wrap items-baseline gap-2.5">
                <span className="font-display font-mono-tabular text-4xl font-bold text-white sm:text-5xl">
                  7.9
                </span>
                <span className="font-display text-base font-semibold text-zinc-300">
                  CGPA · B.Tech CSE
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {PROFILE.education.institution} ({PROFILE.education.period}). Coursework across{' '}
                {PROFILE.education.coursework.slice(0, 4).join(', ')}.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 6: CONTACT (Strictly Left Headline & Right Inline Form — Open Center) */}
        <section
          id="contact"
          className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10"
        >
          <div className={`${splitGridClass} items-start`}>
            {/* Left Side Rail */}
            <div>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.6rem)] font-bold leading-[0.98] tracking-tight text-white">
                LET&apos;S BUILD
                <br />
                GREAT
              </h2>
              <p className="font-display mt-2 text-base font-semibold tracking-tight text-zinc-200">
                &amp; SHIP REAL SOFTWARE
              </p>
              <p className="mt-4 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                <span className="font-semibold text-white">Open to work:</span> Available for software engineering roles, AI/ML internships, and full-stack product collaborations.
              </p>
            </div>

            {/* Open Center Portrait Safe Zone */}
            <div className="hidden sm:block" aria-hidden="true" />

            {/* Right Side Rail */}
            <div>
              {formSent ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5">
                  <p className="font-display text-lg font-semibold text-white">
                    Message sent
                  </p>
                  <p className="mt-2 text-xs text-zinc-300 sm:text-sm">
                    Thanks for reaching out. Your message has been sent successfully.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSent(false)}
                    className="mt-4 inline-flex min-h-[38px] items-center rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium text-white hover:bg-white/10"
                  >
                    Write another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInlineSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inline-name"
                        className="block text-[11px] font-semibold tracking-wider text-zinc-400"
                      >
                        YOUR NAME *
                      </label>
                      <input
                        id="inline-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="mt-1.5 w-full border-b border-white/20 bg-transparent pb-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#ff4d1c] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inline-email"
                        className="block text-[11px] font-semibold tracking-wider text-zinc-400"
                      >
                        YOUR EMAIL *
                      </label>
                      <input
                        id="inline-email"
                        type="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="mt-1.5 w-full border-b border-white/20 bg-transparent pb-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#ff4d1c] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inline-type"
                      className="block text-[11px] font-semibold tracking-wider text-zinc-400"
                    >
                      INQUIRY TYPE
                    </label>
                    <select
                      id="inline-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="mt-1.5 w-full border-b border-white/20 bg-[#060609] pb-2 text-sm text-white focus:border-[#ff4d1c] focus:outline-none"
                    >
                      <option value="Full-Time / Internship Role">Full-Time / Internship Role</option>
                      <option value="Full-Stack Product Engineering">
                        Full-Stack Product Engineering
                      </option>
                      <option value="AI/ML Pipeline Collaboration">
                        AI/ML Pipeline Collaboration
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inline-details"
                      className="block text-[11px] font-semibold tracking-wider text-zinc-400"
                    >
                      PROJECT OR ROLE DETAILS *
                    </label>
                    <textarea
                      id="inline-details"
                      rows={2}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Share details about the internship, engineering role, or project..."
                      className="mt-1.5 w-full resize-none border-b border-white/20 bg-transparent pb-2 text-sm text-white placeholder:text-zinc-500 focus:border-[#ff4d1c] focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="submit"
                      disabled={isSendingContact}
                      className="inline-flex items-center gap-2 rounded-full bg-white py-2 pl-4 pr-1.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-100 transition-colors"
                    >
                      <span>{isSendingContact ? 'Sending...' : 'Send message'}</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff4d1c] text-white">
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3.5 py-1 text-xs font-medium text-zinc-200 hover:border-white/30 hover:text-white transition-colors"
                    >
                      {emailCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsResumeOpen(true)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3.5 py-1 text-xs font-medium text-zinc-200 hover:border-white/30 hover:text-white transition-colors"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Resume</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 7: FOOTER SIGNATURE BAND (Strictly Left & Right — Open Center) */}
        <footer className="mx-auto max-w-[1440px] px-4 pt-12 pb-10 sm:px-6 lg:px-10">
          <div className={`${splitGridClass} items-baseline border-t border-white/10 pt-8`}>
            <div>
              <span className="font-display block text-[clamp(1.75rem,3.6vw,3.8rem)] font-bold tracking-tight text-white">
                PRIYADARSINI
              </span>
              <p className="mt-3 text-xs text-zinc-400">© 2026 {PROFILE.name}</p>
            </div>

            <div className="hidden sm:block" aria-hidden="true" />

            <div className="sm:text-right">
              <span className="font-display block text-[clamp(1.4rem,2.9vw,3.1rem)] font-bold tracking-tight text-[#ff4d1c]/80">
                AI &amp; FULL-STACK
              </span>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-zinc-400 sm:justify-end">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="hover:text-white transition-colors"
                >
                  Email
                </a>
                <button
                  type="button"
                  onClick={() => setIsResumeOpen(true)}
                  className="hover:text-white transition-colors"
                >
                  View Resume
                </button>
              </div>
            </div>
          </div>
        </footer>
      </main>

      <ArchitectureDrawer
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
    </div>
  );
}
