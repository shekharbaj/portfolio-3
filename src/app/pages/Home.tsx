import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import {
  ArrowRight,
  Download,
  Quote,
  Bot,
  Layers,
  Code2,
  Award,
  ArrowUpRight,
} from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import heroPhotoAsset from '../../../assets/93990aa19c3272489a5a41e67a17b04d1f66abd4.png';
import resumePdf from '../../imports/resume.pdf?url';
import { getProjectSlug } from '../data/projects';

const heroPhoto = heroPhotoAsset;

const bentoProjects = [
  {
    id: '13',
    title: 'Coforge Trust AI',
    span: 'lg:col-span-7',
    role: 'Lead UX Designer',
    year: '2025',
    domain: 'AI Governance · Explainable UX',
    impact: '60% faster alert triage and auditable human-in-the-loop AI trust for global banks.',
    image: '/portfolio/Trust AI/home.png',
    isTopAligned: true,
    tags: ['Non-Deterministic UX', 'Guardrails', 'WCAG 2.1 AA'],
  },
  {
    id: '22',
    title: 'Coforge AI Studio',
    span: 'lg:col-span-5',
    role: 'Lead UX · AICoE',
    year: '2025',
    domain: 'Conversational UI · AI Lifecycle',
    impact: 'Unified prompt libraries, agentic memory, and model governance in one workspace.',
    image: '/portfolio/AI Studio/Dashboard.png',
    isTopAligned: true,
    tags: ['Prompt Systems', 'AI Studio', 'Enterprise'],
  },
  {
    id: '5',
    title: 'APEX FAC UK',
    span: 'lg:col-span-5',
    role: 'Senior Product Designer',
    year: '2024',
    domain: 'Institutional Fintech · Design System',
    impact: '50% faster task completion across dense real-time fund telemetry dashboards.',
    image: '/portfolio/APEX/FAC-Fund-Manager-Dashboard.png',
    isTopAligned: true,
    tags: ['60+ Components', 'Fintech', 'Audit Trails'],
  },
  {
    id: '4',
    title: 'Post Office UK',
    span: 'lg:col-span-7',
    role: 'Senior UX Architect',
    year: '2023',
    domain: 'Service Architecture · Accessibility',
    impact: '100% WCAG 2.1 AA compliant counter & back-office operations across 11,500+ branches.',
    image: '/portfolio/post office/Counter Terminal home-2.jpg',
    isTopAligned: false,
    tags: ['WCAG 2.1 AA', 'Service Design', 'Design System'],
  },
];

const capabilities = [
  {
    icon: <Bot className="w-5 h-5" />,
    title: 'AI & Conversational UX',
    summary:
      'Designing probabilistic, human-in-the-loop interfaces where confidence, citations, and fallback paths build real user trust.',
    highlights: [
      'Non-deterministic state & error recovery patterns',
      'Prompt libraries, RAG grounding & citation drawers',
      'Multi-agent orchestration & observability UI',
    ],
  },
  {
    icon: <Layers className="w-5 h-5" />,
    title: 'Design Systems & Architecture',
    summary:
      'Scaling multi-product token libraries and accessible component ecosystems across enterprise engineering squads.',
    highlights: [
      'Semantic design tokens & multi-theme governance',
      'WCAG 2.1 AA contrast, keyboard & screen-reader rigor',
      'Complex data grids, dashboards & audit trails',
    ],
  },
  {
    icon: <Code2 className="w-5 h-5" />,
    title: 'Design-to-Code Prototyping',
    summary:
      'Bridging design intent and production code with interactive React prototypes, live state models, and AI-assisted workflows.',
    highlights: [
      'Figma · Cursor · MCP design-to-code pipelines',
      'Interactive React, TypeScript & Tailwind prototypes',
      'Rapid usability validation with real data states',
    ],
  },
];

const testimonials = [
  {
    id: 1,
    name: 'Garry',
    role: 'CTO, APEX FAC UK',
    avatar: 'GR',
    text: 'Bimlendu transformed a highly complex financial platform into something our institutional clients could actually use with confidence. His ability to navigate dense regulatory data and turn it into clean, intuitive workflows is truly rare.',
  },
  {
    id: 2,
    name: 'Claire Hurrell',
    role: 'Product Owner, Post Office UK',
    avatar: 'CH',
    text: 'Working with Bimlendu on the Post Office digital transformation was exceptional. He brought deep accessibility expertise and a calm, methodical approach that raised the quality bar for the whole team.',
  },
  {
    id: 3,
    name: 'Shweta Sethi',
    role: 'General Manager, TI Infotech',
    avatar: 'SS',
    text: "Bimlendu's ability to translate ambiguous enterprise requirements into intuitive, scalable interfaces is exceptional. He's the rare designer who bridges business, tech, and user needs seamlessly.",
  },
];

const springReveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { type: 'spring' as const, stiffness: 220, damping: 26 },
};

