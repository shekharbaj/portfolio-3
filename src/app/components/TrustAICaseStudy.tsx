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
} from 'lucide-react';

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
  const [workflowMode, setWorkflowMode] = useState<'after' | 'before'>('after');

  const activeAlert = sampleAlerts.find((a) => a.id === selectedId) ?? sampleAlerts[0];
  const decision = decisions[activeAlert.id];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="space-y-12 mt-10 mb-14"
    >
      {/* The Challenge */}
      <div
        className="p-8 rounded-2xl border"
        style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
      >
        <div
          className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border mb-4"
          style={{ background: 'rgba(214,139,66,0.08)', borderColor: 'rgba(214,139,66,0.25)' }}
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[#D68B42]" />
          <span className="text-xs text-[#D68B42] tracking-wider uppercase">The Challenge</span>
        </div>
        <h2
          style={{
            fontFamily: '"DM Serif Display", serif',
            fontSize: '1.6rem',
            color: 'var(--text-primary)',
            marginBottom: '1rem',
          }}
        >
          Turning Black-Box AI Compliance into Auditable Trust
        </h2>
        <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.9 }}>
          Coforge Trust AI is an enterprise compliance intelligence platform built for global banks and financial
          institutions. The core challenge: how do you make sense of vast, ever-changing regulatory landscapes
          (GDPR, AMLD6, EU AI Act, SEC) without overwhelming compliance officers already under pressure?
        </p>
        <p className="text-[var(--text-muted)] mt-4" style={{ lineHeight: 1.9, fontSize: '0.95rem' }}>
          Existing tooling was fragmented, text-heavy, and offered no transparency into why AI flagged a risk.
          I led end-to-end UX — from stakeholder discovery and information architecture to an explainable,
          human-in-the-loop workspace and a WCAG 2.1 AA design system.
        </p>
      </div>

      {/* Target User Personas */}
      <div>
        <div className="flex items-center gap-2 mb-5">
          <Users className="w-4 h-4 text-[#D68B42]" />
          <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.5rem', color: 'var(--text-primary)' }}>
            Who We Designed For
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {personas.map((p) => (
            <div
              key={p.role}
              className="p-6 rounded-xl border flex flex-col justify-between space-y-4"
              style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}
            >
              <div>
                <p className="text-xs text-[#D68B42] uppercase tracking-widest mb-1">{p.focus}</p>
                <h3 className="text-base font-medium mb-3" style={{ color: 'var(--text-primary)' }}>
                  {p.role}
                </h3>
                <p className="text-xs mb-3" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                  <strong style={{ color: 'var(--text-secondary)' }}>Pain:</strong> {p.pain}
                </p>
              </div>
              <div
                className="p-3 rounded-lg border text-xs"
                style={{ background: 'rgba(214,139,66,0.05)', borderColor: 'rgba(214,139,66,0.2)', color: 'var(--text-secondary)', lineHeight: 1.6 }}
              >
                <strong className="text-[#D68B42]">UX Goal:</strong> {p.need}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Explainable AI (XAI) Alert Triage Prototype */}
      <div
        className="p-6 sm:p-8 rounded-2xl border"
        style={{ background: 'var(--bg-secondary)', borderColor: 'rgba(214,139,66,0.3)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs text-[#D68B42] uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive UX Concept · Explainable AI (XAI)</span>
            </div>
            <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.5rem', color: 'var(--text-primary)' }}>
              Human-in-the-Loop Alert Triage Workspace
            </h2>
          </div>
          <span className="text-xs px-3 py-1 rounded-full border" style={{ borderColor: 'var(--border-dark)', color: 'var(--text-muted)' }}>
            Click an alert to inspect AI reasoning
          </span>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.35fr] gap-5">
          {/* Left: Alert Queue */}
          <div className="space-y-3">
            {sampleAlerts.map((alert) => {
              const isSelected = alert.id === activeAlert.id;
              const status = decisions[alert.id];
              return (
                <button
                  key={alert.id}
                  onClick={() => setSelectedId(alert.id)}
                  className="w-full text-left p-4 rounded-xl border transition-all"
                  style={{
                    background: isSelected ? 'rgba(214,139,66,0.08)' : 'var(--bg-card)',
                    borderColor: isSelected ? '#D68B42' : 'var(--border-dark)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-mono text-[#D68B42]">{alert.id} · {alert.regulation}</span>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                      style={{
                        background:
                          status === 'approved'
                            ? 'rgba(74,222,128,0.15)'
                            : status === 'escalated'
                              ? 'rgba(230,166,100,0.15)'
                              : alert.severity === 'High'
                                ? 'rgba(239,68,68,0.15)'
                                : 'rgba(214,139,66,0.12)',
                        color:
                          status === 'approved'
                            ? '#4ade80'
                            : status === 'escalated'
                              ? '#E6A664'
                              : alert.severity === 'High'
                                ? '#f87171'
                                : '#D68B42',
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

          {/* Right: XAI Reasoning & Action Drawer */}
          <div
            className="p-5 rounded-xl border flex flex-col justify-between space-y-5"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: 'var(--border-dark)' }}>
                <div className="flex items-center gap-2">
                  <FileSearch className="w-4 h-4 text-[#D68B42]" />
                  <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                    Why AI Flagged This
                  </span>
                </div>
                <span className="text-xs font-medium text-[#D68B42]">
                  {activeAlert.confidence}% AI Confidence
                </span>
              </div>

              <p className="text-sm" style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                {activeAlert.summary}
              </p>

              <div>
                <p className="text-[11px] uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                  Cited Regulatory Sources
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeAlert.citations.map((c) => (
                    <span
                      key={c}
                      className="text-xs px-2.5 py-1 rounded-md border"
                      style={{ background: 'rgba(214,139,66,0.06)', borderColor: 'rgba(214,139,66,0.2)', color: 'var(--text-secondary)' }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="p-3.5 rounded-lg border"
                style={{ background: 'rgba(214,139,66,0.04)', borderColor: 'var(--border-dark)' }}
              >
                <p className="text-[11px] text-[#D68B42] uppercase tracking-wider mb-1">Recommended Remediation</p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {activeAlert.recommendedAction}
                </p>
              </div>
            </div>

            {/* Human-in-the-loop actions */}
            <div className="flex flex-wrap items-center gap-3 pt-3 border-t" style={{ borderColor: 'var(--border-dark)' }}>
              <button
                onClick={() => setDecisions((prev) => ({ ...prev, [activeAlert.id]: 'approved' }))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-all"
                style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Approve & Log Audit Trail</span>
              </button>
              <button
                onClick={() => setDecisions((prev) => ({ ...prev, [activeAlert.id]: 'escalated' }))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium border transition-colors"
                style={{ borderColor: 'var(--border-dark)', color: 'var(--text-secondary)' }}
              >
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D68B42]" />
                <span>Escalate to Auditor</span>
              </button>
              {decision && (
                <span className="ml-auto inline-flex items-center gap-1 text-xs text-[#4ade80]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Logged to Audit Trail
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Before vs After Workflow Comparison */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.5rem', color: 'var(--text-primary)' }}>
            Workflow Transformation
          </h2>
          <div className="inline-flex rounded-xl p-1 border" style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}>
            <button
              onClick={() => setWorkflowMode('before')}
              className="px-4 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: workflowMode === 'before' ? 'rgba(239,68,68,0.15)' : 'transparent',
                color: workflowMode === 'before' ? '#f87171' : 'var(--text-muted)',
              }}
            >
              Before (Legacy)
            </button>
            <button
              onClick={() => setWorkflowMode('after')}
              className="px-4 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{
                background: workflowMode === 'after' ? 'var(--cta-bg)' : 'transparent',
                color: workflowMode === 'after' ? 'var(--cta-text)' : 'var(--text-muted)',
              }}
            >
              After (Trust AI)
            </button>
          </div>
        </div>

        <div
          className="p-6 rounded-2xl border grid sm:grid-cols-3 gap-5"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}
        >
          {(workflowMode === 'before'
            ? [
                { step: '01 · Ingestion', detail: 'Compliance teams manually read PDF regulatory bulletins across 6+ portals.', icon: <Clock className="w-4 h-4 text-red-400" /> },
                { step: '02 · Triage', detail: 'Alerts tracked in disconnected Excel sheets with zero confidence context or source links.', icon: <AlertTriangle className="w-4 h-4 text-red-400" /> },
                { step: '03 · Audit Sign-off', detail: '2-week turnaround assembling email approvals and screenshots for external auditors.', icon: <Clock className="w-4 h-4 text-red-400" /> },
              ]
            : [
                { step: '01 · Ingestion', detail: 'AI continuously maps regulatory updates directly to affected internal policies and controls.', icon: <Sparkles className="w-4 h-4 text-[#D68B42]" /> },
                { step: '02 · Explainable Triage', detail: 'Prioritized queue surfaces confidence score, exact legal citations, and recommended remediation.', icon: <FileSearch className="w-4 h-4 text-[#D68B42]" /> },
                { step: '03 · One-Click Audit Trail', detail: 'Every human approval or override is cryptographically timestamped for instant audit export.', icon: <ShieldCheck className="w-4 h-4 text-[#D68B42]" /> },
              ]
          ).map((item) => (
            <div key={item.step} className="space-y-2">
              <div className="flex items-center gap-2">
                {item.icon}
                <span className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-primary)' }}>
                  {item.step}
                </span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-muted)', lineHeight: 1.7 }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Design Process */}
      <div>
        <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
          Design Process & Key Decisions
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              phase: '01 — Discovery',
              desc: 'Stakeholder interviews with compliance leads and product managers across three time zones. Mapped regulatory workflows, pain points, and the mental models of senior compliance officers.',
            },
            {
              phase: '02 — Progressive Disclosure IA',
              desc: 'Restructured the IA around task frequency and decision criticality. Defaulted to concise risk summaries with expandable AI reasoning drawers so analysts aren\'t overwhelmed.',
            },
            {
              phase: '03 — WCAG 2.1 AA System',
              desc: 'Built a 60+ component Figma library covering dense data tables, severity badges, explainability drawers, and audit trail timelines — all meeting WCAG 2.1 AA contrast and keyboard standards.',
            },
          ].map((item) => (
            <div key={item.phase} className="p-6 rounded-xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border-dark)' }}>
              <p className="text-xs text-[#D68B42] uppercase tracking-widest mb-2">{item.phase}</p>
              <p className="text-[var(--text-secondary)] text-sm" style={{ lineHeight: 1.8 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Outcomes */}
      <div
        className="p-8 rounded-2xl border"
        style={{ background: 'linear-gradient(135deg, rgba(214,139,66,0.06), rgba(230,166,100,0.02))', borderColor: 'rgba(214,139,66,0.2)' }}
      >
        <h2 style={{ fontFamily: '"DM Serif Display", serif', fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
          Outcomes & Impact
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            { metric: '60%', label: 'Reduction in task time', sub: 'Compliance officers locate and act on alerts faster' },
            { metric: '40%', label: 'Fewer support escalations', sub: 'Clear audit trails and in-context guidance reduced confusion' },
            { metric: '3×', label: 'Faster onboarding', sub: 'New users productive within one session vs. two weeks prior' },
          ].map((m) => (
            <div key={m.metric} className="text-center">
              <p style={{ fontFamily: '"DM Serif Display", serif', fontSize: '2.5rem', color: '#D68B42', lineHeight: 1 }}>{m.metric}</p>
              <p className="text-sm font-medium mt-1" style={{ color: 'var(--text-primary)' }}>{m.label}</p>
              <p className="text-[var(--text-muted)] text-xs mt-0.5">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
