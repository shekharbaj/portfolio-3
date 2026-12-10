import { useRef } from 'react';
import { Link } from 'react-router';
import { motion, useInView } from 'motion/react';
import { ArrowRight, Download, Quote, Sparkles, ShieldCheck, Layers, Users } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import heroPhotoAsset from '../../../assets/93990aa19c3272489a5a41e67a17b04d1f66abd4.png';
import resumePdf from '../../imports/resume.pdf?url';
import { getProjectSlug } from '../data/projects';

const heroPhoto = heroPhotoAsset;

const featuredProjects = [
  {
    id: '13',
    title: 'Coforge Trust AI',
    category: 'Enterprise AI & Compliance',
    metric: '60% faster alert triage · 3× faster onboarding',
    description:
      'Led end-to-end UX for an enterprise governance and compliance intelligence platform serving global banks. Replaced fragmented regulatory spreadsheets with an explainable, human-in-the-loop AI triage workspace and a WCAG 2.1 AA design system.',
    image: '/portfolio/Trust AI/home.png',
    isContained: false,
    tags: ['Explainable AI', 'Enterprise UX', 'Design System', 'WCAG 2.1 AA'],
  },
  {
    id: '5',
    title: 'APEX FAC UK',
    category: 'Institutional Fintech',
    metric: '50% faster task completion · 40% fewer escalations',
    description:
      'Redesigned a complex institutional asset management platform for UK fund managers. Restructured dense portfolio telemetry into real-time, configurable dashboards backed by a 60+ component Figma system.',
    image: '/portfolio/APEX/FAC-Fund-Manager-Dashboard.png',
    isContained: false,
    tags: ['Financial UX', 'Data Visualization', 'Design System'],
  },
  {
    id: '4',
    title: 'Post Office UK',
    category: 'National Digital Transformation',
    metric: '11,500+ branches · 100% WCAG 2.1 AA compliance',
    description:
      'Directed UX architecture across front-office counter terminals and back-office branch operations serving millions daily. Embedded accessibility-first patterns across web and mobile touchpoints.',
    image: '/portfolio/post office/Counter Terminal home-2.jpg',
    isContained: false,
    tags: ['UX Architecture', 'Service Design', 'Accessibility'],
  },
];

const impactPillars = [
  {
    icon: <Sparkles className="w-4 h-4 text-[#D68B42]" />,
    value: '13+ AI Products',
    label: 'Coforge AI Centre of Excellence',
    detail: 'LLM routers, Trust AI, AgentSphere & RAG platforms',
  },
  {
    icon: <ShieldCheck className="w-4 h-4 text-[#D68B42]" />,
    value: 'HFI CUA™',
    label: 'Certified Usability Analyst',
    detail: 'WCAG 2.1 AA accessibility & empirical usability rigor',
  },
  {
    icon: <Layers className="w-4 h-4 text-[#D68B42]" />,
    value: '15+ Years',
    label: 'Enterprise, Fintech & Gov UX',
    detail: 'High-scale platforms across UK, EMEA, and India',
  },
  {
    icon: <Users className="w-4 h-4 text-[#D68B42]" />,
    value: '9 Years',
    label: 'Design Manager Leadership',
    detail: 'Built, mentored & scaled product design teams',
  },
];

const capabilities = [
  {
    title: 'Product & AI Strategy',
    description: 'Translating ambiguous enterprise and AI problems into clear, defensible product bets.',
    items: [
      'Explainable AI (XAI) & Human-in-the-Loop UX',
      'Information Architecture & Service Blueprinting',
      'Executive Stakeholder Alignment',
      'User Research & Empirical Usability Testing',
    ],
  },
  {
    title: 'Design Systems & Craft',
    description: 'Building scalable, accessible component ecosystems that engineering teams ship with confidence.',
    items: [
      'Multi-Platform Design Systems & Tokens',
      'WCAG 2.1 AA Accessibility Architecture',
      'Complex Data Tables & Real-Time Dashboards',
      'Interactive Prototyping in Figma',
    ],
  },
  {
    title: 'Leadership & Delivery',
    description: 'Raising the quality bar across squads through mentorship, critique rituals, and technical fluency.',
    items: [
      'Design Team Mentoring & Design Ops',
      'Cross-Functional PM & Engineering Partnership',
      'Agile Sprint & Discovery Facilitation',
      'Front-end Literacy (HTML5, CSS3, JS, React)',
    ],
  },
];

const testimonials = [
  {
    id: 1,
    name: 'Garry',
    role: 'CTO, APEX FAC',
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

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border mb-4"
      style={{ background: 'rgba(214,139,66,0.08)', borderColor: 'rgba(214,139,66,0.28)' }}
    >
      <div className="w-1.5 h-1.5 rounded-full bg-[#D68B42]" />
      <span className="text-[11px] font-medium text-[#D68B42] tracking-wider uppercase">{children}</span>
    </div>
  );
}

