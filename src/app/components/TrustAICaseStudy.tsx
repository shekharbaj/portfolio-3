import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  ArrowUpRight,
  FileSearch,
  Users,
  Sparkles,
  Clock,
  Cpu,
} from 'lucide-react';
import { BeforeAfterSlider } from './BeforeAfterSlider';

interface AlertItem {
  id: string;
  title: string;
  regulation: string;
  severity: 'High' | 'Medium';
  confidence: number;
  summary: string;
  citations: string[];
  recommendedAction: string;
}

const sampleAlerts: AlertItem[] = [
  {
    id: 'ALT-4092',
    title: 'EU AI Act — High-Risk Credit Scoring Transparency Gap',
    regulation: 'EU AI Act · Art. 13',
    severity: 'High',
    confidence: 94,
    summary:
      'Model v2.4 deployment in EMEA retail lending lacks user-facing decision explainability logs required for high-risk AI systems.',
    citations: ['EU AI Act Art. 13(1)', 'Internal Model Governance Policy §4.2'],
    recommendedAction: 'Attach automated reason-code payload to lending decision API before next release.',
  },
  {
    id: 'ALT-4088',
    title: 'Cross-Border AML Velocity Threshold Drift',
    regulation: 'FCA / AMLD6 · §18',
    severity: 'High',
    confidence: 89,
    summary:
      'Rule #119 flagged 14% fewer structured transfers in APAC corridors following Q3 currency threshold adjustment.',
    citations: ['AMLD6 Directive §18', 'Q3 Treasury Threshold Memo'],
    recommendedAction: 'Recalibrate corridor threshold to €9,500 and trigger retrospective 30-day scan.',
  },
  {
    id: 'ALT-4075',
    title: 'GDPR Data Retention Window Exceeded in Archive Bucket',
    regulation: 'GDPR · Art. 5(1)(e)',
    severity: 'Medium',
    confidence: 97,
    summary:
      '1,420 closed KYC verification records remain unpurged past the 7-year statutory retention window.',
    citations: ['GDPR Art. 5(1)(e)', 'UK DPA 2018 Retention Schedule'],
    recommendedAction: 'Schedule automated cryptographic purge and log compliance attestation.',
  },
];

const personas = [
  {
    role: 'Chief Compliance Officer',
    focus: 'Board-level risk posture',
    pain: 'Zero real-time visibility across regional regulatory obligations; relied on weekly manual slide decks.',
    need: 'Executive heatmaps, SLA tracking, and audit-ready export in one click.',
  },
  {
    role: 'Risk & AML Analyst',
    focus: 'Daily alert triage',
    pain: 'Alert fatigue from false positives and opaque AI flags with no explanation of why a rule triggered.',
    need: 'Confidence scores, cited regulatory clauses, and fast keyboard-driven triage.',
  },
  {
    role: 'Internal Auditor',
    focus: 'Evidence & sign-off',
    pain: 'Chasing screenshots and email approvals across disconnected tools during regulatory audits.',
    need: 'Immutable human-in-the-loop audit trails showing who approved or overrode AI decisions.',
  },
];