export function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const bentoRef = useRef(null);
  const bentoInView = useInView(bentoRef, { once: true, margin: '-80px' });
  const [spotlight, setSpotlight] = useState({ x: 50, y: 30, active: false });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y, active: true });
  };

  return (
    <>
      {/* ─── HERO SECTION ─── */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
        className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden"
      >
        {/* Subtle mouse-tracking spotlight */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: spotlight.active ? 1 : 0.45,
            background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, var(--accent-glow), transparent 70%)`,
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-7">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs"
              style={{
                background: 'var(--bg-secondary)',
                borderColor: 'var(--border-dark)',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Senior Lead UX Designer · AI &amp; Design Systems</span>
            </motion.div>

            {/* Bold 2-line value proposition */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.06 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.5rem, 5.4vw, 4.5rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.06,
                color: 'var(--text-primary)',
              }}
            >
              Designing non-deterministic{' '}
              <span style={{ color: 'var(--accent)' }}>AI experiences</span> &amp; scalable enterprise systems.
            </motion.h1>

            {/* Concise 1-sentence intro */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.12 }}
              className="max-w-2xl"
              style={{
                fontSize: 'clamp(1rem, 1.35vw, 1.15rem)',
                lineHeight: 1.65,
                color: 'var(--text-muted)',
              }}
            >
              15+ years bridging human factors (HFI CUA™), conversational AI, and WCAG 2.1 AA design
              systems for global banks, government services, and enterprise AI platforms.
            </motion.p>

            {/* Two CTAs with magnetic hover */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Link to="/work">
                <motion.div
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-medium shadow-sm"
                  style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                >
                  <span>View Selected Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </motion.div>
              </Link>

              <motion.a
                href={resumePdf}
                download="Bimlendu_Shekhar_Bajpayee_Resume.pdf"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-medium border transition-colors hover:border-[var(--accent)]"
                style={{
                  background: 'var(--bg-secondary)',
                  borderColor: 'var(--border-dark)',
                  color: 'var(--text-primary)',
                }}
              >
                <Download className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                <span>Download Resume</span>
              </motion.a>

              <Link
                to="/contact"
                className="px-4 py-3.5 text-sm font-medium transition-colors hover:text-[var(--accent)]"
                style={{ color: 'var(--text-muted)' }}
              >
                Contact →
              </Link>
            </motion.div>

            {/* Compact proof strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28, duration: 0.5 }}
              className="pt-8 border-t grid grid-cols-2 sm:grid-cols-4 gap-6"
              style={{ borderColor: 'var(--border-dark)' }}
            >
              {[
                { metric: '13+ AI', label: 'Products Shipped (AICoE)' },
                { metric: '15+ Yrs', label: 'Enterprise & Fintech UX' },
                { metric: 'HFI CUA™', label: 'Certified Usability Analyst' },
                { metric: 'WCAG AA', label: '11,500+ UK Branches' },
              ].map((stat) => (
                <div key={stat.metric}>
                  <p
                    className="text-lg sm:text-xl font-semibold"
                    style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}
                  >
                    {stat.metric}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── SELECTED WORK — BENTO GRID SHOWCASE ─── */}
      <section ref={bentoRef} className="py-20 lg:py-24 border-t" style={{ borderColor: 'var(--border-dark)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p
                className="text-xs uppercase tracking-widest mb-2.5"
                style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
              >
                Selected Work
              </p>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.12,
                  color: 'var(--text-primary)',
                }}
              >
                AI systems, fintech &amp; large-scale platforms
              </h2>
            </div>

            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-[var(--accent)]"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>All 15 Case Studies</span>
              <ArrowUpRight className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            </Link>
          </div>

          {/* Asymmetric Bento Grid */}
          <div className="grid lg:grid-cols-12 gap-5">
            {bentoProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={bentoInView ? { opacity: 1, y: 0 } : {}}
                transition={{ type: 'spring', stiffness: 220, damping: 26, delay: idx * 0.08 }}
                className={project.span}
              >
                <Link
                  to={`/work/${getProjectSlug(project)}`}
                  className="group h-full flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
                  style={{
                    background: 'var(--bg-secondary)',
                    borderColor: 'var(--border-dark)',
                  }}
                >
                  {/* High-contrast preview frame */}
                  <div
                    className="relative aspect-[16/10] overflow-hidden border-b"
                    style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-primary)' }}
                  >
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                        project.isTopAligned ? 'object-top' : 'object-center'
                      }`}
                    />
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(99, 102, 241, 0.14), transparent 60%)',
                      }}
                    />
                  </div>

                  {/* Card body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div
                        className="flex flex-wrap items-center justify-between gap-2 text-[11px]"
                        style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}
                      >
                        <span style={{ color: 'var(--accent)' }}>{project.domain}</span>
                        <span>
                          {project.role} · {project.year}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <h3
                          className="text-xl font-semibold group-hover:text-[var(--accent)] transition-colors"
                          style={{
                            fontFamily: 'var(--font-display)',
                            letterSpacing: '-0.02em',
                            color: 'var(--text-primary)',
                          }}
                        >
                          {project.title}
                        </h3>
                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                          style={{ color: 'var(--accent)' }}
                        />
                      </div>

                      <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                        {project.impact}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md border text-[11px]"
                          style={{
                            background: 'var(--bg-primary)',
                            borderColor: 'var(--border-dark)',
                            color: 'var(--text-muted)',
                            fontFamily: 'var(--font-mono)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CAPABILITIES & STACK ─── */}
      <section
        className="py-20 lg:py-24 border-y"
        style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-secondary)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...springReveal}
            className="flex flex-wrap items-end justify-between gap-6 mb-12"
          >
            <div>
              <p
                className="text-xs uppercase tracking-widest mb-2.5"
                style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
              >
                Capabilities &amp; Stack
              </p>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.12,
                  color: 'var(--text-primary)',
                }}
              >
                Craft built for non-deterministic systems
              </h2>
            </div>

            {/* Subtle CUA credential badge */}
            <Link
              to="/about#certifications"
              className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl border text-xs transition-colors hover:border-[var(--accent)]"
              style={{
                background: 'var(--bg-primary)',
                borderColor: 'var(--border-dark)',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              <Award className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>HFI Certified Usability Analyst (CUA™)</span>
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {capabilities.map((cap, idx) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 220, damping: 26, delay: idx * 0.08 }}
                className="p-6 rounded-2xl border flex flex-col justify-between space-y-5 transition-colors hover:border-[var(--accent-border)]"
                style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)' }}
              >
                <div className="space-y-3">
                  <div
                    className="w-10 h-10 rounded-xl border flex items-center justify-center"
                    style={{
                      background: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent)',
                    }}
                  >
                    {cap.icon}
                  </div>
                  <h3
                    className="text-lg font-semibold"
                    style={{
                      fontFamily: 'var(--font-display)',
                      letterSpacing: '-0.02em',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {cap.title}
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.65 }}>
                    {cap.summary}
                  </p>
                </div>

                <ul className="space-y-2 pt-3 border-t" style={{ borderColor: 'var(--border-dark)' }}>
                  {cap.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs"
                      style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                        style={{ background: 'var(--accent)' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT & PHILOSOPHY ─── */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...springReveal}
            className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Editorial block */}
            <div className="lg:col-span-7 space-y-6">
              <p
                className="text-xs uppercase tracking-widest"
                style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
              >
                About &amp; Philosophy
              </p>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.85rem, 3.5vw, 2.65rem)',
                  letterSpacing: '-0.03em',
                  lineHeight: 1.15,
                  color: 'var(--text-primary)',
                }}
              >
                Bridging human factors with emerging AI workflows.
              </h2>
              <div className="space-y-4 text-base" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                <p>
                  Traditional software behaves deterministically — click a button, get a predictable
                  result. AI products don&apos;t. They carry confidence thresholds, hallucinations, and
                  ambiguity that erode user trust if treated like standard CRUD interfaces.
                </p>
                <p style={{ color: 'var(--text-muted)' }}>
                  Over 15+ years — from leading a 9-year design practice at TI Infotech to directing
                  UX across 13+ products in Coforge&apos;s AI Centre of Excellence — my focus has been
                  grounding complex systems in human-centered rigor: clear mental models, explainable
                  AI guardrails, and accessible, token-driven design systems.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--accent)]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <span>Read full bio, timeline &amp; credentials</span>
                  <ArrowRight className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                </Link>
              </div>
            </div>

            {/* Clean portrait frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                className="relative w-72 sm:w-80 rounded-2xl overflow-hidden border"
                style={{
                  borderColor: 'var(--border-dark)',
                  background: 'var(--bg-secondary)',
                }}
              >
                <ImageWithFallback
                  src={heroPhoto}
                  alt="Bimlendu Shekhar Bajpayee — Senior Lead UX Designer"
                  className="w-full aspect-[4/5] object-cover"
                  style={{ objectPosition: '70% 18%' }}
                />
                <div
                  className="p-4 border-t flex items-center justify-between gap-3"
                  style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-secondary)' }}
                >
                  <div>
                    <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                      Bimlendu Shekhar Bajpayee
                    </p>
                    <p className="text-[11px]" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      Coforge AICoE · Noida, India
                    </p>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-md text-[10px] font-medium border"
                    style={{
                      background: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    15+ YRS
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── KIND WORDS ─── */}
      <section className="py-20 border-t" style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...springReveal} className="mb-10">
            <p
              className="text-xs uppercase tracking-widest mb-2"
              style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}
            >
              Endorsements
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                letterSpacing: '-0.03em',
                color: 'var(--text-primary)',
              }}
            >
              Trusted by engineering &amp; product leaders
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 220, damping: 26, delay: i * 0.08 }}
                className="p-6 rounded-2xl border flex flex-col justify-between"
                style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)' }}
              >
                <div>
                  <Quote className="w-4 h-4 mb-4 opacity-70" style={{ color: 'var(--accent)' }} />
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                    &ldquo;{t.text}&rdquo;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: 'var(--border-dark)' }}>
                  <div
                    className="w-9 h-9 rounded-full border flex items-center justify-center text-xs font-medium shrink-0"
                    style={{
                      background: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {t.name}
                    </p>
                    <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      {t.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