export function Home() {
  const projectsRef = useRef(null);
  const projectsInView = useInView(projectsRef, { once: true, margin: '-80px' });

  return (
    <>
      {/* ─── EDITORIAL HERO ─── */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-16 items-center">
            {/* LEFT: Positioning & CTAs */}
            <div className="space-y-6 order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs"
                style={{
                  background: 'var(--bg-secondary)',
                  borderColor: 'var(--border-dark)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span className="w-2 h-2 rounded-full bg-[#4ade80]" />
                <span>Senior UX & Product Designer · HFI CUA™ Certified</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="leading-[1.1]"
                style={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: 'clamp(2.4rem, 4.8vw, 4.1rem)',
                  color: 'var(--text-primary)',
                }}
              >
                Designing high-trust{' '}
                <span className="italic" style={{ color: '#D68B42' }}>
                  Enterprise AI
                </span>
                , Fintech &amp; accessible systems.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="max-w-2xl"
                style={{ fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--text-secondary)' }}
              >
                I'm <strong style={{ color: 'var(--text-primary)' }}>Bimlendu Shekhar Bajpayee</strong> — a product
                design leader with 15+ years turning complex regulatory, financial, and AI workflows into clear,
                measurable digital experiences.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4 pt-1"
              >
                <Link to="/work">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex items-center space-x-2 px-7 py-3.5 rounded-xl font-medium shadow-sm transition-all"
                    style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                  >
                    <span>View Selected Work</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.div>
                </Link>
                <motion.a
                  href={resumePdf}
                  download="Bimlendu_Shekhar_Bajpayee_Resume.pdf"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center space-x-2 px-7 py-3.5 rounded-xl font-medium border transition-all hover:border-[#D68B42]"
                  style={{
                    borderColor: 'var(--border-dark)',
                    color: 'var(--text-primary)',
                    background: 'var(--bg-secondary)',
                  }}
                >
                  <Download className="w-4 h-4 text-[#D68B42]" />
                  <span>Download Resume</span>
                </motion.a>
              </motion.div>

              {/* Trusted By / Experience Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="pt-4 border-t"
                style={{ borderColor: 'var(--border-dark)' }}
              >
                <p className="text-[11px] uppercase tracking-[0.18em] mb-2.5" style={{ color: 'var(--text-muted)' }}>
                  Impact delivered for
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                  <span>Coforge Ltd</span>
                  <span className="text-[#D68B42]">·</span>
                  <span>Post Office UK</span>
                  <span className="text-[#D68B42]">·</span>
                  <span>APEX FAC UK</span>
                  <span className="text-[#D68B42]">·</span>
                  <span>NEAR Protocol</span>
                  <span className="text-[#D68B42]">·</span>
                  <span>TI Infotech</span>
                </div>
              </motion.div>
            </div>

            {/* RIGHT: Cleanly Framed Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative flex justify-center lg:justify-end order-1 lg:order-2"
            >
              <div className="relative w-72 sm:w-80 lg:w-[360px]">
                <div
                  className="relative rounded-2xl overflow-hidden border"
                  style={{
                    borderColor: 'var(--border-dark)',
                    background: 'var(--bg-secondary)',
                    boxShadow: '0 24px 60px rgba(0,0,0,0.28)',
                  }}
                >
                  <ImageWithFallback
                    src={heroPhoto}
                    alt="Bimlendu Shekhar Bajpayee — Senior UX & Product Designer"
                    className="w-full aspect-[4/5] object-cover"
                    style={{ objectPosition: '70% 18%' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061D2F]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-white">Currently at Coforge</p>
                      <p className="text-[11px] text-[#D4DEE7]">AI Centre of Excellence · Noida</p>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-md text-[10px] font-semibold tracking-wider uppercase"
                      style={{ background: '#D68B42', color: '#061D2F' }}
                    >
                      15+ Yrs
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── SENIORITY & IMPACT BENTO STRIP ─── */}
      <section className="py-10 border-y" style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {impactPillars.map((item, idx) => (
              <motion.div
                key={item.value}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.07 }}
                className="p-5 rounded-xl border"
                style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)' }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(214,139,66,0.12)' }}
                  >
                    {item.icon}
                  </div>
                </div>
                <p style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.65rem', color: 'var(--text-primary)', lineHeight: 1.1 }}>
                  {item.value}
                </p>
                <p className="text-xs font-medium mt-1.5 text-[#D68B42]">{item.label}</p>
                <p className="text-xs mt-1" style={{ color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SELECTED WORK (ALTERNATING EDITORIAL SPLIT CARDS) ─── */}
      <section ref={projectsRef} className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <SectionBadge>Featured Case Studies</SectionBadge>
              <h2
                style={{
                  fontFamily: '"DM Serif Display", serif',
                  fontSize: 'clamp(2rem, 4vw, 3rem)',
                  color: 'var(--text-primary)',
                  lineHeight: 1.15,
                }}
              >
                Selected{' '}
                <span className="italic" style={{ color: '#D68B42' }}>
                  Work
                </span>
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#D68B42] hover:underline underline-offset-4"
            >
              <span>View all case studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-8">
            {featuredProjects.map((project, i) => {
              const isReversed = i % 2 === 1;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={projectsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.55, delay: i * 0.12 }}
                >
                  <Link
                    to={`/work/${getProjectSlug(project)}`}
                    className="group grid lg:grid-cols-12 rounded-2xl overflow-hidden border transition-all duration-300 hover:border-[#D68B42]"
                    style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                  >
                    {/* Visual */}
                    <div
                      className={`lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px] overflow-hidden ${
                        isReversed ? 'lg:order-2' : ''
                      }`}
                      style={project.isContained ? { background: '#F0F4F8' } : undefined}
                    >
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${
                          project.isContained ? 'object-contain p-10' : 'object-cover'
                        } ${project.id === '13' ? 'object-top' : ''}`}
                      />
                    </div>

                    {/* Content */}
                    <div
                      className={`lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6 ${
                        isReversed ? 'lg:order-1' : ''
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-medium uppercase tracking-widest text-[#D68B42]">
                            0{i + 1} · {project.category}
                          </span>
                        </div>

                        <h3
                          className="group-hover:text-[#D68B42] transition-colors"
                          style={{
                            fontFamily: '"DM Serif Display", serif',
                            fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                            color: 'var(--text-primary)',
                            lineHeight: 1.2,
                          }}
                        >
                          {project.title}
                        </h3>

                        <div
                          className="inline-block px-3 py-1.5 rounded-lg text-xs font-medium border"
                          style={{
                            background: 'rgba(214,139,66,0.08)',
                            borderColor: 'rgba(214,139,66,0.25)',
                            color: '#D68B42',
                          }}
                        >
                          {project.metric}
                        </div>

                        <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                          {project.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t" style={{ borderColor: 'var(--border-dark)' }}>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 text-xs rounded-md border"
                              style={{
                                background: 'var(--bg-primary)',
                                borderColor: 'var(--border-dark)',
                                color: 'var(--text-muted)',
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#D68B42] group-hover:translate-x-1 transition-transform">
                          <span>Read Case Study</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CAPABILITIES MATRIX ─── */}
      <section className="py-20 border-y" style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <SectionBadge>Capabilities</SectionBadge>
            <h2
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)',
                color: 'var(--text-primary)',
                lineHeight: 1.2,
              }}
            >
              Craft, systems &amp;{' '}
              <span className="italic" style={{ color: '#D68B42' }}>
                design leadership
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {capabilities.map((cap, idx) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-6 rounded-2xl border flex flex-col justify-between space-y-5"
                style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)' }}
              >
                <div>
                  <h3
                    className="mb-2"
                    style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.3rem', color: 'var(--text-primary)' }}
                  >
                    {cap.title}
                  </h3>
                  <p className="text-sm mb-5" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                    {cap.description}
                  </p>
                  <ul className="space-y-2.5">
                    {cap.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D68B42] mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <div
            className="mt-8 p-5 rounded-xl border flex flex-wrap items-center justify-between gap-4"
            style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)' }}
          >
            <span className="text-xs uppercase tracking-widest text-[#D68B42]">Core Stack</span>
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Figma · FigJam · Design Tokens · Storybook · WCAG Auditing · Confluence · HTML5 / CSS3 / React
            </p>
            <Link to="/about" className="text-xs font-medium text-[#D68B42] hover:underline underline-offset-4">
              Full Bio &amp; Timeline →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <SectionBadge>Kind Words</SectionBadge>
            <h2
              style={{
                fontFamily: '"DM Serif Display", serif',
                fontSize: 'clamp(1.8rem, 3vw, 2.4rem)',
                color: 'var(--text-primary)',
              }}
            >
              What People{' '}
              <span className="italic" style={{ color: '#D68B42' }}>
                Say
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border relative flex flex-col justify-between"
                style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
              >
                <div>
                  <Quote className="w-5 h-5 text-[#D68B42] opacity-40 mb-4" />
                  <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
                    "{t.text}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t" style={{ borderColor: 'var(--border-dark)' }}>
                  <div
                    className="w-9 h-9 rounded-full border flex items-center justify-center text-xs font-medium shrink-0"
                    style={{
                      background: 'rgba(214,139,66,0.12)',
                      borderColor: 'rgba(214,139,66,0.3)',
                      color: '#D68B42',
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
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
