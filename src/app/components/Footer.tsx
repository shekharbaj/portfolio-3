import { Link } from 'react-router';
import { motion } from 'motion/react';
import { Mail, Phone, Linkedin, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative border-t" style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-primary)' }}>
      {/* Gold gradient top line */}
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(214,139,66,0.5), transparent)' }} />

      {/* ── Main CTA Section ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT: headline + description + CTA */}
          <div className="space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              style={{ fontFamily: '"DM Serif Display", serif', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', lineHeight: 1.1 }}
            >
              <span className="text-[var(--text-primary)]">Let's have</span><br />
              <span className="italic" style={{ color: 'var(--accent-gold)' }}>a Chat</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ lineHeight: 1.75, maxWidth: '380px', color: 'var(--text-muted)' }}
            >
              Want to chat design, products, anything digital — or collaborate on something meaningful? Hit me up!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link to="/contact">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center space-x-2 px-7 py-3.5 rounded-full font-medium shadow-sm transition-all"
                  style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                >
                  <span>Send a Message</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.div>
              </Link>
            </motion.div>
          </div>

          {/* RIGHT: contact details + socials */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-8"
          >
            {/* GET IN TOUCH */}
            <div>
              <p className="text-xs uppercase tracking-[0.18em] mb-4" style={{ color: 'var(--text-muted)' }}>Get in Touch</p>
              <div className="space-y-3">
                <a
                  href="mailto:bimal.sb@gmail.com"
                  className="group flex items-center space-x-3 text-[var(--text-primary)] hover:text-[#D68B42] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#D68B42] shrink-0" />
                  <span className="font-medium" style={{ fontSize: '1.05rem' }}>bimal.sb@gmail.com</span>
                </a>
                <a
                  href="tel:+919717463399"
                  className="group flex items-center space-x-3 text-[var(--text-primary)] hover:text-[#D68B42] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D68B42] shrink-0" />
                  <span className="font-medium" style={{ fontSize: '1.05rem' }}>+91 97174 63399</span>
                </a>
              </div>
            </div>

            {/* FOLLOW ME */}
            <div>
              <p className="text-xs uppercase tracking-[0.18em] mb-4" style={{ color: 'var(--text-muted)' }}>Follow Me</p>
              <div className="flex items-center space-x-3">
                {/* Email icon */}
                <motion.a
                  href="mailto:bimal.sb@gmail.com"
                  whileHover={{ scale: 1.1, borderColor: 'rgba(214,139,66,0.6)' }}
                  className="w-11 h-11 rounded-xl border flex items-center justify-center hover:text-[#D68B42] transition-colors"
                  style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5" />
                </motion.a>
                {/* LinkedIn */}
                <motion.a
                  href="https://www.linkedin.com/in/bimlendushekharbajpayee"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, borderColor: 'rgba(214,139,66,0.6)' }}
                  className="w-11 h-11 rounded-xl border flex items-center justify-center hover:text-[#D68B42] transition-colors"
                  style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </motion.a>
                {/* Behance */}
                <motion.a
                  href="https://www.behance.net/shekharb"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, borderColor: 'rgba(214,139,66,0.6)' }}
                  className="w-11 h-11 rounded-xl border flex items-center justify-center hover:text-[#D68B42] transition-colors"
                  style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}
                  aria-label="Behance"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.254-1.91.254H0V4.51h6.938v-.007zM3.495 7.08v2.93h2.915c.47 0 .875-.114 1.205-.345.33-.23.49-.625.49-1.18 0-.58-.18-.99-.538-1.24-.357-.245-.864-.36-1.517-.36H3.495v.19zm0 5.17v3.34h3.08c.24 0 .478-.03.715-.076.24-.05.45-.13.64-.26.19-.13.34-.308.44-.535.10-.23.16-.52.16-.885 0-.708-.23-1.21-.69-1.508-.46-.3-1.054-.45-1.782-.45H3.496l-.001-.026zm13.31-1.78c.4.448.6 1.12.6 2.01 0 .08-.01.19-.02.35-.01.16-.02.295-.03.42h-5.44c.05.88.33 1.48.81 1.81.48.33 1.04.49 1.67.49.65 0 1.14-.13 1.58-.39.44-.26.75-.5.93-.74h2.05c-.35.97-.91 1.71-1.69 2.23-.78.52-1.73.78-2.85.78-.78 0-1.47-.12-2.07-.36-.6-.24-1.1-.58-1.5-1-.4-.43-.7-.94-.92-1.54-.22-.6-.33-1.26-.33-1.98 0-.7.11-1.35.32-1.96.21-.61.52-1.13.94-1.57.4-.44.9-.79 1.48-1.03.58-.24 1.24-.36 1.98-.36.85 0 1.54.16 2.09.46.54.3.98.69 1.31 1.17l.01.02zm-3.84.72c-.36.33-.58.82-.66 1.47h3.45c-.08-.65-.3-1.14-.66-1.47-.36-.33-.82-.5-1.38-.5-.56 0-1.02.17-1.38.5h.03zM13.4 2.5h5.9v1.6h-5.9V2.5z" />
                  </svg>
                </motion.a>
                {/* Twitter/X */}
                <motion.a
                  href="https://twitter.com/shekharbaj"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, borderColor: 'rgba(214,139,66,0.6)' }}
                  className="w-11 h-11 rounded-xl border flex items-center justify-center hover:text-[#D68B42] transition-colors"
                  style={{ borderColor: 'var(--border-dark)', background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}
                  aria-label="Twitter"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </motion.a>
              </div>
            </div>

            {/* Nav quick links */}
            <div className="flex flex-wrap gap-4 pt-2">
              {[
                { label: 'Home', to: '/' },
                { label: 'About', to: '/about' },
                { label: 'Work', to: '/work' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <Link key={link.to} to={link.to}
                  className="hover:text-[#D68B42] transition-colors text-sm" style={{ color: 'var(--text-muted)' }}>
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t" style={{ borderColor: 'var(--border-dark)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-20 lg:pb-5">
          <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3">
            <p className="text-xs" style={{ color: 'var(--text-dark)' }}>
              © 2026 Bimlendu Shekhar Bajpayee · All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
