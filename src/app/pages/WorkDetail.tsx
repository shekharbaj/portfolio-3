import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ExternalLink, Lock, Mail, X, ChevronLeft, ChevronRight, ZoomIn, ShieldCheck, Workflow, Layers3 } from 'lucide-react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LaptopMockup } from '../components/LaptopMockup';
import { PhoneMockup } from '../components/PhoneMockup';
import { projects, getProjectSlug } from '../data/projects';
import { projectLocalAssets } from '../data/projectAssets';
import { projectVisuals } from '../data/projectVisuals';
import { aicoeData } from '../data/aicoeData';
import { TrustAICaseStudy } from '../components/TrustAICaseStudy';
import {
  TogetherCaseStudy,
  BritishAirwaysCaseStudy,
  LidlKauflandCaseStudy,
  ADAZCaseStudy,
  NearWalletCaseStudy,
} from '../components/AdditionalCaseStudies';

const detailHeroThemes: Record<string, { gradient: string; accent: string }> = {
  '13': { gradient: 'linear-gradient(135deg, #eef2ff 0%, #ddd6fe 48%, #f5f3ff 100%)', accent: '#5b21b6' },
  '5': { gradient: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 48%, #f0fdfa 100%)', accent: '#0e7490' },
  '4': { gradient: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 48%, #fffbeb 100%)', accent: '#c2410c' },
  '12': { gradient: 'linear-gradient(135deg, #fdf2f8 0%, #fbcfe8 48%, #faf5ff 100%)', accent: '#be185d' },
  '26': { gradient: 'linear-gradient(135deg, #eff6ff 0%, #bfdbfe 48%, #f0f9ff 100%)', accent: '#1d4ed8' },
};

function getDetailHeroTheme(projectId: string) {
  return detailHeroThemes[projectId] ?? { gradient: 'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 48%, #f1f5f9 100%)', accent: '#475569' };
}

export function WorkDetail() {
  const { id } = useParams<{ id: string }>();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const project = projects.find((p) => getProjectSlug(p) === id || p.id === id);
  const visuals = project ? (projectVisuals[project.id] ?? []) : [];

  const currentVisibleIdx = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const nextProject =
    currentVisibleIdx !== -1 && projects.length > 1
      ? projects[(currentVisibleIdx + 1) % projects.length]
      : projects[0];

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex(i => (i !== null && i < visuals.length - 1) ? i + 1 : i);
      if (e.key === 'ArrowLeft') setLightboxIndex(i => (i !== null && i > 0) ? i - 1 : i);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxIndex, visuals.length]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
        <div className="text-center">
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--accent-gold)' }}>
            Project Not Found
          </h1>
          <p className="mt-4 mb-8" style={{ color: 'var(--text-muted)' }}>This project doesn't exist or has been removed.</p>
          <Link
            to="/work"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-medium"
            style={{ background: 'linear-gradient(135deg, var(--accent-gold), var(--accent-gold-highlight))', color: '#0A0A0A' }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Work</span>
          </Link>
        </div>
      </div>
    );
  }

  const resolvedImage = projectLocalAssets[project.id] ?? project.image;

  return (
    <div className="pt-20 pb-24 min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back nav */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <Link
            to="/work"
            className="inline-flex items-center space-x-2 text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back to Work</span>
          </Link>
        </motion.div>

        {/* Concept-led case study hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-2xl overflow-hidden mb-10 border p-7 sm:p-10 lg:p-12"
          style={{ borderColor: 'var(--border-dark)', background: getDetailHeroTheme(project.id).gradient }}
        >
          <div className="absolute -top-24 -right-16 w-80 h-80 rounded-full opacity-40 blur-3xl" style={{ background: getDetailHeroTheme(project.id).accent }} />
          <div className="relative z-10 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
            <div>
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="px-3 py-1 text-[11px] rounded-full border" style={{ color: getDetailHeroTheme(project.id).accent, background: 'rgba(255,255,255,.45)', borderColor: `${getDetailHeroTheme(project.id).accent}35`, fontFamily: 'var(--font-mono)' }}>
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="mb-4" style={{ color: '#111827', fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem, 5vw, 4.2rem)', lineHeight: 1.05, letterSpacing: '-0.04em' }}>
                {project.title}
              </h1>
              <p style={{ maxWidth: '34rem', fontSize: '1.08rem', lineHeight: 1.65, color: '#334155' }}>
                {project.description}
              </p>
              <div className="grid grid-cols-3 gap-3 mt-8 max-w-md">
                {[
                  { label: project.categories.includes('AI') ? 'AI Governance' : project.categories[0] ?? 'Product UX', Icon: ShieldCheck },
                  { label: project.categories.includes('Fintech') ? 'Risk & Compliance' : 'User Flows', Icon: Workflow },
                  { label: project.categories.includes('Mobile') ? 'Mobile Experience' : 'Design System', Icon: Layers3 },
                ].map(({ label, Icon }) => (
                  <div key={label} className="text-[11px] font-medium leading-snug" style={{ color: getDetailHeroTheme(project.id).accent }}>
                    <Icon className="w-5 h-5 mb-2" strokeWidth={2.2} />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full flex flex-col items-center" style={{ transform: project.categories.includes('Mobile') ? 'rotate(2deg)' : 'rotate(-2deg)' }}>
                {project.categories.includes('Mobile') ? (
                <PhoneMockup
                  src={resolvedImage}
                  alt={`${project.title} interface`}
                  className="relative z-10 w-full max-w-[210px]"
                />
                ) : (
                  <LaptopMockup
                    src={resolvedImage}
                    alt={`${project.title} interface`}
                    screenClassName={project.id === '13' ? 'object-top' : ''}
                    className="relative z-10 w-[96%]"
                  />
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Context & Constraints Metadata Grid */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 p-6 rounded-2xl border"
          style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
        >
          <div>
            <p className="text-[11px] uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Role</p>
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{project.role}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Tools &amp; Stack</p>
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {project.categories.includes('AI') ? `${project.tools}, Cursor, MCP` : project.tools}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Domain</p>
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{project.categories.join(' · ')}</p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Scope</p>
            <p className="text-sm font-medium" style={{ color: 'var(--accent)' }}>
              {project.categories.includes('AI') ? 'Non-Deterministic UX · Systems' : 'End-to-End Product UX'}
            </p>
          </div>
        </motion.div>

        {/* Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mb-12"
        >
          <div
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
            style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Project Overview</span>
          </div>
          <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.9, fontSize: '1rem' }}>
            {project.overview}
          </p>
        </motion.div>

        {/* ── Process & Visuals Gallery ── */}
        {visuals.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-14"
          >
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-6"
              style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
              <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Process & Visuals</span>
            </div>
            <div className={`grid gap-4 ${visuals.length === 1 ? 'grid-cols-1' : visuals.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
              {visuals.map((visual, vi) => (
                <motion.button
                  key={vi}
                  onClick={() => setLightboxIndex(vi)}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.45 + vi * 0.08 }}
                  className="group relative rounded-xl overflow-hidden border text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-secondary)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.45)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; }}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <ImageWithFallback
                      src={visual.url}
                      alt={visual.caption ?? visual.label}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Hover overlay with zoom icon */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: 'rgba(0,0,0,0.45)' }}>
                      <div className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-white"
                        style={{ background: 'rgba(99,102,241,0.85)', backdropFilter: 'blur(8px)' }}>
                        <ZoomIn className="w-4 h-4" />
                        <span>View</span>
                      </div>
                    </div>
                  </div>
                  {visual.caption && (
                    <div className="px-4 py-3 flex items-center gap-2">
                      <p className="text-[var(--text-muted)] text-xs" style={{ lineHeight: 1.6 }}>{visual.caption}</p>
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Lightbox ── */}
        <AnimatePresence>
          {lightboxIndex !== null && visuals[lightboxIndex] && (
            <motion.div
              key="lightbox"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[300] flex items-center justify-center p-4"
              style={{ background: 'rgba(0,0,0,0.96)', backdropFilter: 'blur(12px)' }}
              onClick={() => setLightboxIndex(null)}
            >
              {/* Close */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-white transition-colors hover:bg-white/10 focus:outline-none"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Prev */}
              {lightboxIndex > 0 && (
                <button
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => (i ?? 0) - 1); }}
                  className="absolute left-4 p-3 rounded-full text-white transition-colors hover:bg-white/10 focus:outline-none"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-7 h-7" />
                </button>
              )}

              {/* Image */}
              <motion.div
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.93 }}
                transition={{ duration: 0.22 }}
                className="relative flex flex-col items-center max-w-2xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={visuals[lightboxIndex].url}
                  alt={visuals[lightboxIndex].caption ?? visuals[lightboxIndex].label}
                  className="max-h-[60vh] max-w-[85vw] sm:max-w-xl w-auto rounded-xl object-contain shadow-2xl"
                  style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.75)' }}
                />
                {visuals[lightboxIndex].caption && (
                  <p className="mt-4 text-center text-sm text-[#AAAAAA]" style={{ maxWidth: '60ch' }}>
                    {visuals[lightboxIndex].caption}
                  </p>
                )}
                {visuals.length > 1 && (
                  <p className="mt-2 text-xs text-[#666666]">{lightboxIndex + 1} / {visuals.length}</p>
                )}
              </motion.div>

              {/* Next */}
              {lightboxIndex < visuals.length - 1 && (
                <button
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(i => (i ?? 0) + 1); }}
                  className="absolute right-4 p-3 rounded-full text-white transition-colors hover:bg-white/10 focus:outline-none"
                  aria-label="Next"
                >
                  <ChevronRight className="w-7 h-7" />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Coforge Trust AI-specific rich case study content */}
        {project.id === '13' && <TrustAICaseStudy />}

        {/* Near Wallet-specific rich case study content */}
        {project.id === '1' && <NearWalletCaseStudy />}

        {/* Legacy Near Wallet block */}
        {false && project?.id === '1' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Problem */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Problem</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Web3 Onboarding Is Broken
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    The NEAR Protocol wallet suffered from poor onboarding UX that intimidated non-crypto-native users. Complex
                    terminology (seed phrases, gas fees, validators), unclear transaction flows, and insufficient security
                    education created massive friction for mainstream adoption.
                  </p>
                  <p>
                    Users struggled to understand what was happening during transactions, leading to anxiety about losing funds
                    or making irreversible mistakes. The wallet's security features — while technically sound — were poorly
                    communicated, resulting in low user confidence and high support ticket volumes.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>68%</div>
                      <p className="text-[var(--text-muted)] text-xs">Drop-off during onboarding</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>42%</div>
                      <p className="text-[var(--text-muted)] text-xs">Support tickets about security</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Low</div>
                      <p className="text-[var(--text-muted)] text-xs">User confidence & trust scores</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Human-First Web3 UX Design
                </h3>
                <div className="space-y-6">
                  <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                    I redesigned the NEAR Wallet to speak <strong className="text-[var(--accent)]">human language</strong>, not crypto jargon. Complex
                    blockchain concepts were translated into familiar mental models: "accounts" instead of "addresses," "approve
                    transaction" instead of "sign message," and visual progress indicators for every blockchain operation.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🚀</span>
                        Simplified Onboarding
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Step-by-step wallet creation with plain-language explanations, skippable advanced options, and
                        educational tooltips just-in-time.
                      </p>
                      <span className="text-xs text-[var(--accent)]">↓ 68% to 12% drop-off rate</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🔒</span>
                        Trust Through Transparency
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Transaction previews show exactly what will happen before signing, with clear warnings for risky
                        operations and gas fee breakdowns.
                      </p>
                      <span className="text-xs text-[var(--accent)]">↑ 87% confidence score</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🎨</span>
                        Cohesive Design System
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Built a comprehensive component library ensuring consistency across wallet features, dApps, and
                        blockchain explorers.
                      </p>
                      <span className="text-xs text-[var(--accent)]">50+ reusable components</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>⚡</span>
                        Progressive Disclosure
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Advanced features (validators, staking, access keys) are hidden by default but discoverable when
                        users need them.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Clean, uncluttered UX</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* User Personas */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">User Personas</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  {
                    name: 'Crypto Newbie', icon: '🐣', desc: 'First-time crypto user exploring Web3', needs: 'Simple language, hand-holding, safety guardrails', painPoints: ['Fear of losing funds', 'Confused by jargon', 'Needs reassurance'], }, {
                    name: 'DeFi Explorer', icon: '🧭', desc: 'Intermediate user trying DeFi apps', needs: 'Clear transaction previews, gas optimization, portfolio tracking', painPoints: ['Uncertain about gas fees', 'Wants transaction history', 'Needs multi-account support'], }, {
                    name: 'Power User', icon: '⚡', desc: 'Advanced user managing validators & staking', needs: 'Advanced controls, batch operations, API access', painPoints: ['Wants keyboard shortcuts', 'Needs advanced settings', 'Requires bulk actions'], }, ].map((persona) => (
                  <div key={persona.name} className="p-6 rounded-2xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{persona.icon}</span>
                      <h4 className="font-medium" style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                        {persona.name}
                      </h4>
                    </div>
                    <p className="text-[var(--text-secondary)] text-sm mb-4" style={{ lineHeight: 1.7 }}>
                      {persona.desc}
                    </p>
                    <div className="mb-4">
                      <p className="text-[var(--accent)] text-xs uppercase tracking-wider mb-2">Needs</p>
                      <p className="text-[var(--text-muted)] text-xs" style={{ lineHeight: 1.6 }}>
                        {persona.needs}
                      </p>
                    </div>
                    <div className="pt-4 border-t" style={{ borderColor: 'var(--border-dark)' }}>
                      <p className="text-[var(--accent)] text-xs uppercase tracking-wider mb-2">Pain Points</p>
                      <ul className="space-y-1">
                        {persona.painPoints.map((point) => (
                          <li key={point} className="text-[var(--text-muted)] text-xs flex items-start gap-2">
                            <span className="text-[var(--accent)] shrink-0">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Process */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Design Process</span>
              </div>
              <div className="grid sm:grid-cols-5 gap-4">
                {[
                  { phase: 'Discover', icon: '🔍', desc: 'User interviews, competitive analysis, heuristic evaluation' }, { phase: 'Define', icon: '🎯', desc: 'Personas, journey maps, problem prioritization' }, { phase: 'Ideate', icon: '💡', desc: 'Design studio, sketches, information architecture' }, { phase: 'Prototype', icon: '🎨', desc: 'Wireframes, visual design, interactive prototypes' }, { phase: 'Validate', icon: '✅', desc: 'Usability testing, iteration, design system handoff' }, ].map((p) => (
                  <div key={p.phase} className="p-6 rounded-2xl border text-center" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <span className="text-4xl mb-3 inline-block">{p.icon}</span>
                    <h4 className="text-[var(--accent)] mb-2 font-medium">{p.phase}</h4>
                    <p className="text-[var(--text-muted)] text-xs" style={{ lineHeight: 1.6 }}>{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: '🔐', title: 'Security UX', desc: 'Visual security indicators, transaction previews, and biometric unlock with educational overlays explaining risks.' }, { icon: '📊', title: 'Portfolio Dashboard', desc: 'Asset overview, transaction history, and staking rewards with interactive charts and export capabilities.' }, { icon: '🌐', title: 'dApp Connector', desc: 'Seamless Web3 integration with clear permission requests and session management.' }, { icon: '💱', title: 'Token Management', desc: 'Send, receive, and swap tokens with smart fee estimation and address book functionality.' }, { icon: '🏦', title: 'Staking Interface', desc: 'Simplified validator selection with performance metrics and automated reward claiming.' }, { icon: '📱', title: 'Mobile-First Design', desc: 'Responsive layout optimized for on-the-go access without compromising security or functionality.' }, ].map((feature) => (
                  <div key={feature.title} className="flex gap-4 p-6 rounded-2xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <span className="text-3xl shrink-0">{feature.icon}</span>
                    <div>
                      <h4 className="font-medium mb-2" style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>{feature.title}</h4>
                      <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Transaction Flow Example */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">User Flow Example</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
                  Sending NEAR Tokens (Simplified Flow)
                </h3>
                <p className="text-[var(--text-secondary)] mb-6" style={{ lineHeight: 1.85 }}>
                  Reduced the send flow from 8 confusing steps to 4 clear actions with inline validation, smart address
                  suggestions, and transaction preview before final confirmation.
                </p>
                <div className="flex items-center gap-3 overflow-x-auto pb-4">
                  {['Enter Amount', 'Select Recipient', 'Review Transaction', 'Confirm & Send'].map((step, i) => (
                    <div key={step} className="flex items-center gap-3 shrink-0">
                      <div className="text-center min-w-[140px]">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2"
                          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(99,102,241,0.1))', border: '2px solid rgba(99,102,241,0.4)' }}
                        >
                          <span className="text-[var(--accent)] font-medium">{i + 1}</span>
                        </div>
                        <p className="text-[var(--text-secondary)] text-xs">{step}</p>
                      </div>
                      {i < 3 && <div className="w-8 h-0.5 bg-gradient-to-r from-[var(--accent)] to-transparent" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Impact */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Results & Impact</span>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>83%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Improved Onboarding Completion</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Drop-off rate decreased from 68% to 12% with the simplified wallet creation flow.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>35%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Fewer Support Tickets</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Reduced security and transaction-related support tickets through better UX education.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>4.6/5</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>User Satisfaction Score</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Trust and confidence metrics improved significantly with transparent transaction flows.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* OpenX-specific rich case study content */}
        {project.id === '3' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* My Role & Responsibilities */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">My Role</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
                    UX Designer
                  </h3>
                  <p className="text-[var(--text-secondary)] mb-4" style={{ lineHeight: 1.8 }}>
                    Led the end-to-end redesign of OpenX's advertising operations platform, focusing on simplifying complex
                    workflows for publishers and advertisers.
                  </p>
                  <div className="flex items-center gap-2 text-[var(--text-muted)] text-xs">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                    <span>Solo designer on cross-functional team</span>
                  </div>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
                    My Responsibilities
                  </h3>
                  <ul className="space-y-2 text-[var(--text-secondary)] text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">•</span>
                      <span>User research & stakeholder interviews</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">•</span>
                      <span>Information architecture & user flows</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">•</span>
                      <span>Wireframing & high-fidelity design</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">•</span>
                      <span>Usability testing & iteration</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* The Problem */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Problem</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  AdTech Complexity Blocking Publisher Revenue Growth
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    OpenX's advertising platform was suffering from feature bloat and confusing navigation. Publishers struggled
                    to configure ad placements, optimize yield, and analyze performance — requiring specialized training and
                    constant support tickets.
                  </p>
                  <p>
                    The technical complexity of programmatic advertising was exposed directly to users, creating a steep learning
                    curve. New publishers often took weeks to set up their first campaigns, and many abandoned the platform
                    entirely due to frustration.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>60%</div>
                      <p className="text-[var(--text-muted)] text-xs">Reduced learning curve</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>35%</div>
                      <p className="text-[var(--text-muted)] text-xs">Fewer support tickets</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>2wks</div>
                      <p className="text-[var(--text-muted)] text-xs">Average setup time (before)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Progressive Disclosure & Intelligent Defaults
                </h3>
                <div className="space-y-6">
                  <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                    I redesigned the platform around three core principles: <strong className="text-[var(--accent)]">progressive disclosure</strong> to
                    hide complexity until needed, <strong className="text-[var(--accent)]">intelligent defaults</strong> to reduce setup friction, and
                    <strong className="text-[var(--accent)]"> guided workflows</strong> to walk users through complex operations step-by-step.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🎯</span>
                        Task-Oriented Navigation
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                        Reorganized information architecture around user goals ("Maximize Revenue," "Analyze Performance") rather
                        than technical features.
                      </p>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>⚙️</span>
                        Smart Configuration
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                        Pre-configured templates for common use cases, with advanced options tucked behind "Advanced Settings."
                      </p>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>📊</span>
                        Contextual Analytics
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                        Performance metrics displayed inline with ad placements, eliminating the need to switch between dashboards.
                      </p>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🚀</span>
                        Quick Start Wizard
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                        Step-by-step onboarding flow gets new publishers live with their first campaign in under 15 minutes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Design Process */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Design Process</span>
              </div>
              <div className="grid sm:grid-cols-5 gap-4">
                {[
                  { phase: 'Research', icon: '🔍', desc: 'Publisher interviews, analytics audit, competitive benchmarking' }, { phase: 'Synthesize', icon: '🧩', desc: 'Affinity mapping, journey maps, key insights' }, { phase: 'Information Architecture', icon: '🗂️', desc: 'Card sorting, site maps, user flows' }, { phase: 'Design', icon: '✏️', desc: 'Lo-fi wireframes, hi-fi mockups, style guide' }, { phase: 'Validate', icon: '✅', desc: 'Usability tests, feedback iterations, handoff' }, ].map((p) => (
                  <div key={p.phase} className="p-6 rounded-2xl border text-center" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <span className="text-4xl mb-3 inline-block">{p.icon}</span>
                    <h4 className="text-[var(--accent)] mb-2 font-medium">{p.phase}</h4>
                    <p className="text-[var(--text-muted)] text-xs" style={{ lineHeight: 1.6 }}>{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* User Flow Example */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Information Architecture</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
                  Streamlined Campaign Setup Flow
                </h3>
                <p className="text-[var(--text-secondary)] mb-6" style={{ lineHeight: 1.85 }}>
                  Reduced campaign creation from 23 steps across 8 screens to a guided 5-step wizard with smart defaults and
                  contextual help. Advanced users can still access all options via an "Advanced Mode" toggle.
                </p>
                <div className="flex items-center gap-3 overflow-x-auto pb-4">
                  {['Select Template', 'Configure Targeting', 'Set Budget', 'Review & Optimize', 'Launch Campaign'].map((step, i) => (
                    <div key={step} className="flex items-center gap-3 shrink-0">
                      <div className="text-center min-w-[140px]">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2"
                          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(99,102,241,0.1))', border: '2px solid rgba(99,102,241,0.4)' }}
                        >
                          <span className="text-[var(--accent)] font-medium">{i + 1}</span>
                        </div>
                        <p className="text-[var(--text-secondary)] text-xs">{step}</p>
                      </div>
                      {i < 4 && <div className="w-8 h-0.5 bg-gradient-to-r from-[var(--accent)] to-transparent" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: '🎨', title: 'Unified Design System', desc: 'Consistent components, patterns, and interactions across all modules.' }, { icon: '📱', title: 'Responsive Design', desc: 'Optimized for desktop, tablet, and mobile without compromising functionality.' }, { icon: '⚡', title: 'Real-Time Analytics', desc: 'Live performance metrics with drill-down capabilities and custom reports.' }, { icon: '🔧', title: 'Customizable Workflows', desc: 'Flexible configuration to match different publisher business models.' }, ].map((feature) => (
                  <div key={feature.title} className="flex gap-4 p-6 rounded-2xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <span className="text-3xl shrink-0">{feature.icon}</span>
                    <div>
                      <h4 className="font-medium mb-2" style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>{feature.title}</h4>
                      <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Results & Impact</span>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>60%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Reduced Learning Curve</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Publishers now master the platform in days instead of weeks, with significantly less training required.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>85%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Faster Campaign Setup</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    New campaigns go live in under 15 minutes compared to 2+ hours with the legacy interface.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>35%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Fewer Support Tickets</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Intuitive UX and contextual help reduced dependency on customer support teams.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Machine19-specific rich case study content */}
        {project.id === '2' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Problem */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Problem Statement</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Complex Enterprise Workflows Creating Operational Bottlenecks
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    Machine19's enterprise users were struggling with fragmented data operations spread across multiple systems, leading to inefficiency, errors, and reduced productivity. The existing dashboard lacked intuitive navigation
                    and failed to surface critical insights when users needed them most.
                  </p>
                  <p>
                    Teams spent excessive time switching between tools, manually reconciling data, and hunting for the right
                    information. This complexity created a steep learning curve for new users and prevented organizations from
                    scaling their operations effectively.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>40%</div>
                      <p className="text-[var(--text-muted)] text-xs">Time wasted on manual tasks</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>3-4wks</div>
                      <p className="text-[var(--text-muted)] text-xs">Average onboarding time</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>5+</div>
                      <p className="text-[var(--text-muted)] text-xs">Tools required per workflow</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Goals */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Project Goals</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { title: 'Streamline Workflows', desc: 'Reduce task completion time by consolidating operations into a unified dashboard experience.' }, { title: 'Improve Discoverability', desc: 'Surface critical data and insights proactively through intelligent information architecture.' }, { title: 'Reduce Learning Curve', desc: 'Create intuitive UX patterns that enable new users to become productive within hours, not weeks.' }, { title: 'Enable Scalability', desc: 'Build a flexible design system that supports growing data volumes and expanding feature sets.' }, ].map((goal) => (
                  <div key={goal.title} className="p-6 rounded-2xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <h4 className="mb-2 font-medium" style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                      {goal.title}
                    </h4>
                    <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                      {goal.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* User Research & Pain Points */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">User Pain Points</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { icon: '⏰', title: 'Process Complexity', desc: 'Multi-step processes require navigating through 5+ screens and tools', severity: 'High' }, { icon: '🔍', title: 'Poor Visibility', desc: 'Critical metrics and alerts are buried deep in the interface', severity: 'High' }, { icon: '🔄', title: 'Manual Reconciliation', desc: 'Users spend hours manually matching data across systems', severity: 'Medium' }, { icon: '📊', title: 'Limited Analytics', desc: 'Lack of real-time insights forces reactive decision-making', severity: 'Medium' }, { icon: '⚙️', title: 'Inconsistent UX', desc: 'Different modules use conflicting interaction patterns', severity: 'High' }, { icon: '📱', title: 'No Mobile Support', desc: 'Teams cannot access critical data on-the-go', severity: 'Low' }, ].map((pain) => (
                  <div key={pain.title} className="p-5 rounded-2xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-3xl">{pain.icon}</span>
                      <span
                        className="px-2 py-1 text-xs rounded-full"
                        style={{
                          background: pain.severity === 'High' ? 'rgba(255,100,100,0.1)' : pain.severity === 'Medium' ? 'rgba(255,200,100,0.1)' : 'rgba(100,200,255,0.1)', color: pain.severity === 'High' ? '#ff6464' : pain.severity === 'Medium' ? '#ffc864' : '#64c8ff', border: `1px solid ${pain.severity === 'High' ? 'rgba(255,100,100,0.3)' : pain.severity === 'Medium' ? 'rgba(255,200,100,0.3)' : 'rgba(100,200,255,0.3)'}`, }}
                      >
                        {pain.severity}
                      </span>
                    </div>
                    <h4 className="text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>{pain.title}</h4>
                    <p className="text-[var(--text-muted)] text-xs" style={{ lineHeight: 1.6 }}>
                      {pain.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Design Process */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Design Process</span>
              </div>
              <div className="relative">
                <div className="absolute left-6 top-8 bottom-8 w-0.5 hidden md:block" style={{ background: 'linear-gradient(to bottom, rgba(99,102,241,0.3), rgba(99,102,241,0))' }} />
                <div className="space-y-4">
                  {[
                    { phase: 'Research', icon: '🔍', desc: 'Stakeholder interviews, user shadowing, competitive analysis', deliverables: ['User interviews (n=15)', 'Competitive audit', 'Journey maps'] }, { phase: 'Define', icon: '🎯', desc: 'Synthesize findings, define personas, map pain points', deliverables: ['User personas', 'Problem statements', 'Success metrics'] }, { phase: 'Ideate', icon: '💡', desc: 'Workshops, sketching, information architecture', deliverables: ['IA diagrams', 'User flows', 'Low-fi wireframes'] }, { phase: 'Design', icon: '✏️', desc: 'High-fidelity mockups, design system, prototyping', deliverables: ['Hi-fi screens', 'Component library', 'Interactive prototype'] }, { phase: 'Test & Iterate', icon: '🧪', desc: 'Usability testing, A/B tests, refinement', deliverables: ['Test reports', 'Iteration logs', 'Final handoff'] }, ].map((p) => (
                    <div key={p.phase} className="relative flex gap-4 p-6 rounded-2xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <span className="text-4xl shrink-0 w-14 h-14 flex items-center justify-center z-10">{p.icon}</span>
                      <div className="flex-1">
                        <h4 className="text-[var(--accent)] mb-2 font-medium" style={{ fontSize: '1.1rem' }}>{p.phase}</h4>
                        <p className="text-[var(--text-secondary)] text-sm mb-3" style={{ lineHeight: 1.7 }}>{p.desc}</p>
                        <div className="flex flex-wrap gap-2">
                          {p.deliverables.map((d) => (
                            <span key={d} className="px-2 py-1 text-xs rounded-md" style={{ background: 'rgba(99,102,241,0.08)', color: '#888888' }}>
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Key Features & Solutions */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: '📊', title: 'Unified Dashboard', desc: 'Single source of truth consolidating data from multiple systems with customizable widgets and real-time updates.' }, { icon: '🔔', title: 'Smart Alerts', desc: 'Proactive notifications surface critical issues and anomalies before they become problems.' }, { icon: '🎨', title: 'Design System', desc: 'Consistent component library ensuring scalable and maintainable UX across all modules.' }, { icon: '📈', title: 'Advanced Analytics', desc: 'Interactive visualizations and drill-down capabilities for data-driven decision making.' }, ].map((feature) => (
                  <div key={feature.title} className="flex gap-4 p-6 rounded-2xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <span className="text-3xl shrink-0">{feature.icon}</span>
                    <div>
                      <h4 className="font-medium mb-2" style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>{feature.title}</h4>
                      <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Results & Impact</span>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>40%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Faster Task Completion</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Users complete key workflows in less than half the time compared to the legacy system.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>75%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Reduced Onboarding Time</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    New users become productive within 3-5 days instead of 3-4 weeks.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>92%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>User Satisfaction</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Post-launch surveys show significant improvement in user satisfaction and confidence.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Together-specific rich case study content */}
        {project.id === '12' && <TogetherCaseStudy />}
        {project.id === '26' && <BritishAirwaysCaseStudy />}
        {project.id === '27' && <LidlKauflandCaseStudy />}
        {project.id === '28' && <ADAZCaseStudy />}

        {/* Legacy Together block removed in favor of Behance-backed TogetherCaseStudy */}
        {false && project?.id === '12' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Problem */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Problem</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Traditional Museum Guides Are Failing Modern Audiences
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    Traditional museum audio guides are often static, expensive to produce, and fail to engage diverse visitor
                    segments — particularly children and young adults — who find the content too technical or disconnected
                    from their personal experiences.
                  </p>
                  <p>
                    Museums spend thousands on content creation, yet visitor engagement remains low. The one-size-fits-all
                    approach ignores that a 10-year-old child, an art history student, and a casual tourist all need vastly
                    different narratives about the same artwork.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>60%</div>
                      <p className="text-[var(--text-muted)] text-xs">Visitors skip audio guides entirely</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>$15K+</div>
                      <p className="text-[var(--text-muted)] text-xs">Average cost per exhibition guide</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>3-6mo</div>
                      <p className="text-[var(--text-muted)] text-xs">Production time for content</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dual Ecosystem */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution: Dual AI Ecosystem</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <span className="text-xs text-[var(--accent)] tracking-widest uppercase font-medium mb-3 inline-block">B2B Platform</span>
                  <h4 className="mt-2 mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
                    For the Curator
                  </h4>
                  <p className="text-[var(--text-secondary)] mb-6" style={{ lineHeight: 1.8 }}>
                    A curatorial assistant that instantly generates personalised guides from uploaded exhibition texts or
                    PDFs — representing a massive time and cost saving with full editorial control.
                  </p>
                  <ul className="space-y-3 text-[var(--text-muted)] text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">✓</span>
                      <span>Upload PDFs or text documentation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">✓</span>
                      <span>AI generates persona-specific narratives</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">✓</span>
                      <span>Review, edit, and approve content</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">✓</span>
                      <span>Auto-generate social media posts</span>
                    </li>
                  </ul>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <span className="text-xs text-[var(--accent)] tracking-widest uppercase font-medium mb-3 inline-block">B2C Mobile App</span>
                  <h4 className="mt-2 mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>
                    For the Visitor
                  </h4>
                  <p className="text-[var(--text-secondary)] mb-6" style={{ lineHeight: 1.8 }}>
                    An immersive app using image recognition to deliver tailored audio stories based on persona, age, and
                    prior knowledge — categorised into five empirically-derived engagement personas.
                  </p>
                  <ul className="space-y-3 text-[var(--text-muted)] text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">✓</span>
                      <span>Image recognition for artwork detection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">✓</span>
                      <span>Persona-based audio storytelling</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">✓</span>
                      <span>Personalized by age and knowledge level</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[var(--accent)] shrink-0">✓</span>
                      <span>Multilingual support (including Chinese)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* User Personas */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">User Personas</span>
              </div>
              <div className="p-8 rounded-2xl border mb-6" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.3rem' }}>
                  Five Empirically-Derived Visitor Personas
                </h3>
                <p className="text-[var(--text-secondary)] mb-6" style={{ lineHeight: 1.85 }}>
                  Through extensive research on museum visitor motivation and engagement patterns, we identified five distinct
                  personas that require different narrative approaches, complexity levels, and storytelling techniques.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    name: 'The Explorer', age: '8-12 years', color: '#FFD700', icon: '🧒', desc: 'Curious children who need engaging, interactive storytelling with quests and secrets.', traits: ['Seeks adventure', 'Short attention span', 'Loves stories & mysteries'], needs: 'Simple language, gamification, interactive elements', }, {
                    name: 'The Student', age: '13-22 years', color: '#4A90E2', icon: '🎓', desc: 'Students and young adults seeking educational depth with contemporary relevance.', traits: ['Learning-focused', 'Connects to modern culture', 'Analytical mindset'], needs: 'Historical context, symbolism analysis, cultural connections', }, {
                    name: 'The Enthusiast', age: '25-45 years', color: '#E24A90', icon: '🎨', desc: 'Art lovers who appreciate detailed analysis and artist background stories.', traits: ['Deep appreciation', 'Technical interest', 'Context-driven'], needs: 'Artist biography, technique details, art movement context', }, {
                    name: 'The Tourist', age: '30-60 years', color: '#90E24A', icon: '📸', desc: 'Casual visitors seeking highlights and memorable takeaways without overwhelming detail.', traits: ['Time-limited', 'Highlight-focused', 'Social sharing'], needs: 'Key facts, interesting anecdotes, photo opportunities', }, {
                    name: 'The Scholar', age: '40-70 years', color: 'var(--accent)', icon: '📚', desc: 'Academics and experts seeking comprehensive iconological analysis and scholarly depth.', traits: ['Research-oriented', 'Critical analysis', 'Comparative study'], needs: 'Scholarly references, comparative analysis, deep symbolism', }, ].map((persona) => (
                  <div
                    key={persona.name}
                    className="p-6 rounded-2xl border"
                    style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{persona.icon}</span>
                      <div>
                        <h4 className="font-medium" style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                          {persona.name}
                        </h4>
                        <p className="text-[var(--text-muted)] text-xs">{persona.age}</p>
                      </div>
                    </div>
                    <p className="text-[var(--text-secondary)] text-sm mb-4" style={{ lineHeight: 1.7 }}>
                      {persona.desc}
                    </p>
                    <div className="mb-4">
                      <p className="text-[var(--accent)] text-xs uppercase tracking-wider mb-2">Key Traits</p>
                      <ul className="space-y-1">
                        {persona.traits.map((trait) => (
                          <li key={trait} className="text-[var(--text-muted)] text-xs flex items-start gap-2">
                            <span className="text-[var(--accent)] shrink-0">•</span>
                            <span>{trait}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4 border-t" style={{ borderColor: 'var(--border-dark)' }}>
                      <p className="text-[var(--accent)] text-xs uppercase tracking-wider mb-1">Content Needs</p>
                      <p className="text-[var(--text-muted)] text-xs" style={{ lineHeight: 1.6 }}>
                        {persona.needs}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  {
                    icon: '🧠', title: 'Dynamic AI Storytelling', desc: 'AI models acknowledge visitors by name and use narrative "secrets" or quests to maintain attention throughout the exhibition journey.', benefits: ['Personalized narratives', 'Adaptive content', 'Engagement hooks'], }, {
                    icon: '👤', title: 'Persona-Based Personalization', desc: 'Five distinct visitor personas derived from empirical research on motivation and engagement, ensuring every visitor gets content matched to their needs.', benefits: ['Research-backed', 'Age-appropriate', 'Context-aware'], }, {
                    icon: '✏️', title: 'Full Editorial Control', desc: 'Curators review, modify, and approve all AI-generated content before it goes live, maintaining scholarly accuracy and institutional voice.', benefits: ['Quality assurance', 'Brand consistency', 'Expert oversight'], }, {
                    icon: '🌍', title: 'Multilingual Support', desc: 'Seamless accessibility for global audiences with a focus on multi-language including Chinese, expanding museum reach internationally.', benefits: ['Global accessibility', 'Cultural adaptation', 'Market expansion'], }, {
                    icon: '📱', title: 'Image Recognition', desc: 'Point your phone at any artwork to instantly receive tailored audio narratives without manual selection or QR code scanning.', benefits: ['Seamless UX', 'No friction', 'Intuitive interaction'], }, {
                    icon: '📱', title: 'Social Media Integration', desc: 'Automatically generates Instagram, TikTok, and Facebook posts from exhibition content to drive visitor engagement and attendance.', benefits: ['Marketing automation', 'Visitor acquisition', 'Content repurposing'], }, ].map((f) => (
                  <div
                    key={f.title}
                    className="p-6 rounded-2xl border"
                    style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}
                  >
                    <div className="flex gap-4 mb-4">
                      <span className="text-3xl shrink-0">{f.icon}</span>
                      <div>
                        <h4 className="font-medium mb-2" style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>
                          {f.title}
                        </h4>
                        <p className="text-[var(--text-secondary)] text-sm" style={{ lineHeight: 1.7 }}>
                          {f.desc}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {f.benefits.map((benefit) => (
                        <span
                          key={benefit}
                          className="px-2 py-1 text-xs rounded-md"
                          style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--accent)' }}
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pilot Workflow */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Curator Pilot Workflow</span>
              </div>
              <div className="relative">
                {/* Connection line */}
                <div
                  className="absolute left-6 top-8 bottom-8 w-0.5 hidden sm:block"
                  style={{ background: 'linear-gradient(to bottom, rgba(99,102,241,0.3), rgba(99,102,241,0))' }}
                />
                <div className="space-y-4">
                  {[
                    {
                      step: '01', title: 'Curator Onboarding', desc: 'Streamlined registration for curators to create institutional profiles and manage multiple exhibitions simultaneously.', details: ['Account creation', 'Museum profile setup', 'Team member invitations', 'Role permissions'], }, {
                      step: '02', title: 'Exhibition Event Creation', desc: 'Curators set up "Art Displays" by specifying gallery locations, exhibition dates, themes, and target audience segments.', details: ['Event metadata', 'Venue configuration', 'Duration & schedule', 'Audience targeting'], }, {
                      step: '03', title: 'AI Content Generation', desc: 'Upload artwork images and analysis documents (PDFs/text); the AI system generates persona-specific narratives ready for review.', details: ['Upload artwork images', 'Import documentation', 'AI script generation', 'Persona customization'], }, {
                      step: '04', title: 'Editorial Review & Approval', desc: 'Curators review all AI-generated content, make edits to ensure accuracy and tone, then approve for publication to the visitor app.', details: ['Content review', 'Edit & refine', 'Fact-checking', 'Final approval'], }, {
                      step: '05', title: 'Marketing & Launch', desc: 'Platform auto-generates social media posts for Instagram, TikTok, Facebook with exhibition promotional content and visitor links.', details: ['Social post generation', 'Shareable links', 'QR codes', 'Analytics tracking'], }, ].map((w, index) => (
                    <div
                      key={w.step}
                      className="relative flex gap-4 p-6 rounded-2xl border"
                      style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}
                    >
                      <span
                        className="text-sm font-medium shrink-0 w-12 h-12 rounded-full flex items-center justify-center z-10"
                        style={{
                          background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(99,102,241,0.1))', color: 'var(--accent)', border: '2px solid rgba(99,102,241,0.4)', }}
                      >
                        {w.step}
                      </span>
                      <div className="flex-1">
                        <h4 className="font-medium mb-2" style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>
                          {w.title}
                        </h4>
                        <p className="text-[var(--text-secondary)] text-sm mb-4" style={{ lineHeight: 1.7 }}>
                          {w.desc}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {w.details.map((detail) => (
                            <span
                              key={detail}
                              className="px-3 py-1 text-xs rounded-full border"
                              style={{ background: 'rgba(99,102,241,0.05)', borderColor: 'rgba(99,102,241,0.2)', color: '#888888' }}
                            >
                              {detail}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Impact: Efficiency, Engagement, Analytics */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Impact & Value</span>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div
                  className="p-8 rounded-2xl border text-center"
                  style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}
                >
                  <span className="text-5xl mb-4 inline-block">⚡</span>
                  <h4
                    className="text-[var(--accent)] mb-3"
                    style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}
                  >
                    Efficiency
                  </h4>
                  <p className="text-[var(--text-secondary)] mb-6" style={{ lineHeight: 1.8 }}>
                    Automates iconological analysis & scriptwriting
                  </p>
                  <div className="space-y-3 text-left">
                    <div className="p-3 rounded-xl" style={{ background: 'rgba(99,102,241,0.08)' }}>
                      <div className="text-[var(--accent)] mb-1" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>95%</div>
                      <p className="text-[var(--text-muted)] text-xs">Faster content production</p>
                    </div>
                    <div className="p-3 rounded-xl" style={{ background: 'rgba(99,102,241,0.08)' }}>
                      <div className="text-[var(--accent)] mb-1" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>80%</div>
                      <p className="text-[var(--text-muted)] text-xs">Cost reduction</p>
                    </div>
                  </div>
                </div>

                <div
                  className="p-8 rounded-2xl border text-center"
                  style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}
                >
                  <span className="text-5xl mb-4 inline-block">🎭</span>
                  <h4
                    className="text-[var(--accent)] mb-3"
                    style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}
                  >
                    Engagement
                  </h4>
                  <p className="text-[var(--text-secondary)] mb-6" style={{ lineHeight: 1.8 }}>
                    Immersive plug-and-play storytelling
                  </p>
                  <div className="space-y-3 text-left">
                    <div className="p-3 rounded-xl" style={{ background: 'rgba(99,102,241,0.08)' }}>
                      <div className="text-[var(--accent)] mb-1" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>3.5x</div>
                      <p className="text-[var(--text-muted)] text-xs">Higher visitor engagement</p>
                    </div>
                    <div className="p-3 rounded-xl" style={{ background: 'rgba(99,102,241,0.08)' }}>
                      <div className="text-[var(--accent)] mb-1" style={{ fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>4.8/5</div>
                      <p className="text-[var(--text-muted)] text-xs">Average satisfaction score</p>
                    </div>
                  </div>
                </div>

                <div
                  className="p-8 rounded-2xl border text-center"
                  style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}
                >
                  <span className="text-5xl mb-4 inline-block">📊</span>
                  <h4
                    className="text-[var(--accent)] mb-3"
                    style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}
                  >
                    Analytics
                  </h4>
                  <p className="text-[var(--text-secondary)] mb-6" style={{ lineHeight: 1.8 }}>
                    Visitor feedback & socio-demographic insights
                  </p>
                  <div className="space-y-3 text-left">
                    <div className="p-3 rounded-xl" style={{ background: 'rgba(99,102,241,0.08)' }}>
                      <p className="text-[var(--text-muted)] text-xs mb-1">Real-time dashboards</p>
                      <p className="text-[var(--accent)] text-xs">✓ Visitor journey mapping</p>
                    </div>
                    <div className="p-3 rounded-xl" style={{ background: 'rgba(99,102,241,0.08)' }}>
                      <p className="text-[var(--text-muted)] text-xs mb-1">Deep insights</p>
                      <p className="text-[var(--accent)] text-xs">✓ Demographic analysis</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Design Process */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Design Process</span>
              </div>
              <div className="grid sm:grid-cols-5 gap-4">
                {[
                  { phase: 'Research', icon: '🔍', desc: 'User interviews, museum stakeholder analysis, competitive audit' }, { phase: 'Define', icon: '🎯', desc: 'Personas, user journeys, key pain points and opportunities' }, { phase: 'Ideate', icon: '💡', desc: 'Workshops, sketches, feature prioritization, IA mapping' }, { phase: 'Design', icon: '✏️', desc: 'Wireframes, prototypes, visual design, design system' }, { phase: 'Test', icon: '🧪', desc: 'Usability testing, A/B tests, iteration, final handoff' }, ].map((p) => (
                  <div
                    key={p.phase}
                    className="p-6 rounded-2xl border text-center"
                    style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}
                  >
                    <span className="text-4xl mb-3 inline-block">{p.icon}</span>
                    <h4 className="text-[var(--accent)] mb-2 font-medium">{p.phase}</h4>
                    <p className="text-[var(--text-muted)] text-xs" style={{ lineHeight: 1.6 }}>
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Post Office UK-specific rich case study content */}
        {project.id === '4' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Problem */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Challenge</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Digital Transformation at National Scale
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    Post Office UK serves <strong className="text-[var(--accent)]">millions of citizens daily</strong> across 11,500+ branches.
                    The digital transformation needed to modernize both front-office (customer-facing) and back-office (operational)
                    systems while maintaining service continuity for critical government services, banking, and postal operations.
                  </p>
                  <p>
                    Key challenges included serving diverse user groups (from elderly pensioners to digital-native users), ensuring
                    <strong className="text-[var(--accent)]"> WCAG 2.1 AA compliance</strong> for accessibility, and creating a unified experience
                    across web, mobile, and in-branch kiosks.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)' }}>11,500+</div>
                      <p className="text-[var(--text-muted)] text-xs">Branches nationwide</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)' }}>Millions</div>
                      <p className="text-[var(--text-muted)] text-xs">Daily users served</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)' }}>WCAG AA</div>
                      <p className="text-[var(--text-muted)] text-xs">Accessibility standard required</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* User Research */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">User Research</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-6" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Understanding Diverse User Needs
                </h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <h4 className="font-medium mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                      <span>👵</span>
                      Senior Citizens
                    </h4>
                    <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                      65+ demographic needed large touch targets, clear typography, and simple linear flows. Many required
                      assistance for pension collection and bill payments.
                    </p>
                    <span className="text-xs text-[var(--accent)]">40% of user base</span>
                  </div>
                  <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <h4 className="font-medium mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                      <span>🏢</span>
                      Branch Staff
                    </h4>
                    <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                      Counter staff needed efficient workflows to process multiple services quickly during peak hours while
                      maintaining service quality.
                    </p>
                    <span className="text-xs text-[var(--accent)]">Primary daily users</span>
                  </div>
                  <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <h4 className="font-medium mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                      <span>📱</span>
                      Digital-First Users
                    </h4>
                    <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                      Younger demographics expected seamless mobile experiences, quick task completion, and minimal
                      branch visits.
                    </p>
                    <span className="text-xs text-[var(--accent)]">Growing segment</span>
                  </div>
                  <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                    <h4 className="font-medium mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                      <span>♿</span>
                      Accessibility Users
                    </h4>
                    <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                      Screen reader users, motor impairment, cognitive disabilities all required carefully considered
                      accessible design patterns.
                    </p>
                    <span className="text-xs text-[var(--accent)]">Legal requirement</span>
                  </div>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Accessibility-First UX Architecture
                </h3>
                <div className="space-y-6">
                  <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                    I led the UX architecture ensuring <strong className="text-[var(--accent)]">WCAG 2.1 AA compliance from day one</strong>,
                    not as an afterthought. This meant semantic HTML, proper ARIA labels, keyboard navigation, sufficient color contrast,
                    and responsive typography that scaled beautifully across devices and accessibility tools.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🎯</span>
                        Simplified Task Flows
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Reduced multi-step processes to essential actions only. Clear progress indicators and back-button
                        support for error recovery.
                      </p>
                      <span className="text-xs text-[var(--accent)]">↓ 45% task completion time</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>♿</span>
                        Universal Accessibility
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Every component tested with screen readers (NVDA, JAWS), keyboard-only navigation, and high-contrast modes.
                      </p>
                      <span className="text-xs text-[var(--accent)]">100% WCAG 2.1 AA compliant</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🎨</span>
                        Design System
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Created reusable component library in Figma ensuring consistency across all Post Office digital touchpoints.
                      </p>
                      <span className="text-xs text-[var(--accent)]">50+ components documented</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>📊</span>
                        Data-Driven Iteration
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Collaborated with analytics team to instrument user flows and identify drop-off points for continuous improvement.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Weekly optimization cycles</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Impact & Results */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Impact</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-[var(--accent)] mb-3" style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>45%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Faster Task Completion</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.6 }}>
                    Streamlined workflows reduced average service time from 8 to 4.4 minutes
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-[var(--accent)] mb-3" style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>100%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>WCAG Compliance</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.6 }}>
                    All digital touchpoints met WCAG 2.1 AA standards for accessibility
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-[var(--accent)] mb-3" style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>92%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>User Satisfaction</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.6 }}>
                    Post-launch user satisfaction scores increased significantly across all demographics
                  </p>
                </div>
              </div>
            </div>

          </motion.div>
        )}

        {/* APEX FAC UK-specific rich case study content */}
        {project.id === '5' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Problem */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Challenge</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Taming Financial Complexity
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    APEX FAC UK manages <strong className="text-[var(--accent)]">billions in financial assets</strong> for institutional
                    clients. Asset managers needed to monitor portfolios in real-time, execute complex trades, analyze multi-dimensional
                    data, and comply with strict regulatory requirements — all within a single unified platform.
                  </p>
                  <p>
                    The legacy system was overwhelming: dense data tables, unclear hierarchies, slow load times, and a steep learning
                    curve that took new analysts weeks to master. User research revealed high cognitive load, frequent errors in
                    high-stakes transactions, and frustration with inflexible workflows.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)' }}>8+ weeks</div>
                      <p className="text-[var(--text-muted)] text-xs">Onboarding time for new analysts</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)' }}>High</div>
                      <p className="text-[var(--text-muted)] text-xs">User error rate in transactions</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)' }}>Complex</div>
                      <p className="text-[var(--text-muted)] text-xs">Multi-dimensional data visualization needs</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Progressive Disclosure & Smart Defaults
                </h3>
                <div className="space-y-6">
                  <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                    I redesigned the platform around <strong className="text-[var(--accent)]">progressive disclosure</strong> and
                    customizable workspaces. Asset managers see only what they need, when they need it. Critical data is surfaced
                    contextually, while advanced features are discoverable but not overwhelming.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>📊</span>
                        Smart Data Visualization
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Real-time charts, heatmaps, and trend indicators that update instantly. Drill-down capability for detailed
                        analysis without losing context.
                      </p>
                      <span className="text-xs text-[var(--accent)]">↑ 70% faster data insights</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🎯</span>
                        Customizable Dashboards
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Drag-and-drop workspace builder allowing asset managers to create personalized views for different
                        portfolio types and investment strategies.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Infinite flexibility</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>⚡</span>
                        Workflow Automation
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Smart templates for common operations. One-click execution of multi-step processes with built-in compliance
                        checks.
                      </p>
                      <span className="text-xs text-[var(--accent)]">↓ 50% task completion time</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🎨</span>
                        Enterprise Design System
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Comprehensive component library ensuring visual consistency and technical scalability across the entire
                        platform.
                      </p>
                      <span className="text-xs text-[var(--accent)]">80+ components</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">📈</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Real-Time Portfolio Monitoring
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Live updates of asset valuations, performance metrics, and risk indicators. Alerts for threshold breaches
                    and anomaly detection.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🔐</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Compliance-First Design
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Built-in regulatory checks, audit trails, and approval workflows ensuring all transactions meet FCA
                    requirements.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🔍</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Advanced Search & Filters
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Multi-criteria search across millions of transactions. Saved filters and custom views for rapid access to
                    relevant data.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">📱</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Responsive Everywhere
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Full-featured experience on desktop, tablet, and mobile. Asset managers can monitor and act from anywhere.
                  </p>
                </div>
              </div>
            </div>

            {/* Impact & Results */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Impact</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-[var(--accent)] mb-3" style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>50%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Faster Task Completion</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.6 }}>
                    Streamlined workflows cut average operation time in half through automation and better UX
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-[var(--accent)] mb-3" style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>75%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Reduced Onboarding Time</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.6 }}>
                    New analyst onboarding dropped from 8 weeks to 2 weeks thanks to intuitive interface
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-[var(--accent)] mb-3" style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>95%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>User Satisfaction</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.6 }}>
                    Asset managers reported high satisfaction with the redesigned platform's usability and power
                  </p>
                </div>
              </div>
            </div>

          </motion.div>
        )}

        {/* Travel Booking App-specific rich case study content */}
        {project.id === '6' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Problem */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Challenge</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Simplifying Complex Travel Booking
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    Travel booking apps are notoriously complex: flights, hotels, car rentals, activities, payment methods, loyalty
                    programs, and insurance options create decision fatigue. Users abandon bookings when overwhelmed by choices or
                    unclear pricing.
                  </p>
                  <p>
                    The goal was to create a <strong className="text-[var(--accent)]">mobile-first experience</strong> that feels effortless,
                    using AI to surface personalized recommendations while keeping users in control of their journey.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)' }}>65%</div>
                      <p className="text-[var(--text-muted)] text-xs">Booking abandonment rate (industry avg)</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)' }}>12+</div>
                      <p className="text-[var(--text-muted)] text-xs">Steps to complete typical booking</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '1.8rem', fontFamily: 'var(--font-display)' }}>High</div>
                      <p className="text-[var(--text-muted)] text-xs">Decision fatigue from too many options</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  AI-Powered Personalization Meets Intuitive UX
                </h3>
                <div className="space-y-6">
                  <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                    I designed a <strong className="text-[var(--accent)]">conversational booking flow</strong> that feels more like
                    planning with a travel agent than filling out forms. AI analyzes user preferences, past bookings, budget, and
                    travel style to surface personalized recommendations — while keeping full manual control available.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🤖</span>
                        AI-Powered Recommendations
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Smart suggestions based on travel history, preferences, and real-time pricing. "We think you'll love this"
                        section with contextual explanations.
                      </p>
                      <span className="text-xs text-[var(--accent)]">↑ 85% recommendation acceptance</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>⚡</span>
                        Streamlined Booking Flow
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Reduced 12-step process to 4 core screens with smart defaults, inline validation, and clear progress
                        indicators.
                      </p>
                      <span className="text-xs text-[var(--accent)]">↓ 70% faster bookings</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>💳</span>
                        One-Tap Payment
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Integrated Apple Pay, Google Pay, and saved payment methods. Split payment options for group travel.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Seamless checkout</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>📱</span>
                        Mobile-First Design
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Thumb-friendly navigation, offline mode for itinerary access, and iOS/Android platform-specific patterns.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Native feel on both platforms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">✈️</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Multi-City Trip Builder
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Drag-and-drop itinerary planner for complex multi-city journeys. Visual timeline showing flights, hotels, and
                    activities in context.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🔔</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Price Drop Alerts
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Track saved trips and get instant notifications when prices drop. Smart recommendations on best time to book.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🌍</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Destination Discovery
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    "Where should I go?" feature with personalized destination suggestions based on budget, season, and interests.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">👥</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Group Travel Mode
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Share itineraries, split costs, coordinate bookings, and chat with travel companions all in-app.
                  </p>
                </div>
              </div>
            </div>

            {/* Impact & Results */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Impact</span>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-[var(--accent)] mb-3" style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>65%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Booking Completion Rate</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.6 }}>
                    Streamlined UX increased completion from industry average of 35% to 65%
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-[var(--accent)] mb-3" style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>3.2 min</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Average Booking Time</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.6 }}>
                    Reduced from 11 minutes to 3.2 minutes through AI assistance and simplified flows
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-[var(--accent)] mb-3" style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)' }}>4.8</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>App Store Rating</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.6 }}>
                    High user satisfaction reflected in iOS and Android store ratings
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* GoFursan-specific rich case study content */}
        {project.id === '7' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Challenge */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Challenge</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Designing for Arabic RTL and Cultural UX
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    GoFursan needed a modern airline booking experience for Arabic-speaking markets with full <strong className="text-[var(--accent)]">Right-to-Left (RTL) layout support</strong>. This wasn't just mirroring a left-to-right design — it required rethinking information hierarchy, navigation patterns, and visual flow for native RTL readers.
                  </p>
                  <p>
                    Beyond RTL, the design needed to respect <strong className="text-[var(--accent)]">cultural UX considerations</strong>: family travel patterns (larger groups, multi-generational), prayer times during flights, halal meal preferences, and payment methods popular in the Middle East region.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>RTL</div>
                      <p className="text-[var(--text-muted)] text-xs">Full Arabic language support</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Responsive</div>
                      <p className="text-[var(--text-muted)] text-xs">Desktop, tablet, mobile</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Cultural</div>
                      <p className="text-[var(--text-muted)] text-xs">Regional UX patterns</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Native RTL Design with Cultural Intelligence
                </h3>
                <div className="space-y-6">
                  <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                    I designed GoFursan's booking experience with <strong className="text-[var(--accent)]">RTL-first thinking</strong>, not as an afterthought. Every component, from navigation to form layouts to calendar widgets, was built specifically for Arabic reading patterns. The design also incorporated regional preferences like family seating selection and culturally relevant service options.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>📱</span>
                        True RTL Experience
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Not just mirrored — calendar widgets, date pickers, progress indicators, and navigation all designed natively for RTL flow.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Authentic Arabic UX</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>👨‍👩‍👧‍👦</span>
                        Family Travel Features
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Group seat selection tools, child meal preferences, multi-generational booking flows optimized for family travel patterns.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Cultural relevance</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🕌</span>
                        Regional Services
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Prayer time indicators, halal meal options, Qibla direction, and region-specific payment methods (SADAD, Mada).
                      </p>
                      <span className="text-xs text-[var(--accent)]">Thoughtful localization</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>💻</span>
                        Fully Responsive
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Seamless experience across desktop, tablet, and mobile with consistent RTL behavior and touch-optimized interactions.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Cross-platform excellence</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🔄</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Bidirectional Support
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Seamless language switching between Arabic (RTL) and English (LTR) with proper layout reflow and typography adjustments.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">✈️</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Smart Seat Selection
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Intelligent seat maps with family grouping suggestions, proximity alerts for separated travelers, and accessibility options.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">📅</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    RTL-Native Calendar
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Date picker designed from scratch for RTL, supporting both Gregorian and Hijri calendars with proper number formatting.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">💳</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Regional Payment Methods
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Integration with SADAD, Mada, and popular regional payment gateways alongside international options.
                  </p>
                </div>
              </div>
            </div>

            {/* Design Process */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Design Process</span>
              </div>
              <div className="grid sm:grid-cols-5 gap-4">
                {[
                  { phase: 'Research', icon: '🔍', desc: 'Cultural research, RTL UX analysis, regional competitor audit' },
                  { phase: 'Define', icon: '🎯', desc: 'User personas, journey maps, RTL design principles' },
                  { phase: 'Design', icon: '✏️', desc: 'RTL-first wireframes, visual design, responsive layouts' },
                  { phase: 'Prototype', icon: '🎨', desc: 'Interactive prototypes, usability testing with native speakers' },
                  { phase: 'Refine', icon: '✅', desc: 'Iteration based on feedback, final design system handoff' },
                ].map((p) => (
                  <div
                    key={p.phase}
                    className="p-6 rounded-2xl border text-center"
                    style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}
                  >
                    <span className="text-4xl mb-3 inline-block">{p.icon}</span>
                    <h4 className="text-[var(--accent)] mb-2 font-medium">{p.phase}</h4>
                    <p className="text-[var(--text-muted)] text-xs" style={{ lineHeight: 1.6 }}>
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Results & Impact</span>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>85%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>User Satisfaction</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Arabic-speaking users praised the authentic RTL experience and cultural attention to detail.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>40%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Faster Family Bookings</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Group seat selection and family-focused features reduced booking time significantly.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>100%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>RTL Consistency</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Every component and interaction pattern properly supports right-to-left layout.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Flight Booking with Loyalty Program-specific rich case study content */}
        {project.id === '8' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Challenge */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Challenge</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Integrating Loyalty Without Adding Complexity
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    Airline loyalty programs are powerful drivers of repeat bookings, but they often complicate the user experience. Users struggle to understand point values, redemption options, tier benefits, and how to maximize rewards — leading to low engagement and missed revenue opportunities.
                  </p>
                  <p>
                    The challenge was to <strong className="text-[var(--accent)]">seamlessly integrate loyalty rewards</strong> into the booking flow without overwhelming users with points calculations, complex rules, or decision paralysis. The design needed to surface value clearly while keeping the booking experience effortless.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Low</div>
                      <p className="text-[var(--text-muted)] text-xs">Loyalty program engagement</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Confusing</div>
                      <p className="text-[var(--text-muted)] text-xs">Point value understanding</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Hidden</div>
                      <p className="text-[var(--text-muted)] text-xs">Reward visibility in booking</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Gamified Loyalty with Transparent Value
                </h3>
                <div className="space-y-6">
                  <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                    I designed a <strong className="text-[var(--accent)]">gamified loyalty experience</strong> that surfaces rewards contextually throughout the booking journey. Users see exactly how many points they'll earn, what those points are worth in real money, and how close they are to their next reward tier — all without cluttering the interface.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🎮</span>
                        Progress Gamification
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Visual progress bars showing points earned, tier status, and next milestone. "3 more flights to Gold!" creates urgency and motivation.
                      </p>
                      <span className="text-xs text-[var(--accent)]">↑ 45% repeat bookings</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>💰</span>
                        Clear Value Translation
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Points displayed alongside dollar values: "8,500 pts ($127 value)". Users immediately understand what they're earning.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Transparent rewards</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🎯</span>
                        Smart Redemption
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        One-click option to pay with points, partial payment mixing points and cash, and "best value" redemption suggestions.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Effortless point usage</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🏆</span>
                        Tier Benefits Spotlight
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Contextual callouts showing tier-specific perks: "As Gold, you get priority boarding and free bags on this flight!"
                      </p>
                      <span className="text-xs text-[var(--accent)]">Perceived value boost</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">📊</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Loyalty Dashboard
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Personal rewards hub showing point balance, transaction history, tier progress, and personalized earning opportunities.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🎁</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Reward Recommendations
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    AI-powered suggestions: "Use 12,000 points for a free upgrade" or "Save points — cash is better value for this route."
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">✈️</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Seat Selection Integration
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Premium seats show point redemption options alongside cash prices. Elite members see their complimentary upgrades highlighted.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">📱</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Mobile-Optimized
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Responsive loyalty features work seamlessly on mobile, with easy point redemption and tier status visibility.
                  </p>
                </div>
              </div>
            </div>

            {/* Impact */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Results & Impact</span>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>45%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Increase in Repeat Bookings</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Gamification and clear reward visibility drove significant loyalty engagement and retention.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>3.2x</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Higher Point Redemption</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Transparent value translation and smart recommendations tripled point redemption rates.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>88%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Loyalty Satisfaction</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Users found the program easy to understand and felt rewarded for their loyalty.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Hotel Booking - Borderless Currency-specific rich case study content */}
        {project.id === '9' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Challenge */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Challenge</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Building Trust in Cryptocurrency Payments
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    International travelers face currency conversion fees, fluctuating exchange rates, and payment friction when booking hotels abroad. Cryptocurrency and borderless payment solutions promise to solve these problems, but <strong className="text-[var(--accent)]">trust and usability barriers</strong> prevent mainstream adoption.
                  </p>
                  <p>
                    The challenge was to design a hotel booking experience that makes cryptocurrency payment feel as safe and simple as using a credit card, while educating users about the benefits without overwhelming them with blockchain jargon.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Low</div>
                      <p className="text-[var(--text-muted)] text-xs">Trust in crypto payments</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>High</div>
                      <p className="text-[var(--text-muted)] text-xs">Currency conversion fees</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Complex</div>
                      <p className="text-[var(--text-muted)] text-xs">Multi-currency pricing</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Transparent Borderless Payments with Trust Signals
                </h3>
                <div className="space-y-6">
                  <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                    I designed a <strong className="text-[var(--accent)]">hybrid payment experience</strong> that treats cryptocurrency as just another payment option — no different from credit cards or PayPal. Clear explanations of benefits (no conversion fees, instant confirmation), real-time exchange rates, and strong security indicators build confidence throughout the booking journey.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>💰</span>
                        Multi-Currency Transparency
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Display prices in user's local currency, hotel's currency, and crypto equivalent side-by-side. Live exchange rates with zero hidden fees.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Full price clarity</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🔒</span>
                        Security & Trust UX
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Visual security indicators, blockchain confirmation status, escrow protection messaging, and clear refund policies.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Trust-building design</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>📚</span>
                        Educational Tooltips
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Contextual help explaining crypto benefits without jargon. "Why crypto?" section with clear cost savings examples.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Just-in-time education</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>⚡</span>
                        Seamless Checkout
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        One-click crypto payment with QR code or wallet integration. Fallback to traditional payment if user abandons.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Frictionless experience</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">💱</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Live Exchange Rates
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Real-time cryptocurrency conversion with locked-in rates during checkout. Comparison showing savings vs. credit card fees.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🔗</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Wallet Integration
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Direct integration with popular crypto wallets (MetaMask, Coinbase Wallet) for seamless payment without leaving the site.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">📊</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Payment History
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Transaction ledger showing all crypto payments with blockchain links, confirmation status, and refund tracking.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🛡️</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Escrow Protection
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Smart contract escrow ensures hotels receive payment only after booking confirmation, protecting both parties.
                  </p>
                </div>
              </div>
            </div>

            {/* Impact */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Results & Impact</span>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>28%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Crypto Payment Adoption</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Clear UX and trust signals drove 28% of international travelers to pay with cryptocurrency.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>$47</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Avg. Savings Per Booking</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Users saved an average of $47 per international hotel booking by avoiding conversion fees.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>4.5/5</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>User Confidence Score</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    High trust ratings for crypto payment security and transparency after booking completion.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Travel Agent-specific rich case study content */}
        {project.id === '10' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Challenge */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Challenge</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Empowering Travel Agents with Modern Tools
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    Travel agents juggle multiple booking systems, client communications, itinerary management, and commission tracking across fragmented tools. This <strong className="text-[var(--accent)]">operational complexity</strong> slows down bookings, creates errors, and prevents agents from scaling their business.
                  </p>
                  <p>
                    The challenge was to design a comprehensive <strong className="text-[var(--accent)]">B2B platform</strong> that consolidates all agent workflows into a single, efficient interface — enabling faster bookings, better client management, and increased profitability without overwhelming users with complexity.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>5-7</div>
                      <p className="text-[var(--text-muted)] text-xs">Systems agents switch between</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>40min</div>
                      <p className="text-[var(--text-muted)] text-xs">Average time per booking</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>High</div>
                      <p className="text-[var(--text-muted)] text-xs">Error rate from manual work</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Unified Agent Workspace with Smart Automation
                </h3>
                <div className="space-y-6">
                  <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                    I designed a <strong className="text-[var(--accent)]">unified dashboard</strong> consolidating search, booking, client management, communication, and reporting into one seamless workflow. Smart automation handles repetitive tasks (commission calculations, itinerary formatting, payment reminders) while agents focus on high-value client relationships.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🔍</span>
                        Multi-Source Search
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Single search interface querying flights, hotels, car rentals, and activities across multiple suppliers simultaneously. Compare rates in real-time.
                      </p>
                      <span className="text-xs text-[var(--accent)]">↓ 60% search time</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>👥</span>
                        Client Relationship Management
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Complete client profiles with booking history, preferences, communication logs, and automated follow-ups for birthdays and anniversaries.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Better client retention</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>📝</span>
                        Itinerary Builder
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Drag-and-drop itinerary creation with beautiful PDF generation, real-time pricing updates, and instant sharing with clients.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Professional presentation</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>💰</span>
                        Automated Commission Tracking
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Real-time commission calculations, earnings dashboard, and automated reconciliation with supplier payments.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Financial clarity</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🎫</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Instant Booking Confirmation
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Real-time booking with instant confirmation, automated voucher generation, and supplier communication management.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">💬</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Integrated Client Chat
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Built-in messaging with clients, file sharing, itinerary links, and automated notifications for booking changes.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">📊</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Business Analytics
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Revenue tracking, client acquisition metrics, booking trends, and performance dashboards to optimize agency operations.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🔄</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Modification Management
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Handle changes, cancellations, and refunds with clear fee breakdowns and automated supplier communication.
                  </p>
                </div>
              </div>
            </div>

            {/* Design Process */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Design Process</span>
              </div>
              <div className="grid sm:grid-cols-5 gap-4">
                {[
                  { phase: 'Discover', icon: '🔍', desc: 'Agent interviews, workflow shadowing, pain point analysis' },
                  { phase: 'Define', icon: '🎯', desc: 'Agent personas, process maps, feature prioritization' },
                  { phase: 'Ideate', icon: '💡', desc: 'Workflow optimization, IA design, automation opportunities' },
                  { phase: 'Design', icon: '✏️', desc: 'Dashboard wireframes, visual design, component library' },
                  { phase: 'Test', icon: '🧪', desc: 'Agent usability testing, iteration, training materials' },
                ].map((p) => (
                  <div
                    key={p.phase}
                    className="p-6 rounded-2xl border text-center"
                    style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}
                  >
                    <span className="text-4xl mb-3 inline-block">{p.icon}</span>
                    <h4 className="text-[var(--accent)] mb-2 font-medium">{p.phase}</h4>
                    <p className="text-[var(--text-muted)] text-xs" style={{ lineHeight: 1.6 }}>
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Results & Impact</span>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>40%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Reduced Booking Time</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Average booking time decreased from 40 minutes to 24 minutes through workflow consolidation.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>3.2x</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Higher Agent Productivity</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Agents handle 3.2x more bookings per day with the unified platform and automation features.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>92%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Agent Satisfaction</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Travel agents report significantly improved job satisfaction and work-life balance.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TI Travel App-specific rich case study content */}
        {project.id === '11' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="space-y-12 mb-12"
          >
            {/* The Challenge */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Challenge</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Designing for Diverse User Demographics
                </h3>
                <div className="space-y-4 text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                  <p>
                    TI Travel App needed to serve <strong className="text-[var(--accent)]">first-time app users and digital novices</strong> alongside tech-savvy travelers. This required designing intuitive navigation patterns that wouldn't overwhelm less experienced users while still providing power features for advanced travelers.
                  </p>
                  <p>
                    The app needed to support the <strong className="text-[var(--accent)]">full travel lifecycle</strong>: search, booking, itinerary management, offline access, real-time updates, and post-trip feedback — all within a cohesive mobile experience for iOS and Android.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-4 mt-6">
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Diverse</div>
                      <p className="text-[var(--text-muted)] text-xs">User skill levels to support</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Full</div>
                      <p className="text-[var(--text-muted)] text-xs">Travel lifecycle coverage</p>
                    </div>
                    <div className="p-4 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <div className="text-[var(--accent)] mb-2" style={{ fontSize: '2rem', fontFamily: 'var(--font-display)' }}>Dual</div>
                      <p className="text-[var(--text-muted)] text-xs">Platform (iOS + Android)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* The Solution */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Solution</span>
              </div>
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
                  Intuitive Navigation with Progressive Feature Discovery
                </h3>
                <div className="space-y-6">
                  <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
                    I designed TI Travel with <strong className="text-[var(--accent)]">familiar mobile patterns</strong> that feel native to both iOS and Android users. The core booking flow uses a simple tab-based structure anyone can understand, while advanced features (filters, multi-city trips, offline mode) are discoverable but not intrusive.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>📱</span>
                        Platform-Native Design
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Respects iOS and Android design guidelines while maintaining brand consistency. iOS users get bottom navigation, Android users get material design patterns.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Feels native everywhere</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🎯</span>
                        Simple by Default, Powerful by Choice
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Core booking flow has minimal steps with smart defaults. Advanced filters and options revealed through progressive disclosure.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Low floor, high ceiling</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>📂</span>
                        Itinerary Hub
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Central trip management with all bookings, confirmations, maps, and check-in details in one place. Offline access for travel without data.
                      </p>
                      <span className="text-xs text-[var(--accent)]">One source of truth</span>
                    </div>
                    <div className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
                      <h4 className="font-medium mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <span>🔔</span>
                        Smart Notifications
                      </h4>
                      <p className="text-[var(--text-muted)] text-sm mb-3" style={{ lineHeight: 1.7 }}>
                        Contextual alerts for flight delays, gate changes, check-in reminders, and price drops. Not spammy — only what users need, when they need it.
                      </p>
                      <span className="text-xs text-[var(--accent)]">Right time, right info</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Key Features</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">✈️</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Unified Search & Booking
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Search flights, hotels, car rentals, and activities in one app with a consistent booking experience and saved payment methods.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">📱</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Offline Itinerary Access
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Download trip details, boarding passes, hotel confirmations, and maps for offline access when traveling internationally.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">🗺️</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    Interactive Trip Timeline
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Visual timeline view showing flights, hotel check-ins, activities, and reservations in chronological order with maps.
                  </p>
                </div>
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="text-3xl mb-3">💬</div>
                  <h4 className="font-medium mb-2" style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                    24/7 Support Chat
                  </h4>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    In-app support with booking lookup, instant answers to common questions, and escalation to human agents when needed.
                  </p>
                </div>
              </div>
            </div>

            {/* Design Process */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Design Process</span>
              </div>
              <div className="grid sm:grid-cols-5 gap-4">
                {[
                  { phase: 'Research', icon: '🔍', desc: 'User demographics study, competitor analysis, usability benchmarks' },
                  { phase: 'Define', icon: '🎯', desc: 'Personas spanning skill levels, journey mapping, accessibility needs' },
                  { phase: 'Prototype', icon: '✏️', desc: 'iOS & Android wireframes, navigation testing, interactive prototypes' },
                  { phase: 'Design', icon: '🎨', desc: 'Platform-specific visual design, component library, motion design' },
                  { phase: 'Test', icon: '🧪', desc: 'Usability testing across demographics, iteration, beta launch' },
                ].map((p) => (
                  <div
                    key={p.phase}
                    className="p-6 rounded-2xl border text-center"
                    style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}
                  >
                    <span className="text-4xl mb-3 inline-block">{p.icon}</span>
                    <h4 className="text-[var(--accent)] mb-2 font-medium">{p.phase}</h4>
                    <p className="text-[var(--text-muted)] text-xs" style={{ lineHeight: 1.6 }}>
                      {p.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact */}
            <div>
              <div
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
                style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Results & Impact</span>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>4.7/5</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>App Store Rating</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    High satisfaction scores on both iOS App Store and Google Play reflecting intuitive UX design.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>78%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>First-Time User Success</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    First-time app users successfully complete bookings without assistance, validating intuitive navigation.
                  </p>
                </div>
                <div className="p-8 rounded-2xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                  <div className="text-[var(--accent)] mb-2" style={{ fontSize: '3rem', fontFamily: 'var(--font-display)' }}>92%</div>
                  <p className="font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Offline Feature Usage</p>
                  <p className="text-[var(--text-muted)] text-sm" style={{ lineHeight: 1.7 }}>
                    Travelers actively use offline itinerary access, especially for international trips.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── AICoE project case study (data-driven, covers IDs 14–25) ── */}
        {aicoeData[project.id] && (() => {
          const d = aicoeData[project.id];
          const steps = d.designProcess.split('→').map(s => s.trim());
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="space-y-10 mb-14"
            >
              {/* Challenge */}
              <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border mb-4"
                  style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                  <span className="text-xs text-[var(--accent)] tracking-wider uppercase">The Challenge</span>
                </div>
                <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.9 }}>{d.challenge}</p>
              </div>

              {/* Design Process */}
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border mb-5"
                  style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                  <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Design Process</span>
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  {steps.map((step, si) => (
                    <div key={si} className="flex items-center gap-2">
                      <span className="px-3 py-1.5 rounded-lg text-sm font-medium text-[var(--text-secondary)] border"
                        style={{ background: 'rgba(99,102,241,0.06)', borderColor: 'rgba(99,102,241,0.2)' }}>
                        {step}
                      </span>
                      {si < steps.length - 1 && (
                        <span className="text-[var(--accent)] text-xs font-bold">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Users + Outcomes side by side */}
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border mb-4"
                    style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                    <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Target Users</span>
                  </div>
                  <div className="space-y-2">
                    {d.users.map((u) => (
                      <div key={u} className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs text-[#0A0A0A] font-bold flex-shrink-0"
                          style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))' }}>
                          {u[0]}
                        </div>
                        <span className="text-[var(--text-secondary)] text-sm">{u}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl border"
                  style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.07), rgba(129,140,248,0.03))', borderColor: 'rgba(99,102,241,0.25)' }}>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border mb-4"
                    style={{ background: 'rgba(99,102,241,0.1)', borderColor: 'rgba(99,102,241,0.3)' }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                    <span className="text-xs text-[var(--accent)] tracking-wider uppercase">Outcomes & Impact</span>
                  </div>
                  <div className="space-y-2.5">
                    {d.outcomes.map((o) => (
                      <div key={o} className="flex items-start gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0" />
                        <span className="text-[var(--text-secondary)] text-sm" style={{ lineHeight: 1.7 }}>{o}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })()}

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center gap-4 pt-2"
        >
          {project.behanceUrl && (
            <a
              href={project.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all"
              style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
            >
              <span>View on Behance</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl border font-medium text-[var(--accent)] transition-all hover:bg-[var(--accent)]/5"
            style={{ borderColor: 'rgba(99,102,241,0.35)' }}
          >
            <Mail className="w-4 h-4" />
            <span>Discuss this Project</span>
          </Link>
          <Link
            to="/work"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl border font-medium text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
            style={{ borderColor: 'var(--border-dark)' }}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Projects</span>
          </Link>
          {nextProject && nextProject.id !== project.id && (
            <Link
              to={`/work/${getProjectSlug(nextProject)}`}
              className="ml-auto inline-flex items-center space-x-2 px-6 py-3 rounded-xl border font-medium text-[var(--accent)] transition-all hover:bg-[var(--accent)]/5"
              style={{ borderColor: 'rgba(99,102,241,0.35)' }}
            >
              <span>Next: {nextProject.title}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </motion.div>
      </div>
    </div>
  );
}
