import { motion, useInView, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import { Award, BookOpen, Cpu, X, ExternalLink, FileText, ChevronDown } from 'lucide-react';
import cuaCertPdf from '../../imports/CUA-certificate.pdf?url';
import ideoPdf from '../../imports/Bimlendu_Shekhar_Bajpayee_Design_Kit-_The_Course_for_Human-Centered_Design.pdf?url';
import hfiBadgeImg from '../../../assets/28d5f8ce06d925dff820f4882974876b5c995832.png';

/* ── Certificate Modal ── */
interface CertInfo {
  title: string;
  issuer: string;
  year: string;
  pdfUrl?: string;
  externalUrl?: string;
  hfiVerifyUrl?: string;
  description: string;
}

function CertificateModal({ cert, onClose }: { cert: CertInfo; onClose: () => void }) {
  const [pdfError, setPdfError] = useState(false);

  return (
    <AnimatePresence>
      <motion.div
        key="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
        onClick={onClose}
      >
        <motion.div
          key="modal-box"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border overflow-hidden"
          style={{ background: 'var(--bg-primary)', borderColor: 'rgba(99,102,241,0.35)' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal header */}
          <div className="flex items-start justify-between p-5 border-b flex-shrink-0" style={{ borderColor: 'var(--border-dark)' }}>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-xs text-[var(--accent)] border"
                  style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}>
                  {cert.year}
                </span>
              </div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', lineHeight: 1.3, color: 'var(--text-primary)' }}>
                {cert.title}
              </h3>
              <p className="text-[var(--accent)] text-sm mt-0.5">{cert.issuer}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg transition-all flex-shrink-0"
              style={{ color: 'var(--text-muted)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text-primary)';
                e.currentTarget.style.background = 'rgba(99,102,241,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-muted)';
                e.currentTarget.style.background = 'transparent';
              }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* PDF Viewer or Link */}
          <div className="flex-1 overflow-hidden min-h-0">
            {cert.pdfUrl && !pdfError ? (
              <iframe
                src={cert.pdfUrl}
                className="w-full h-full min-h-[500px]"
                title={cert.title}
                style={{ border: 'none', background: '#fff' }}
                onError={() => setPdfError(true)}
              />
            ) : cert.externalUrl && !cert.pdfUrl ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] p-10 text-center">
                <FileText className="w-16 h-16 text-[var(--accent)] mb-6 opacity-60" />
                <p className="mb-2" style={{ lineHeight: 1.8, color: 'var(--text-secondary)' }}>{cert.description}</p>
                <p className="text-sm mb-8" style={{ color: 'var(--text-muted)' }}>This certificate is hosted on an external platform.</p>
                <a
                  href={cert.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-[#0A0A0A] transition-all hover:shadow-lg"
                  style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))' }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Certificate
                </a>
              </div>
            ) : cert.pdfUrl && pdfError ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] p-10 text-center">
                <p className="mb-4" style={{ color: 'var(--text-muted)' }}>PDF viewer unavailable in this context.</p>
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-[#0A0A0A]"
                  style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))' }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Open PDF
                </a>
              </div>
            ) : null}
          </div>

          {/* Footer actions */}
          <div className="flex flex-wrap items-center gap-3 p-4 border-t flex-shrink-0" style={{ borderColor: 'var(--border-dark)' }}>
            {cert.pdfUrl && (
              <a
                href={cert.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[var(--accent)] border transition-all hover:bg-[var(--accent)]/5"
                style={{ borderColor: 'rgba(99,102,241,0.35)' }}
              >
                <FileText className="w-4 h-4" />
                Open in New Tab
              </a>
            )}
            {cert.hfiVerifyUrl && (
              <a
                href={cert.hfiVerifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#0A0A0A] transition-all hover:shadow-lg"
                style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))' }}
              >
                <ExternalLink className="w-4 h-4" />
                Verify in HFI Directory
              </a>
            )}
            {cert.externalUrl && cert.pdfUrl == null && (
              <a
                href={cert.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[var(--accent)] border transition-all hover:bg-[var(--accent)]/5"
                style={{ borderColor: 'rgba(99,102,241,0.35)' }}
              >
                <ExternalLink className="w-4 h-4" />
                View Certificate
              </a>
            )}
            <button
              onClick={onClose}
              className="ml-auto px-4 py-2 rounded-lg text-sm border transition-colors"
              style={{ borderColor: 'var(--border-dark)', color: 'var(--text-muted)' }}
              onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ── helpers ── */
function GoldDivider() {
  return <div className="h-px my-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)' }} />;
}

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
      style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}>
      <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
      <span className="text-xs text-[var(--accent)] tracking-wider uppercase">{children}</span>
    </div>
  );
}

