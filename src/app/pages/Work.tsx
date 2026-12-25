import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Lock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { LaptopMockup } from '../components/LaptopMockup';
import { PhoneMockup } from '../components/PhoneMockup';
import { projects, getProjectSlug } from '../data/projects';
import { projectLocalAssets } from '../data/projectAssets';

const filterCategories = ['All', 'Web', 'Mobile', 'AI', 'Fintech', 'Enterprise', 'Travel'];

const previewThemes: Record<string, { gradient: string; accent: string; device: 'desktop' | 'tablet' | 'mobile'; cards: [string, string] }> = {
  '13': { gradient: 'linear-gradient(135deg, #eef2ff 0%, #ddd6fe 45%, #f5f3ff 100%)', accent: '#6366f1', device: 'desktop', cards: ['Trust score', 'Guardrails active'] },
  '5': { gradient: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 45%, #f0fdfa 100%)', accent: '#0891b2', device: 'tablet', cards: ['Portfolio telemetry', 'Audit trail'] },
  '4': { gradient: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 45%, #fffbeb 100%)', accent: '#ea580c', device: 'desktop', cards: ['Branch overview', 'Cash drawer'] },
  '12': { gradient: 'linear-gradient(135deg, #fdf2f8 0%, #fbcfe8 45%, #faf5ff 100%)', accent: '#db2777', device: 'mobile', cards: ['Nearby events', 'Scan to explore'] },
  '26': { gradient: 'linear-gradient(135deg, #eff6ff 0%, #bfdbfe 45%, #f0f9ff 100%)', accent: '#2563eb', device: 'mobile', cards: ['Fare comparison', 'Biometric sign-in'] },
  '27': { gradient: 'linear-gradient(135deg, #f0fdf4 0%, #bbf7d0 45%, #f7fee7 100%)', accent: '#16a34a', device: 'desktop', cards: ['Store finder', 'Local offers'] },
  '28': { gradient: 'linear-gradient(135deg, #fefce8 0%, #fef08a 45%, #fff7ed 100%)', accent: '#ca8a04', device: 'tablet', cards: ['Case intake', 'Decision path'] },
};

function getPreviewTheme(project: (typeof projects)[number]) {
  return previewThemes[project.id] ?? {
    gradient: 'linear-gradient(135deg, #f8fafc 0%, #cbd5e1 45%, #f1f5f9 100%)',
    accent: '#64748b',
    device: project.categories.includes('Mobile') ? 'mobile' : 'desktop',
    cards: ['Design system', 'User flow'],
  } as const;
}

const PROJECT_DATE_ORDER = [
  '13', // Coforge Trust AI
  '5',  // APEX FAC UK
  '4',  // Post Office UK
  '12', // Together
  '26', // British Airways
  '27', // Lidl & Kaufland
  '28', // ADAZ
  '14', // Quasar Marketplace
  '22', // Coforge AI Studio
  '15', // GenAI Central
  '18', // AgentSphere
  '24', // RAG as a Service
  '1',  // NEAR Wallet
  '6',  // Travel Booking Mobile App
  '9',  // Hotel Booking — Borderless Currency
];

const sortedProjects = [...projects].sort((a, b) => {
  const ai = PROJECT_DATE_ORDER.indexOf(a.id);
  const bi = PROJECT_DATE_ORDER.indexOf(b.id);
  return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
});

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
      style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}>
      <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
      <span className="text-xs text-[var(--accent)] tracking-wider uppercase">{children}</span>
    </div>
  );
}

