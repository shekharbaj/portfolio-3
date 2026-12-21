import { useState } from 'react';
import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Mail, Linkedin, ArrowRight, Copy, Check } from 'lucide-react';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('bimal.sb@gmail.com').then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <footer
      className="relative border-t"
      style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-primary)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: High-contrast closing statement */}
          <div className="lg:col-span-7 space-y-5">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs"
              style={{
                background: 'var(--bg-secondary)',
                borderColor: 'var(--border-dark)',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Available for Lead / Principal UX Roles · Noida / Remote</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                color: 'var(--text-primary)',
              }}
            >
              Let&apos;s design the next{' '}
              <span style={{ color: 'var(--accent)' }}>high-trust system.</span>
            </h2>

            <p
              className="max-w-lg text-base"
              style={{ color: 'var(--text-muted)', lineHeight: 1.65 }}
            >
              Open to Principal &amp; Lead Product Design roles, AI product strategy, and design system
              architecture advisory.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer"
                style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied bimal.sb@gmail.com' : 'Copy bimal.sb@gmail.com'}</span>
              </button>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border transition-colors hover:border-[var(--accent)]"
                style={{
                  background: 'var(--bg-secondary)',
                  borderColor: 'var(--border-dark)',
                  color: 'var(--text-primary)',
                }}
              >
                <span>Send a Brief</span>
                <ArrowRight className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              </Link>
            </div>
          </div>

          {/* Right: Direct links & navigation */}
          <div className="lg:col-span-5 grid sm:grid-cols-2 gap-8 lg:justify-items-end">
            <div className="space-y-3">
              <p
                className="text-xs uppercase tracking-widest"
                style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
              >
                Connect
              </p>
              <div className="flex flex-col space-y-2.5">
                <a
                  href="mailto:bimal.sb@gmail.com"
                  className="inline-flex items-center gap-2.5 text-sm hover:text-[var(--accent)] transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Mail className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  <span>bimal.sb@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/bimlendushekharbajpayee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm hover:text-[var(--accent)] transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Linkedin className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://www.behance.net/shekharb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm hover:text-[var(--accent)] transition-colors"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <svg className="w-4 h-4" style={{ color: 'var(--accent)' }} fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.254-1.91.254H0V4.51h6.938v-.007zM3.495 7.08v2.93h2.915c.47 0 .875-.114 1.205-.345.33-.23.49-.625.49-1.18 0-.58-.18-.99-.538-1.24-.357-.245-.864-.36-1.517-.36H3.495v.19zm0 5.17v3.34h3.08c.24 0 .478-.03.715-.076.24-.05.45-.13.64-.26.19-.13.34-.308.44-.535.10-.23.16-.52.16-.885 0-.708-.23-1.21-.69-1.508-.46-.3-1.054-.45-1.782-.45H3.496l-.001-.026zm13.31-1.78c.4.448.6 1.12.6 2.01 0 .08-.01.19-.02.35-.01.16-.02.295-.03.42h-5.44c.05.88.33 1.48.81 1.81.48.33 1.04.49 1.67.49.65 0 1.14-.13 1.58-.39.44-.26.75-.5.93-.74h2.05c-.35.97-.91 1.71-1.69 2.23-.78.52-1.73.78-2.85.78-.78 0-1.47-.12-2.07-.36-.6-.24-1.1-.58-1.5-1-.4-.43-.7-.94-.92-1.54-.22-.6-.33-1.26-.33-1.98 0-.7.11-1.35.32-1.96.21-.61.52-1.13.94-1.57.4-.44.9-.79 1.48-1.03.58-.24 1.24-.36 1.98-.36.85 0 1.54.16 2.09.46.54.3.98.69 1.31 1.17l.01.02zm-3.84.72c-.36.33-.58.82-.66 1.47h3.45c-.08-.65-.3-1.14-.66-1.47-.36-.33-.82-.5-1.38-.5-.56 0-1.02.17-1.38.5h.03zM13.4 2.5h5.9v1.6h-5.9V2.5z" />
                  </svg>
                  <span>Behance</span>
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <p
                className="text-xs uppercase tracking-widest"
                style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}
              >
                Navigation
              </p>
              <div className="flex flex-col space-y-2">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Selected Work', to: '/work' },
                  { label: 'About & Philosophy', to: '/about' },
                  { label: 'Contact', to: '/contact' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-sm hover:text-[var(--accent)] transition-colors"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: 'var(--border-dark)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-20 lg:pb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            © 2026 Bimlendu Shekhar Bajpayee · All Rights Reserved
          </p>
          <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            HFI CUA™ · WCAG 2.1 AA
          </p>
        </div>
      </div>
    </footer>
  );
}