/* ── duration helper ── */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function parseDuration(period: string): string {
  // "Mon YYYY – Mon YYYY" or "Mon YYYY – Present"
  const full = period.match(/^(\w{3})\s+(\d{4})\s*[–-]\s*(\w{3})\s+(\d{4})$/);
  if (full) {
    const months = (parseInt(full[4]) - parseInt(full[2])) * 12 + (MONTHS.indexOf(full[3]) - MONTHS.indexOf(full[1]));
    if (months < 12) return `${months} month${months !== 1 ? 's' : ''}`;
    const y = Math.floor(months / 12), m = months % 12;
    return m === 0 ? `${y} yr${y !== 1 ? 's' : ''}` : `${y} yr${y !== 1 ? 's' : ''} ${m} mo`;
  }
  // "Mon YYYY – Present"
  const present = period.match(/^(\w{3})\s+(\d{4})\s*[–-]\s*Present$/i);
  if (present) {
    const now = new Date();
    const months = (now.getFullYear() - parseInt(present[2])) * 12 + (now.getMonth() - MONTHS.indexOf(present[1]));
    if (months < 12) return `${months} month${months !== 1 ? 's' : ''}`;
    const y = Math.floor(months / 12), m = months % 12;
    return m === 0 ? `${y} yr${y !== 1 ? 's' : ''}` : `${y} yr${y !== 1 ? 's' : ''} ${m} mo`;
  }
  // "Mon YYYY" single month
  const single = period.match(/^(\w{3})\s+(\d{4})$/);
  if (single) return '1 month';
  // "YYYY–YYYY" year range
  const yearRange = period.match(/^(\d{4})[–-](\d{4})$/);
  if (yearRange) {
    const y = parseInt(yearRange[2]) - parseInt(yearRange[1]);
    return `${y} yr${y !== 1 ? 's' : ''}`;
  }
  return '';
}

/* ── data ── */
const skillGroups = [
  {
    title: 'Core UX Skills', icon: <BookOpen className="w-4 h-4" />, skills: [
      'Accessibility (WCAG)',
      'Accessibility audits',
      'Auto-layout',
      'Component libraries',
      'Design governance',
      'Design Systems',
      'Design Thinking',
      'Design tokens',
      'Heuristic evaluation',
      'Inclusive design',
      'Information architecture',
      'Interaction design',
      'Pattern libraries',
      'Prototyping',
      'Responsive design',
      'Responsive Web Design',
      'Storytelling',
      'Usability testing',
      'User journeys',
      'User Research',
      'WCAG 2.1 AA/AAA',
      'Wireframing',
    ],
  }, {
    title: 'Design Tools', icon: <Cpu className="w-4 h-4" />, skills: ['Adobe XD', 'Azure DevOps', 'Balsamiq', 'Confluence', 'Figma', 'Illustrator', 'Jira', 'Miro', 'Photoshop'],
  }, {
    title: 'Development', icon: <Cpu className="w-4 h-4" />, skills: ['CSS / SASS', 'HTML', 'JavaScript'],
  }, {
    title: 'Other', icon: <Award className="w-4 h-4" />, skills: ['Agile/Scrum', 'Design leadership', 'Design reviews', 'Google Analytics', 'Mentoring', 'Stakeholder communication', 'Workshop facilitation'],
  },
];

interface ProjectEntry {
  name: string;
  period: string;
  details: {
    role: string;
    overview: string;
    deliverables: string[];
    impact: string;
    subProjects?: string[];
  };
}