export function TrustAICaseStudy() {
  const [selectedId, setSelectedId] = useState<string>(sampleAlerts[0].id);
  const [decisions, setDecisions] = useState<Record<string, 'approved' | 'escalated'>>({});
  const [activeTab, setActiveTab] = useState<'triage' | 'guardrails' | 'audit'>('triage');

  const activeAlert = sampleAlerts.find((a) => a.id === selectedId) ?? sampleAlerts[0];
  const decision = decisions[activeAlert.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      className="space-y-12 mt-10 mb-14"
    >
      {/* Key Metrics Bar */}
      <div
        className="grid sm:grid-cols-3 gap-4 p-6 rounded-2xl border"
        style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
      >
        {[
          { metric: '60%', label: 'Reduction in alert triage time', sub: 'Explainable AI drawers eliminate manual lookup' },
          { metric: '40%', label: 'Fewer support escalations', sub: 'Source citations & confidence bands build trust' },
          { metric: '3×', label: 'Faster analyst onboarding', sub: 'Productive in 1 session vs. 2 weeks prior' },
        ].map((m) => (
          <div key={m.metric} className="p-4 rounded-xl border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)' }}>
            <p className="text-3xl font-bold" style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
              {m.metric}
            </p>
            <p className="text-sm font-medium mt-1.5" style={{ color: 'var(--text-primary)' }}>
              {m.label}
            </p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
              {m.sub}
            </p>
          </div>
        ))}
      </div>

      {/* 01 · Problem */}
      <div
        className="p-8 rounded-2xl border"
        style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
      >
        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
          01 · Problem
        </p>
        <h2
          className="mb-4"
          style={{
            fontFamily: 'var(--font-display)',
            letterSpacing: '-0.02em',
            fontSize: '1.55rem',
            color: 'var(--text-primary)',
          }}
        >
          Turning Black-Box AI Compliance into Auditable Trust
        </h2>
        <p className="text-base" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          Coforge Trust AI is an enterprise compliance intelligence platform built for global banks and financial
          institutions. Compliance officers faced vast, shifting regulatory landscapes (GDPR, AMLD6, EU AI Act, SEC)
          across fragmented spreadsheets and opaque AI flags with no explanation of why a risk was triggered.
        </p>
      </div>

      {/* 02 · Non-Deterministic UX Approach */}
      <div>
        <div className="flex items-center gap-2 mb-5">
          <Users className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.02em',
              fontSize: '1.5rem',
              color: 'var(--text-primary)',
            }}
          >
            02 · Non-Deterministic UX Approach &amp; Personas
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {personas.map((p) => (
            <div
              key={p.role}
              className="p-6 rounded-xl border flex flex-col justify-between space-y-4"
              style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
            >
              <div>
                <p className="text-[11px] uppercase tracking-widest mb-1" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                  {p.focus}
                </p>
                <h3 className="text-base font-semibold mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>
                  {p.role}
                </h3>
                <p className="text-xs mb-3" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  <strong style={{ color: 'var(--text-secondary)' }}>Pain:</strong> {p.pain}
                </p>
              </div>
              <div
                className="p-3 rounded-lg border text-xs"
                style={{
                  background: 'var(--accent-soft)',
                  borderColor: 'var(--accent-border)',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.6,
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>UX Goal:</strong> {p.need}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabbed Interactive Prototype States */}
      <div
        className="p-6 sm:p-8 rounded-2xl border"
        style={{ background: 'var(--bg-secondary)', borderColor: 'var(--accent-border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Prototype · Human-in-the-Loop AI</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em', fontSize: '1.45rem', color: 'var(--text-primary)' }}>
              Explore Live Prototype States
            </h2>
          </div>

          <div className="inline-flex rounded-xl p-1 border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)' }}>
            {[
              { id: 'triage', label: 'Alert Triage' },
              { id: 'guardrails', label: 'Guardrails' },
              { id: 'audit', label: 'Audit Log' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer"
                style={{
                  fontFamily: 'var(--font-mono)',
                  background: activeTab === tab.id ? 'var(--cta-bg)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--cta-text)' : 'var(--text-muted)',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'triage' && (
          <div className="grid lg:grid-cols-[1fr_1.35fr] gap-5">
            <div className="space-y-3">
              {sampleAlerts.map((alert) => {
                const isSelected = alert.id === activeAlert.id;
                const status = decisions[alert.id];
                return (
                  <button
                    key={alert.id}
                    onClick={() => setSelectedId(alert.id)}
                    className="w-full text-left p-4 rounded-xl border transition-all cursor-pointer"
                    style={{
                      background: isSelected ? 'var(--accent-soft)' : 'var(--bg-primary)',
                      borderColor: isSelected ? 'var(--accent)' : 'var(--border-dark)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px]" style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
                        {alert.id} · {alert.regulation}
                      </span>
                      <span
                        className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          background:
                            status === 'approved'
                              ? 'rgba(16, 185, 129, 0.15)'
                              : status === 'escalated'
                                ? 'rgba(99, 102, 241, 0.18)'
                                : alert.severity === 'High'
                                  ? 'rgba(239, 68, 68, 0.15)'
                                  : 'var(--accent-soft)',
                          color:
                            status === 'approved'
                              ? '#34d399'
                              : status === 'escalated'
                                ? 'var(--accent)'
                                : alert.severity === 'High'
                                  ? '#f87171'
                                  : 'var(--accent)',
                        }}
                      >
                        {status ? status.toUpperCase() : `${alert.severity} Risk`}
                      </span>
                    </div>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {alert.title}
                    </p>
                  </button>
                );
              })}
            </div>

            <div
              className="p-5 rounded-xl border flex flex-col justify-between space-y-5"
              style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)' }}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: 'var(--border-dark)' }}>
                  <div className="flex items-center gap-2">
                    <FileSearch className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                    <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                      AI Confidence &amp; Grounding
                    </span>
                  </div>
                  <span className="text-xs font-semibold" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                    {activeAlert.confidence}% Confidence
                  </span>
                </div>

                <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  {activeAlert.summary}
                </p>

                <div>
                  <p className="text-[11px] uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    Cited Regulatory Sources
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeAlert.citations.map((c) => (
                      <span
                        key={c}
                        className="text-xs px-2.5 py-1 rounded-md border"
                        style={{ background: 'var(--accent-soft)', borderColor: 'var(--accent-border)', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-lg border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <p className="text-[11px] uppercase tracking-wider mb-1" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                    Recommended Remediation
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {activeAlert.recommendedAction}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-3 border-t" style={{ borderColor: 'var(--border-dark)' }}>
                <button
                  onClick={() => setDecisions((prev) => ({ ...prev, [activeAlert.id]: 'approved' }))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer"
                  style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Approve &amp; Log Audit Trail</span>
                </button>
                <button
                  onClick={() => setDecisions((prev) => ({ ...prev, [activeAlert.id]: 'escalated' }))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border transition-colors cursor-pointer hover:border-[var(--accent)]"
                  style={{ borderColor: 'var(--border-dark)', color: 'var(--text-secondary)' }}
                >
                  <ArrowUpRight className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                  <span>Escalate to Auditor</span>
                </button>
                {decision && (
                  <span className="ml-auto inline-flex items-center gap-1 text-xs text-emerald-400" style={{ fontFamily: 'var(--font-mono)' }}>
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Logged
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'guardrails' && (
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { rule: 'PII Redaction Gate', threshold: 'Strict · 99.2% recall', status: 'Active' },
              { rule: 'Confidence Fallback Trigger', threshold: 'Auto-route < 80% to Human', status: 'Active' },
              { rule: 'Citation Grounding Check', threshold: 'Require >= 1 Statute Link', status: 'Enforced' },
            ].map((g) => (
              <div key={g.rule} className="p-5 rounded-xl border space-y-2" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)' }}>
                <span className="text-[11px] px-2 py-0.5 rounded border" style={{ color: 'var(--accent)', borderColor: 'var(--accent-border)', fontFamily: 'var(--font-mono)' }}>
                  {g.status}
                </span>
                <p className="text-sm font-semibold pt-1" style={{ color: 'var(--text-primary)' }}>{g.rule}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{g.threshold}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'audit' && (
          <div className="space-y-2.5">
            {sampleAlerts.map((a) => (
              <div
                key={a.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border text-xs"
                style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-dark)', fontFamily: 'var(--font-mono)' }}
              >
                <span style={{ color: 'var(--accent)' }}>{a.id}</span>
                <span className="flex-1 min-w-[200px]" style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)' }}>
                  {a.title}
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  {decisions[a.id] ? `Decision: ${decisions[a.id].toUpperCase()}` : 'Pending Review'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 03 · Before / After Interactive Comparison Slider */}
      <div>
        <p className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
          03 · Workflow Transformation
        </p>
        <h2 className="mb-5" style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em', fontSize: '1.5rem', color: 'var(--text-primary)' }}>
          Before vs. After Comparison
        </h2>
        <BeforeAfterSlider
          beforeTitle="Before · Fragmented Spreadsheets"
          afterTitle="After · Trust AI Workspace"
          beforeContent={
            <div className="grid sm:grid-cols-3 gap-5">
              {[
                { step: '01 · Ingestion', detail: 'Compliance teams manually read PDF regulatory bulletins across 6+ portals.' },
                { step: '02 · Triage', detail: 'Alerts tracked in disconnected Excel sheets with zero confidence context or citations.' },
                { step: '03 · Audit Sign-off', detail: '2-week turnaround assembling email approvals and screenshots for auditors.' },
              ].map((item) => (
                <div key={item.step} className="space-y-2 p-4 rounded-xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-xs font-medium uppercase tracking-wider" style={{ fontFamily: 'var(--font-mono)' }}>
                      {item.step}
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: 'var(--text-muted)', lineHeight: 1.65 }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          }
          afterContent={
            <div className="grid sm:grid-cols-3 gap-5">
              {[
                { step: '01 · Ingestion', detail: 'AI continuously maps regulatory updates directly to affected internal policies and controls.' },
                { step: '02 · Explainable Triage', detail: 'Prioritized queue surfaces confidence score, exact legal citations, and remediation steps.' },
                { step: '03 · One-Click Audit Trail', detail: 'Every human approval or override is cryptographically timestamped for instant export.' },
              ].map((item) => (
                <div key={item.step} className="space-y-2 p-4 rounded-xl border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--accent-border)' }}>
                  <div className="flex items-center gap-2" style={{ color: 'var(--accent)' }}>
                    <Clock className="w-4 h-4" />
                    <span className="text-xs font-medium uppercase tracking-wider" style={{ fontFamily: 'var(--font-mono)' }}>
                      {item.step}
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          }
        />
      </div>

      {/* 04 · System Architecture & Final Outcomes */}
      <div>
        <div className="flex items-center gap-2 mb-5">
          <Cpu className="w-4 h-4" style={{ color: 'var(--accent)' }} />
          <h2 style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em', fontSize: '1.5rem', color: 'var(--text-primary)' }}>
            04 · System Architecture &amp; Outcomes
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              phase: '01 — Discovery',
              desc: 'Stakeholder interviews with compliance leads and product managers across three time zones. Mapped regulatory workflows and mental models.',
            },
            {
              phase: '02 — Progressive Disclosure IA',
              desc: 'Restructured IA around task frequency and decision criticality. Defaulted to concise risk summaries with expandable AI reasoning drawers.',
            },
            {
              phase: '03 — WCAG 2.1 AA System',
              desc: 'Built a 60+ component Figma & token library covering dense data tables, severity badges, explainability drawers, and audit timelines.',
            },
          ].map((item) => (
            <div key={item.phase} className="p-6 rounded-xl border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
              <p className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                {item.phase}
              </p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