export function Work() {
  const [activeFilter, setActiveFilter] = useState('All');
  const navigate = useNavigate();

  const filteredProjects = activeFilter === 'All'
    ? sortedProjects
    : sortedProjects.filter((p) => p.categories.includes(activeFilter));

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="text-center mb-14"
        >
          <SectionBadge>Portfolio</SectionBadge>
          <h1
            className="mb-4"
            style={{
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.03em',
              fontSize: 'clamp(2.4rem, 4.8vw, 3.8rem)',
              lineHeight: 1.1,
            }}
          >
            Selected Work{' '}
            <span style={{ color: 'var(--accent)' }}>
              Showcase
            </span>
          </h1>
          <p className="max-w-xl mx-auto text-base" style={{ lineHeight: 1.65, color: 'var(--text-muted)' }}>
            Enterprise AI platforms, conversational interfaces, institutional fintech, design systems, and large-scale consumer products.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className="px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer"
              style={{
                fontFamily: 'var(--font-mono)',
                background: activeFilter === cat ? 'var(--cta-bg)' : 'var(--bg-secondary)',
                color: activeFilter === cat ? 'var(--cta-text)' : 'var(--text-muted)',
                border: `1px solid ${activeFilter === cat ? 'var(--cta-bg)' : 'var(--border-dark)'}`,
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                className="h-full"
              >
                <button
                  className="group relative rounded-2xl overflow-hidden border flex flex-col transition-all duration-300 cursor-pointer w-full text-left h-full hover:-translate-y-1 hover:border-[var(--accent)]"
                  style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                  onClick={() => navigate(`/work/${getProjectSlug(project)}`)}
                  aria-label={`View ${project.title} project details`}
                >
                  {/* Ambient branded project preview */}
                  {(() => {
                    const preview = getPreviewTheme(project);
                    const frameClass = preview.device === 'mobile'
                      ? 'w-[31%] max-w-[150px] aspect-[9/18.5] rounded-[1.35rem] border-[5px]'
                      : preview.device === 'tablet'
                        ? 'w-[72%] aspect-[4/3] rounded-xl border-[5px]'
                        : 'w-[78%] aspect-[16/10] rounded-lg border-[5px]';

                    return (
                      <div className="relative aspect-[4/3] overflow-hidden flex items-center justify-center isolate" style={{ background: preview.gradient }}>
                        <div className="absolute -top-16 -right-12 w-56 h-56 rounded-full opacity-50 blur-3xl" style={{ background: preview.accent }} />
                        <div className="absolute -bottom-20 -left-12 w-64 h-64 rounded-full opacity-30 blur-3xl" style={{ background: '#ffffff' }} />

                        <div className="relative z-10 flex w-full flex-col items-center transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[0.5deg]">
                          {preview.device === 'desktop' ? (
                            <LaptopMockup
                              src={projectLocalAssets[project.id] ?? project.image}
                              alt={`${project.title} interface preview`}
                              screenClassName={project.id === '13' ? 'object-top' : ''}
                              className="w-[94%]"
                            />
                          ) : preview.device === 'mobile' ? (
                            <PhoneMockup
                              src={projectLocalAssets[project.id] ?? project.image}
                              alt={`${project.title} interface preview`}
                              className="w-[31%] max-w-[150px]"
                            />
                          ) : (
                          <div className={`relative overflow-hidden shadow-2xl ${frameClass}`} style={{ borderColor: 'rgba(30,41,59,.72)', background: '#1e293b', boxShadow: `0 24px 45px ${preview.accent}40` }}>
                          {preview.device !== 'mobile' && (
                            <div className="flex items-center gap-1.5 px-2 py-1.5" style={{ background: '#1e293b' }}>
                              <span className="w-1.5 h-1.5 rounded-full bg-[#fb7185]" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#facc15]" />
                              <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                              {preview.device === 'desktop' && <span className="ml-2 h-1.5 flex-1 rounded-full" style={{ background: 'rgba(255,255,255,.2)' }} />}
                            </div>
                          )}
                          <div className="w-full h-full overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
                            <ImageWithFallback
                              src={projectLocalAssets[project.id] ?? project.image}
                              alt={`${project.title} interface preview`}
                              className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${project.id === '13' ? 'object-top' : ''}`}
                            />
                          </div>
                          </div>
                          )}
                        </div>

                        <div className="absolute inset-0 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background: 'rgba(99,102,241,0.08)' }} />

                        {project.isNDA && (
                          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center" style={{ background: 'rgba(10,10,10,0.75)', backdropFilter: 'blur(2px)' }}>
                            <Lock className="w-6 h-6 text-[var(--accent)] mb-2" />
                            <span className="text-[var(--accent)] text-xs font-medium tracking-wider uppercase">NDA Protected</span>
                            <span className="text-[#888888] text-xs mt-1">Details available on request</span>
                          </div>
                        )}

                        {!project.isNDA && (
                          <div className="absolute inset-0 z-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium pointer-events-none shadow-lg" style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}>
                              <span>View Case Study</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Card content */}
                  <div className="p-5 space-y-3 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="group-hover:text-[var(--accent)] transition-colors font-semibold" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em', fontSize: '1.1rem' }}>
                        {project.title}
                      </h3>
                      <span className="text-[11px] shrink-0" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                        {project.categories[0]}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed line-clamp-2" style={{ color: 'var(--text-muted)' }}>{project.description}</p>
                    <div className="flex flex-wrap gap-1.5 pt-1 items-center justify-between mt-auto">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="px-2 py-0.5 text-[11px] rounded border"
                            style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      {/* Behance link on card for non-NDA */}
                      {!project.isNDA && project.behanceUrl && (
                        <a
                          href={project.behanceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center space-x-1 text-[#888888] hover:text-[var(--accent)] transition-colors shrink-0"
                          title="View on Behance"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.254-1.91.254H0V4.51h6.938v-.007zM3.495 7.08v2.93h2.915c.47 0 .875-.114 1.205-.345.33-.23.49-.625.49-1.18 0-.58-.18-.99-.538-1.24-.357-.245-.864-.36-1.517-.36H3.495v.19zm0 5.17v3.34h3.08c.24 0 .478-.03.715-.076.24-.05.45-.13.64-.26.19-.13.34-.308.44-.535.10-.23.16-.52.16-.885 0-.708-.23-1.21-.69-1.508-.46-.3-1.054-.45-1.782-.45H3.496l-.001-.026zm13.31-1.78c.4.448.6 1.12.6 2.01 0 .08-.01.19-.02.35-.01.16-.02.295-.03.42h-5.44c.05.88.33 1.48.81 1.81.48.33 1.04.49 1.67.49.65 0 1.14-.13 1.58-.39.44-.26.75-.5.93-.74h2.05c-.35.97-.91 1.71-1.69 2.23-.78.52-1.73.78-2.85.78-.78 0-1.47-.12-2.07-.36-.6-.24-1.1-.58-1.5-1-.4-.43-.7-.94-.92-1.54-.22-.6-.33-1.26-.33-1.98 0-.7.11-1.35.32-1.96.21-.61.52-1.13.94-1.57.4-.44.9-.79 1.48-1.03.58-.24 1.24-.36 1.98-.36.85 0 1.54.16 2.09.46.54.3.98.69 1.31 1.17l.01.02zm-3.84.72c-.36.33-.58.82-.66 1.47h3.45c-.08-.65-.3-1.14-.66-1.47-.36-.33-.82-.5-1.38-.5-.56 0-1.02.17-1.38.5h.03zM13.4 2.5h5.9v1.6h-5.9V2.5z"/>
                          </svg>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
}