const mainExperience = [
  {
    company: 'Coforge Ltd',
    role: 'UX Designer / Senior UX & Product Designer',
    period: 'Dec 2021 – Present',
    isCurrent: true,
    description: 'Leading end-to-end UX design for major UK clients. Specializing in AI-driven UX, accessibility, design systems, and enterprise UX architecture.',
    projects: [
      {
        name: 'AICoE (AI Centre of Excellence)',
        period: 'Jan 2025 – Apr 2026',
        details: {
          role: 'Lead UX Designer — AI Products',
          overview: 'Embedded within Coforge\'s internal AI Centre of Excellence, leading UX across 13 AI products spanning compliance intelligence, LLM tooling, agent frameworks, and developer-facing AI platforms for global enterprise clients.',
          deliverables: ['End-to-end UX design for Trust AI compliance platform', 'Conversational AI interface design and prompt UX patterns', 'AI feature UX guidelines and design system extensions', 'User research and persona development for compliance officer workflows', 'Prototype testing with institutional banking stakeholders'],
          impact: 'Established the foundational UX patterns adopted across Coforge\'s AI product portfolio. Trust AI achieved 60% reduction in compliance task time and 3× faster user onboarding.',
          subProjects: [
            'Coforge QuasarMarket',
            'Coforge Trust AI',
            'Gen AI Central',
            'AI Studio — LLM Router',
            'AI Studio — Model Garden',
            'AgentSphere',
            'Submission\'s Centre',
            'Finetuning as a Service',
            'Prompt Gallery',
            'Coforge AI Studio',
            'Agentic Memory as a Service (AMaaS)',
            'Coforge RAG as a Service',
            'GenAI App Builder',
          ],
        },
      },
      {
        name: 'APEX FAC, UK',
        period: 'Mar 2023 – Jan 2024',
        details: {
          role: 'Senior UX & Product Designer',
          overview: 'Designed the UX for APEX FAC\'s institutional financial asset management platform serving UK-based fund managers and compliance teams. Transformed complex regulatory data into actionable, real-time dashboards.',
          deliverables: ['Information architecture for multi-module financial platform', 'Real-time data visualization dashboards for asset managers', 'Design system of 60+ components in Figma', 'Configurable alert and audit trail interfaces', 'Usability testing sessions with institutional fund managers'],
          impact: '50% improvement in task completion time. 40% reduction in support escalations. Received direct praise from the CTO for elevating product quality.',
        },
      },
      {
        name: 'Post Office, UK',
        period: 'Dec 2021 – Feb 2023',
        details: {
          role: 'Senior UX & Product Designer',
          overview: 'Led UX architecture for Post Office UK\'s large-scale digital transformation programme covering both front-office citizen-facing services and back-office branch operations across 11,500+ UK locations.',
          deliverables: ['WCAG 2.1 AA compliant interface designs for web and mobile', 'Reusable component library ensuring consistency across touchpoints', 'User journey mapping and service blueprinting for branch workflows', 'Accessibility audits and remediation across legacy interfaces', 'Stakeholder workshops and design critiques with cross-functional teams'],
          impact: 'Serving millions of UK citizens daily. Designs adopted across all digital Post Office touchpoints with full WCAG AA compliance.',
        },
      },
    ] as ProjectEntry[],
  },
  {
    company: 'Job World India Pvt. Ltd',
    role: 'UX Designer',
    period: 'Dec 2021 – Dec 2021',
    isCurrent: false,
    description: 'Delivered UX design for enterprise and AdTech clients including Machine19 and OpenX, focusing on complex data-heavy platform design and information architecture.',
    projects: [
      {
        name: 'Machine19',
        period: 'Dec 2021',
        details: {
          role: 'UX Designer',
          overview: 'Designed a comprehensive enterprise UX system for Machine19 — a complex data operations platform. Conducted user research and A/B testing to identify workflow bottlenecks and optimise task flows for power users managing large-scale data pipelines.',
          deliverables: ['User research and stakeholder interviews', 'Information architecture and task flow redesign', 'High-fidelity dashboard and workflow UI in Figma', 'Interactive prototype for usability testing', 'Design system components for the enterprise platform'],
          impact: '40% increase in task completion rate. Significant reduction in time-on-task for core data operations. Published on Behance.',
        },
      },
      {
        name: 'OpenX',
        period: 'Dec 2021',
        details: {
          role: 'UX Designer',
          overview: 'Redesigned the complex advertising operations platform for OpenX — a leading AdTech company. The challenge was simplifying workflows for publishers and advertisers who needed to manage campaigns, inventory, and reporting in a single interface.',
          deliverables: ['UX audit of the existing AdTech platform', 'Progressive disclosure strategy to reduce cognitive load', 'Responsive design for desktop and tablet workflows', 'Simplified navigation and information architecture', 'High-fidelity screens and Figma prototype'],
          impact: '60% reduction in learning curve for new users. Clearer information hierarchy reduced errors in campaign setup. Published on Behance.',
        },
      },
    ] as ProjectEntry[],
  },
  {
    company: 'Freelance UX Designer',
    role: 'Independent Consultant',
    period: 'Mar 2020 – Apr 2021',
    isCurrent: false,
    description: 'Delivered NEAR Protocol wallet redesign and multiple blockchain, fintech, and travel UX projects for international clients.',
    projects: [
      {
        name: 'NEAR Wallet + multiple projects',
        period: '2020–2021',
        details: {
          role: 'Lead UX Designer (Freelance)',
          overview: 'Worked independently with international clients across blockchain, fintech, and travel verticals. Flagship project was the NEAR Protocol wallet redesign, alongside several other published Behance case studies.',
          deliverables: ['NEAR Protocol wallet UX redesign — full onboarding and transaction flows', 'Web3 security UX patterns and trust-building frameworks', 'Blockchain onboarding research and usability testing', 'Hotel Booking with Borderless Currency — fintech-travel hybrid', 'Flight Booking with Loyalty Program UX'],
          impact: '35% reduction in NEAR wallet support tickets post-launch. Multiple projects published on Behance attracting 40,000+ combined views.',
        },
      },
    ] as ProjectEntry[],
  },
  {
    company: 'TI Infotech Pvt. Ltd',
    role: 'Design Manager',
    period: 'Mar 2011 – Feb 2020',
    isCurrent: false,
    description: 'Led design team delivering travel and enterprise software products. Oversaw GoFursan, Travel Booking App, Flight Loyalty Program, Hotel Booking, and the Travel Cloud Suite.',
    projects: [
      {
        name: 'Travel Cloud Suite',
        period: '2011–2020',
        details: {
          role: 'Design Manager → Head of UX',
          overview: 'Led the UX design function at TI Infotech for 9 years, building and mentoring a design team while delivering the Travel Cloud Suite — an end-to-end B2B and B2C travel technology platform used by airlines, agents, and travellers globally.',
          deliverables: ['GoFursan airline booking with Arabic RTL support', 'Travel Booking mobile app for iOS and Android', 'Flight Booking with Loyalty/Rewards programme', 'Hotel Booking with multi-currency and crypto support', 'Travel Agent B2B platform for agents and itinerary management', 'TI Travel mobile app with offline capabilities'],
          impact: 'Built the design practice from the ground up. Platform served hundreds of thousands of travellers. GoFursan and Travel Agent app published on Behance with 66,000+ combined views.',
        },
      },
    ] as ProjectEntry[],
  },
];

