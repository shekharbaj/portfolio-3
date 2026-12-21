import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full border mb-4"
      style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}
    >
      <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
      <span className="text-xs text-[var(--accent)] tracking-wider uppercase">{children}</span>
    </div>
  );
}

export function TogetherCaseStudy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-12 mb-12"
    >
      {/* Scope Strip */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Duration', value: '6 Weeks' },
          { label: 'Platforms', value: 'Mobile App (iOS / Android) & Web App' },
          { label: 'Focus', value: 'Curator Management + Mobile Discovery' },
        ].map((item) => (
          <div
            key={item.label}
            className="p-5 rounded-xl border"
            style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
          >
            <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
              {item.label}
            </p>
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* The Problem */}
      <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
        <SectionEyebrow>The Problem</SectionEyebrow>
        <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
          Closing the Gap Between Event Curation and Mobile Discovery
        </h3>
        <p className="text-[var(--text-secondary)] mb-5" style={{ lineHeight: 1.85 }}>
          While galleries and curators had desktop tools for managing exhibitions, most platforms failed to deliver a
          focused mobile experience for visitors. Art enthusiasts struggled to discover nearby exhibitions, filter
          between ongoing and upcoming shows, or connect digital artwork context to physical gallery visits.
        </p>
        <div className="grid sm:grid-cols-2 gap-3">
          {[
            'No clean mobile filtering for Ongoing vs. Upcoming exhibitions',
            'Cluttered small-screen layouts hiding key metadata (dates, venue, attendees)',
            'Weak bridge between online discovery and in-gallery exploration',
            'Inconsistent visual language between desktop curator tools and mobile apps',
          ].map((pt) => (
            <div key={pt} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--text-muted)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0" />
              <span>{pt}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Persona & Competitive Analysis */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Persona */}
        <div className="p-7 rounded-2xl border space-y-4" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
          <SectionEyebrow>Primary Persona</SectionEyebrow>
          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem', color: 'var(--text-primary)' }}>
              Sarah Thompson · 48
            </h4>
            <p className="text-xs text-[var(--accent)] mt-0.5">Art Collector &amp; Investor · London, UK · MA Art History &amp; Finance</p>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
            Seeks seamless integration between digital discovery and physical gallery visits. Wants to filter ongoing
            exhibitions by date, scan QR codes at the venue for deeper artist context, and avoid cluttered mobile UI.
          </p>
          <div className="grid grid-cols-3 gap-2 pt-2">
            {['Immediate Discovery', 'Phygital QR Scan', 'Deep Context'].map((g) => (
              <div
                key={g}
                className="p-2.5 rounded-lg border text-center text-xs font-medium"
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)', color: 'var(--text-secondary)' }}
              >
                {g}
              </div>
            ))}
          </div>
        </div>

        {/* Competitive Audit */}
        <div className="p-7 rounded-2xl border space-y-4" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
          <SectionEyebrow>Competitive Analysis</SectionEyebrow>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Benchmarked against Artsy, Gagosian Virtual, and Saatchi Art across 5 core criteria:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b" style={{ borderColor: 'var(--border-dark)', color: 'var(--text-muted)' }}>
                  <th className="py-2 pr-3 font-medium">Criteria</th>
                  <th className="py-2 px-2 font-medium text-center">Artsy</th>
                  <th className="py-2 px-2 font-medium text-center">Gagosian</th>
                  <th className="py-2 px-2 font-medium text-center">Saatchi</th>
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: 'var(--border-dark)' }}>
                {[
                  { name: 'Curation Quality', a: true, g: true, s: true },
                  { name: 'Artist Engagement Tools', a: true, g: false, s: true },
                  { name: 'UI Intuition', a: true, g: false, s: false },
                  { name: 'Discovery-to-View Flow', a: true, g: false, s: true },
                  { name: 'Community Features', a: false, g: false, s: true },
                ].map((row) => (
                  <tr key={row.name} style={{ borderColor: 'var(--border-dark)' }}>
                    <td className="py-2.5 pr-3" style={{ color: 'var(--text-secondary)' }}>{row.name}</td>
                    {[row.a, row.g, row.s].map((val, idx) => (
                      <td key={idx} className="py-2.5 px-2 text-center">
                        {val ? (
                          <Check className="w-3.5 h-3.5 text-[#4ade80] mx-auto" />
                        ) : (
                          <X className="w-3.5 h-3.5 text-red-400 mx-auto" />
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Solution: Desktop Curation + Mobile Discovery */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-7 rounded-2xl border space-y-3" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
          <span className="text-xs uppercase tracking-widest text-[var(--accent)]">Web Application</span>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--text-primary)' }}>
            Curator &amp; Gallery Management
          </h4>
          <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
            Structured a modular information architecture around <strong>Exhibitions &amp; Events</strong> (schedule &amp;
            submissions), <strong>Artist Management</strong> (directory &amp; portfolio reviews),{' '}
            <strong>Collection Management</strong> (digital concepts &amp; physical inventory), and{' '}
            <strong>Analytics</strong>.
          </p>
        </div>
        <div className="p-7 rounded-2xl border space-y-3" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
          <span className="text-xs uppercase tracking-widest text-[var(--accent)]">Mobile App (iOS &amp; Android)</span>
          <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', color: 'var(--text-primary)' }}>
            Discovery &amp; In-Gallery QR Experience
          </h4>
          <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
            Designed around quick, glanceable cards with <strong>Ongoing / Upcoming / Finished</strong> segmented tabs,
            a location-aware <strong>Near By</strong> carousel, social attendance indicators (<em>+20 Going</em>), and a
            dedicated <strong>Scan</strong> tab for in-gallery QR storytelling.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function BritishAirwaysCaseStudy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-10 mb-12"
    >
      <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
        <SectionEyebrow>The Context</SectionEyebrow>
        <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
          Reducing Mobile Booking &amp; Sign-In Friction
        </h3>
        <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
          Frequent flyers often open an airline app under time pressure — at the airport, in a cab, or comparing
          last-minute fares. Every extra form field, repeated Executive Club password prompt, or hidden fare rule slows
          booking down and pushes users back to desktop or aggregators.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {[
          {
            title: 'Biometric Re-Entry',
            desc: 'Replaced repetitive password entry with Face ID / Touch ID sign-in so returning Executive Club members reach their trips and Avios balance in one tap.',
          },
          {
            title: 'Scannable Fare Comparison',
            desc: 'Structured Economy, Premium Economy, Business, and First options into clear horizontal cards highlighting baggage, seat flexibility, and total price upfront.',
          },
          {
            title: 'Streamlined Payment',
            desc: 'Unified card, Apple Pay, and Avios part-payment into a single progressive checkout screen without jarring redirects.',
          },
        ].map((item) => (
          <div key={item.title} className="p-6 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
            <h4 className="text-sm font-medium text-[var(--accent)] mb-2">{item.title}</h4>
            <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function LidlKauflandCaseStudy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-10 mb-12"
    >
      <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
        <SectionEyebrow>The Challenge</SectionEyebrow>
        <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
          One Everyday Companion Across Two Retail Banners
        </h3>
        <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
          Grocery apps often feel like cluttered digital flyers — forcing shoppers to hunt through dozens of pages for
          weekly discounts while juggling separate loyalty cards and paper shopping lists. The goal was to bring weekly
          offers, store discovery, smart lists, and digital receipts into one calm, predictable flow.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {[
          {
            title: 'Actionable Weekly Offers',
            desc: 'Turned static promotional tiles into interactive items that users can add straight to their shopping list with one tap.',
          },
          {
            title: 'Store-Aware Planning',
            desc: 'Surfaced nearby store hours, distance, and active local promotions right from the home header so offers always match the selected branch.',
          },
          {
            title: 'Fast Till Checkout',
            desc: 'Kept the loyalty QR code and digital receipt archive one tap away for quick scanning at busy supermarket checkouts.',
          },
        ].map((item) => (
          <div key={item.title} className="p-6 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
            <h4 className="text-sm font-medium text-[var(--accent)] mb-2">{item.title}</h4>
            <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function ADAZCaseStudy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-10 mb-12"
    >
      <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
        <SectionEyebrow>Information Architecture &amp; Web UX</SectionEyebrow>
        <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
          Structuring Multi-Audience Journeys Before Visual Polish
        </h3>
        <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
          Before designing the high-fidelity landing page for ADAZ, the priority was untangling a sprawling set of
          services and user entry points. I mapped a clean, hierarchical sitemap to eliminate dead ends and ensure
          visitors reach their primary goal within two clicks from the home page.
        </p>
      </div>
    </motion.div>
  );
}

export function NearWalletCaseStudy() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-12 mb-12"
    >
      {/* Scope Strip */}
      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Duration', value: '4 Weeks (Jan – Feb 2021)' },
          { label: 'Responsibility', value: 'UX Research, Interface Design, Prototyping' },
          { label: 'Style System', value: 'NEAR Brand Guide · Manrope + #5F8AFA' },
        ].map((item) => (
          <div
            key={item.label}
            className="p-5 rounded-xl border"
            style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
          >
            <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>
              {item.label}
            </p>
            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Problem Statement */}
      <div className="p-8 rounded-2xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
        <SectionEyebrow>Problem Statement</SectionEyebrow>
        <h3 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>
          Making Decentralized Wallet UX Simple Yet Powerful
        </h3>
        <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.85 }}>
          The challenge was to rethink and improve the crypto wallet user experience for NEAR — a decentralized wallet
          where users send, receive, and store NEAR tokens and digital assets. The goal was an interface that feels
          approachable during onboarding and account recovery without sacrificing security or control.
        </p>
      </div>

      {/* Stakeholder Research & Competitive Matrix */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-7 rounded-2xl border space-y-4" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
          <SectionEyebrow>Stakeholder Interviews</SectionEyebrow>
          <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            Aligned early with stakeholders to avoid late-stage surprises around product direction:
          </p>
          <ul className="space-y-2.5 text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
            <li><strong className="text-[var(--accent)]">Q1.</strong> What are the goals, values, and vision for this wallet?</li>
            <li><strong className="text-[var(--accent)]">Q2.</strong> Who are NEAR Wallet’s direct competitors?</li>
            <li><strong className="text-[var(--accent)]">Q3.</strong> What are the core USPs (human-readable .near IDs, staking)?</li>
            <li><strong className="text-[var(--accent)]">Q4.</strong> Who are the primary users and how does the wallet help them?</li>
          </ul>
        </div>

        <div className="p-7 rounded-2xl border space-y-4" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
          <SectionEyebrow>Competitive Quadrant</SectionEyebrow>
          <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
            Mapped leading wallets across <strong>Feature Depth</strong> vs. <strong>User Experience</strong>:
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
              <p className="text-[10px] uppercase tracking-wider text-[var(--accent)] mb-1">High Features · Low UX</p>
              <p className="font-medium" style={{ color: 'var(--text-primary)' }}>Coinbase</p>
            </div>
            <div className="p-3.5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
              <p className="text-[10px] uppercase tracking-wider text-[#4ade80] mb-1">High Features · High UX</p>
              <p className="font-medium" style={{ color: 'var(--text-primary)' }}>Exodus</p>
            </div>
            <div className="p-3.5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
              <p className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Low Features · Low UX</p>
              <p className="font-medium mt-1" style={{ color: 'var(--text-primary)' }}>CoinMarketCap</p>
            </div>
            <div className="p-3.5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
              <p className="text-[10px] uppercase tracking-wider text-[#6B8CFF] mb-1">Low Features · High UX</p>
              <p className="font-medium" style={{ color: 'var(--text-primary)' }}>Trust Wallet</p>
            </div>
          </div>
        </div>
      </div>

      {/* Key Screens Designed */}
      <div>
        <SectionEyebrow>Key Mobile Screens</SectionEyebrow>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Welcome & Onboarding', desc: 'Language selection with clear Create Account and Import Existing paths.' },
            { title: 'Reserve .near ID', desc: 'Human-readable account ID (yourname.near) with live character validation.' },
            { title: 'Security & Passphrase', desc: 'Tiered recovery options: Secure Passphrase, Ledger Hardware, or Email.' },
            { title: 'Wallet & Storage Breakdown', desc: 'Transparent available balance vs. storage & transaction reserves.' },
          ].map((s) => (
            <div key={s.title} className="p-5 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
              <h4 className="text-sm font-medium text-[var(--accent)] mb-1.5">{s.title}</h4>
              <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.65 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