const earlierCareer = [
  { company: 'Brain Technosys', role: 'Lead Web Designer', period: 'Jul 2007 – Mar 2011', location: 'Noida' },
  { company: 'Aditya Technologies', role: 'Senior Web Designer', period: 'Sep 2005 – Jul 2007', location: 'New Delhi' },
  { company: 'Activa Softech', role: 'Web Designer', period: 'Jan 2003 – Aug 2005', location: 'Noida' },
];

const certifications: CertInfo[] = [
  {
    title: 'Certified Usability Analyst (CUA™)',
    issuer: 'Human Factors International',
    year: 'Dec 2025',
    pdfUrl: 'https://drive.google.com/file/d/1eHRzcAuWi729lO6KgHJlSLcFo1z9h21G/preview',
    hfiVerifyUrl: 'https://humanfactors.com/hfi-training/certification/cua_directorylist_byname.asp?listview=lastname&alphabet=B',
    description: 'The gold standard certification in usability and user experience, demonstrating mastery of human-centered design principles and usability testing methodologies.',
  },
  {
    title: 'How to Design for Accessibility',
    issuer: 'Udemy',
    year: 'Jan 2025',
    pdfUrl: 'https://drive.google.com/file/d/1aeGqOlRiHTFRPndpQvCw4SRzmGfDsvGK/preview',
    description: 'Comprehensive course covering inclusive design principles, WCAG guidelines, accessible colour contrast, screen reader UX, and practical accessibility testing techniques.',
  },
  {
    title: "MIT's Approach to Design Thinking",
    issuer: 'Massachusetts Institute of Technology',
    year: '2017',
    externalUrl: 'https://www.smartcertificate.com/SmartDiploma/?WzAm%2f3vj7LHjjf5nCMlpgV3CfI4AAG6%2byyukiUgFm%2fVmcaFt96Yyo43YPvc0th06#/',
    description: 'Advanced design thinking methodology from MIT, covering innovation frameworks, problem reframing, and user-centric ideation processes.',
  },
  {
    title: 'Human-Centered Design',
    issuer: 'IDEO + Acumen',
    year: '2017',
    pdfUrl: ideoPdf,
    description: 'Certification in human-centered design methodology with focus on designing for social impact and underserved communities.',
  },
];

/* icons for cert cards */
const certMeta: Record<string, { icon: string }> = {
  'Certified Usability Analyst (CUA™)': { icon: '🏅' },
  "MIT's Approach to Design Thinking": { icon: '🎓' },
  'Human-Centered Design': { icon: '🌍' },
  'How to Design for Accessibility': { icon: '♿' },
};

export function About() {
  const bioRef = useRef(null);
  const bioInView = useInView(bioRef, { once: true, margin: '-80px' });
  const [openCert, setOpenCert] = useState<CertInfo | null>(null);
  const [openProject, setOpenProject] = useState<string | null>(null);

  const toggleProject = (key: string) => setOpenProject(prev => prev === key ? null : key);

  return (
    <div className="pt-24 pb-20">
      {/* Certificate Modal */}
      {openCert && (
        <CertificateModal cert={openCert} onClose={() => setOpenCert(null)} />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── PAGE HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <SectionBadge>About</SectionBadge>
          <h1 className="mb-4" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15, color: 'var(--text-primary)' }}>
            The Designer Behind{' '}
            <span className="italic" style={{ color: 'var(--accent-gold)' }}>
              the Work
            </span>
          </h1>
          <p className="max-w-xl mx-auto" style={{ lineHeight: 1.8, color: 'var(--text-muted)' }}>
            Skills · Experience · Certifications — all in one place
          </p>
        </motion.div>

        {/* ── BIO ── */}
        <section ref={bioRef} id="bio">
          <div className="grid lg:grid-cols-[1fr_320px] gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={bioInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <SectionBadge>Bio</SectionBadge>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: 'var(--text-primary)' }}>
                Bimlendu Shekhar Bajpayee
              </h2>
              <p style={{ lineHeight: 1.9, color: 'var(--text-secondary)' }}>
                Senior UX & Product Designer with <strong className="text-[var(--accent)]">23+ years</strong> of experience designing intuitive, scalable, and user-centered digital products across web, mobile, and tablet platforms. Currently working at <strong style={{ color: 'var(--text-primary)' }}>Coforge Ltd</strong>, I specialize in translating complex business requirements into simple, elegant user experiences using Design Thinking and Human-Centered Design principles.
              </p>
              <p style={{ lineHeight: 1.9, color: 'var(--text-muted)' }}>
                Passionate about <strong className="text-[var(--accent)]">Design Systems</strong>, <strong className="text-[var(--accent)]">Accessibility (WCAG/W3C)</strong>, and delivering measurable impact for clients like <strong style={{ color: 'var(--text-primary)' }}>Post Office UK</strong> and <strong style={{ color: 'var(--text-primary)' }}>APEX FAC UK</strong>. My work bridges the gap between complex business requirements and delightful user experiences.
              </p>

              {/* HFI CUA Badge – real image */}
              <div className="flex items-center gap-5 p-4 rounded-xl border" style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
                <img
                  src={hfiBadgeImg}
                  alt="HFI CUA™ Certified Usability Analyst Badge"
                  className="w-20 h-20 object-contain flex-shrink-0"
                  style={{ filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.4))' }}
                />
                <div>
                  <p className="font-medium" style={{ color: 'var(--text-primary)' }}>HFI CUA™ Certified</p>
                  <p className="text-sm mt-0.5" style={{ lineHeight: 1.7, color: 'var(--text-muted)' }}>
                    As an <strong className="text-[var(--accent)]">HFI Certified Usability Analyst</strong>, I bring rigorous usability methodology to every project — ensuring designs are not just beautiful, but measurably effective, accessible, and human-centered.
                  </p>
                  <button
                    onClick={() => setOpenCert(certifications[0])}
                    className="mt-2 text-xs text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors underline underline-offset-2"
                  >
                    View Certificate →
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Quick facts card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={bioInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="rounded-2xl p-6 border space-y-4 lg:sticky lg:top-24"
              style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
            >
              <h3 className="text-[var(--accent)] text-sm uppercase tracking-widest">Quick Facts</h3>
              {[
                { label: 'Location', value: 'Noida, Delhi, India' }, { label: 'Currently at', value: 'Coforge Ltd' }, { label: 'Experience', value: '23+ Years' }, { label: 'Certification', value: 'HFI CUA™' }, { label: 'Email', value: 'bimal.sb@gmail.com' }, { label: 'Phone', value: '+91-9717463399' }, ].map((item) => (
                <div key={item.label} className="flex justify-between items-start border-b pb-3" style={{ borderColor: 'var(--border-dark)' }}>
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{item.label}</span>
                  <span className="text-sm text-right ml-4" style={{ color: 'var(--text-secondary)' }}>{item.value}</span>
                </div>
              ))}
              {/* Real HFI badge image in quick facts */}
              <div className="flex justify-center pt-2">
                <img
                  src={hfiBadgeImg}
                  alt="HFI CUA™ Badge"
                  className="w-14 h-14 object-contain"
                  style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))' }}
                />
              </div>
              <div className="pt-2 flex flex-col space-y-2">
                <a href="https://www.linkedin.com/in/bimlendushekharbajpayee" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center py-2.5 rounded-lg text-sm font-medium transition-all"
                  style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}>
                  LinkedIn Profile ↗
                </a>
                <a href="https://www.behance.net/shekharb" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-center py-2.5 rounded-lg text-sm font-medium text-[var(--accent)] border transition-all hover:bg-[var(--accent)]/5"
                  style={{ borderColor: 'rgba(99,102,241,0.35)' }}>
                  Behance Portfolio ↗
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <GoldDivider />

        {/* ── SKILLS ── */}
        <section id="skills">
          <div className="mb-10">
            <SectionBadge>Skills</SectionBadge>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', color: 'var(--text-primary)' }}>
              Expertise &{' '}
              <span className="italic" style={{ color: 'var(--accent-gold)' }}>
                Capabilities
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: gi * 0.1 }}
                className="p-5 rounded-2xl border transition-all duration-300"
                style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)'; e.currentTarget.style.background = 'var(--bg-card)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; e.currentTarget.style.background = 'var(--bg-secondary)'; }}
              >
                <div className="flex items-center space-x-2 mb-4">
                  <div className="p-1.5 rounded-lg text-[var(--accent)]" style={{ background: 'rgba(99,102,241,0.1)' }}>
                    {group.icon}
                  </div>
                  <h3 className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{group.title}</h3>
                </div>
                <div className="space-y-2">
                  {group.skills.map((skill) => (
                    <div key={skill} className="flex items-center space-x-2">
                      <div className="w-1 h-1 rounded-full bg-[var(--accent)] flex-shrink-0" />
                      <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <GoldDivider />

        {/* ── EXPERIENCE TIMELINE ── */}
        <section id="experience">
          <div className="mb-12">
            <SectionBadge>Experience</SectionBadge>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', color: 'var(--text-primary)' }}>
              Career{' '}
              <span className="italic" style={{ color: 'var(--accent-gold)' }}>
                Timeline
              </span>
            </h2>
          </div>

          <div className="relative">
            {/* Vertical gold line */}
            <div className="absolute left-4 top-0 bottom-0 w-px hidden sm:block" style={{ background: 'linear-gradient(to bottom, var(--accent), rgba(99,102,241,0.1))' }} />

            <div className="space-y-10">
              {mainExperience.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: i * 0.1 }}
                  className="sm:pl-12 relative"
                >
                  {/* Timeline dot */}
                  <div className="hidden sm:flex absolute left-0 top-2 w-8 h-8 rounded-full items-center justify-center border-2 z-10"
                    style={{
                      background: exp.isCurrent ? 'linear-gradient(135deg, var(--accent), var(--accent-hover))' : 'var(--bg-card)', borderColor: exp.isCurrent ? 'var(--accent)' : 'var(--border-dark)', }}>
                    {exp.isCurrent && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>

                  <div className="p-6 rounded-2xl border transition-all duration-300"
                    style={{
                      background: exp.isCurrent ? 'rgba(99,102,241,0.04)' : 'var(--bg-secondary)', borderColor: exp.isCurrent ? 'rgba(99,102,241,0.3)' : 'var(--border-dark)', }}>
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="font-medium" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>{exp.company}</h3>
                        <p className="text-[var(--accent)] text-sm mt-0.5">{exp.role}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {exp.isCurrent && (
                          <span className="px-2 py-0.5 rounded-full text-xs text-white font-medium"
                            style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent-hover))' }}>
                            Current
                          </span>
                        )}
                        <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{exp.period}</span>
                      </div>
                    </div>

                    <p className="text-sm mb-4" style={{ lineHeight: 1.7, color: 'var(--text-muted)' }}>{exp.description}</p>

                    {exp.projects.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Key Projects</p>
                        {exp.projects.map((proj, pi) => {
                          const key = `${i}-${pi}`;
                          const isOpen = openProject === key;
                          const duration = parseDuration(proj.period);
                          return (
                            <div key={proj.name} className="rounded-lg border overflow-hidden"
                              style={{ borderColor: isOpen ? 'rgba(99,102,241,0.35)' : 'var(--border-dark)' }}>
                              {/* Clickable header row */}
                              <button
                                onClick={() => toggleProject(key)}
                                className="w-full flex items-center justify-between px-3 py-2.5 text-left transition-colors"
                                style={{ background: isOpen ? 'rgba(99,102,241,0.07)' : 'rgba(99,102,241,0.04)' }}
                              >
                                <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>— {proj.name}</span>
                                <div className="flex items-center gap-2 flex-shrink-0">
                                  <div className="text-right">
                                    <span className="text-xs block" style={{ color: 'var(--text-muted)' }}>{proj.period}</span>
                                    {duration && (
                                      <span className="text-[var(--accent)] text-[10px]">{duration}</span>
                                    )}
                                  </div>
                                  <motion.div
                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                    transition={{ duration: 0.2 }}
                                  >
                                    <ChevronDown className="w-3.5 h-3.5 text-[var(--accent)]" />
                                  </motion.div>
                                </div>
                              </button>
                              {/* Accordion content */}
                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.div
                                    key="content"
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.28, ease: 'easeInOut' }}
                                    style={{ overflow: 'hidden' }}
                                  >
                                    <div className="px-4 pb-4 pt-3 space-y-4 border-t" style={{ borderColor: 'rgba(99,102,241,0.15)' }}>
                                      <div>
                                        <span className="text-[10px] text-[var(--accent)] uppercase tracking-widest">Role</span>
                                        <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>{proj.details.role}</p>
                                      </div>
                                      <div>
                                        <span className="text-[10px] text-[var(--accent)] uppercase tracking-widest">Overview</span>
                                        <p className="text-sm mt-0.5" style={{ lineHeight: 1.7, color: 'var(--text-muted)' }}>{proj.details.overview}</p>
                                      </div>
                                      <div>
                                        <span className="text-[10px] text-[var(--accent)] uppercase tracking-widest">Key Deliverables</span>
                                        <ul className="mt-1.5 space-y-1">
                                          {proj.details.deliverables.map((d) => (
                                            <li key={d} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                              <span className="w-1 h-1 rounded-full bg-[var(--accent)] mt-2 flex-shrink-0" />
                                              {d}
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                      {proj.details.subProjects && proj.details.subProjects.length > 0 && (
                                        <div>
                                          <span className="text-[10px] text-[var(--accent)] uppercase tracking-widest">Products Designed</span>
                                          <div className="mt-2 flex flex-wrap gap-1.5">
                                            {proj.details.subProjects.map((sp) => (
                                              <span key={sp} className="px-2.5 py-1 rounded-full text-xs border"
                                                style={{ color: 'var(--text-secondary)', background: 'rgba(99,102,241,0.06)', borderColor: 'rgba(99,102,241,0.2)' }}>
                                                {sp}
                                              </span>
                                            ))}
                                          </div>
                                        </div>
                                      )}
                                      <div className="px-3 py-2.5 rounded-lg" style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.15)' }}>
                                        <span className="text-[10px] text-[var(--accent)] uppercase tracking-widest">Impact</span>
                                        <p className="text-sm mt-0.5" style={{ lineHeight: 1.6, color: 'var(--text-secondary)' }}>{proj.details.impact}</p>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Earlier Career */}
              <div className="sm:pl-12">
                <p className="text-xs uppercase tracking-widest mb-4 sm:ml-0" style={{ color: 'var(--text-muted)' }}>Earlier Career</p>
                <div className="space-y-3">
                  {earlierCareer.map((item, i) => {
                    const duration = parseDuration(item.period);
                    return (
                      <motion.div
                        key={item.company}
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.08 }}
                        className="p-4 rounded-xl border"
                        style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>{item.company}</p>
                            <p className="text-[var(--accent)] text-xs mt-0.5">{item.role}</p>
                            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{item.location}</p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.period}</p>
                            {duration && <p className="text-[var(--accent)] text-[10px] mt-0.5">{duration}</p>}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <GoldDivider />

        {/* ── CERTIFICATIONS ── */}
        <section id="certifications">
          <div className="mb-12">
            <SectionBadge>Certifications</SectionBadge>
            <h2 style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>
              Credentials &{' '}
              <span className="italic" style={{ color: 'var(--accent-gold)' }}>
                Recognition
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, i) => {
              const meta = certMeta[cert.title] ?? { icon: '🏅' };
              return (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ delay: i * 0.1 }}
                  className="relative p-6 rounded-2xl border transition-all duration-300 group flex flex-col"
                  style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(99,102,241,0.35)';
                    e.currentTarget.style.boxShadow = '0 20px 50px rgba(99,102,241,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-dark)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Gold top accent line */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }} />

                  {/* Emoji icon only — no badge image in Credentials section (Task 4) */}
                  <div className="text-4xl mb-4">{meta.icon}</div>

                  <div className="flex items-start justify-between mb-3">
                    <span className="px-2 py-0.5 rounded text-xs text-[var(--accent)] border"
                      style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}>
                      {cert.year}
                    </span>
                  </div>
                  <h3 className="font-medium mb-1" style={{ color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.4 }}>{cert.title}</h3>
                  <p className="text-[var(--accent)] text-xs mb-3">{cert.issuer}</p>
                  <p className="text-xs mb-4 flex-1" style={{ lineHeight: 1.7, color: 'var(--text-muted)' }}>{cert.description}</p>

                  {/* Verify Certificate button */}
                  <button
                    onClick={() => setOpenCert(cert)}
                    className="mt-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all w-full justify-center"
                    style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Verify Certificate
                  </button>
                </motion.div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
