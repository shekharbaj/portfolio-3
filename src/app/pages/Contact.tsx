import { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter } from 'lucide-react';
import emailjs from '@emailjs/browser';

/*
  ─── EmailJS Setup ───────────────────────────────────────────────────
  1. Sign up at https://www.emailjs.com (free tier: 200 emails/month)
  2. Create a Service (Gmail → "bimal.sb@gmail.com") → note SERVICE_ID
  3. Create an Email Template using variables:
       {{from_name}}, {{from_email}}, {{subject}}, {{message}}
     → note TEMPLATE_ID
  4. Go to Account → General → Public Key → note PUBLIC_KEY
  5. Replace the three constants below with your real values.
  ─────────────────────────────────────────────────────────────────────
*/
const EMAILJS_SERVICE_ID  = 'service_bsb_portfolio';   // ← replace
const EMAILJS_TEMPLATE_ID = 'template_contact_form';   // ← replace
const EMAILJS_PUBLIC_KEY  = 'YOUR_EMAILJS_PUBLIC_KEY'; // ← replace

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border mb-5"
      style={{ background: 'rgba(99,102,241,0.08)', borderColor: 'rgba(99,102,241,0.25)' }}>
      <div className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
      <span className="text-xs text-[var(--accent)] tracking-wider uppercase">{children}</span>
    </div>
  );
}

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          from_name: formState.name, from_email: formState.email, subject: formState.subject || '(No subject)', message: formState.message, to_email: 'bimal.sb@gmail.com', reply_to: formState.email, }, EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
    } catch (err: unknown) {
      console.error('EmailJS error:', err);
      // Fallback: open default mail client with pre-filled data
      const mailBody = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
      );
      const mailSubject = encodeURIComponent(formState.subject || 'Portfolio Contact');
      window.open(
        `mailto:bimal.sb@gmail.com?subject=${mailSubject}&body=${mailBody}`, '_blank'
      );
      setError(
        'Direct email delivery could not be confirmed. Your default email client has been opened as a fallback. Please send the pre-filled email to reach Bimlendu.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const contactDetails = [
    {
      icon: <Mail className="w-5 h-5" />, label: 'Email', value: 'bimal.sb@gmail.com', href: 'mailto:bimal.sb@gmail.com', }, {
      icon: <Phone className="w-5 h-5" />, label: 'Phone', value: '+91-9717463399', href: 'tel:+919717463399', }, {
      icon: <MapPin className="w-5 h-5" />, label: 'Location', value: 'Noida, Delhi, India', href: 'https://maps.google.com/?q=Noida,Delhi,India', }, ];

  const socialLinks = [
    {
      icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/bimlendushekharbajpayee', username: 'bimlendushekharbajpayee', }, {
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.254-1.91.254H0V4.51h6.938v-.007zM3.495 7.08v2.93h2.915c.47 0 .875-.114 1.205-.345.33-.23.49-.625.49-1.18 0-.58-.18-.99-.538-1.24-.357-.245-.864-.36-1.517-.36H3.495v.19zm0 5.17v3.34h3.08c.24 0 .478-.03.715-.076.24-.05.45-.13.64-.26.19-.13.34-.308.44-.535.10-.23.16-.52.16-.885 0-.708-.23-1.21-.69-1.508-.46-.3-1.054-.45-1.782-.45H3.496l-.001-.026zm13.31-1.78c.4.448.6 1.12.6 2.01 0 .08-.01.19-.02.35-.01.16-.02.295-.03.42h-5.44c.05.88.33 1.48.81 1.81.48.33 1.04.49 1.67.49.65 0 1.14-.13 1.58-.39.44-.26.75-.5.93-.74h2.05c-.35.97-.91 1.71-1.69 2.23-.78.52-1.73.78-2.85.78-.78 0-1.47-.12-2.07-.36-.6-.24-1.1-.58-1.5-1-.4-.43-.7-.94-.92-1.54-.22-.6-.33-1.26-.33-1.98 0-.7.11-1.35.32-1.96.21-.61.52-1.13.94-1.57.4-.44.9-.79 1.48-1.03.58-.24 1.24-.36 1.98-.36.85 0 1.54.16 2.09.46.54.3.98.69 1.31 1.17l.01.02zm-3.84.72c-.36.33-.58.82-.66 1.47h3.45c-.08-.65-.3-1.14-.66-1.47-.36-.33-.82-.5-1.38-.5-.56 0-1.02.17-1.38.5h.03zM13.4 2.5h5.9v1.6h-5.9V2.5z"/>
        </svg>
      ), label: 'Behance', href: 'https://www.behance.net/shekharb', username: 'shekharb', }, {
      icon: <Twitter className="w-5 h-5" />, label: 'Twitter', href: 'https://twitter.com/shekharbaj', username: '@shekharbaj', }, ];

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <SectionBadge>Contact</SectionBadge>
          <h1 className="mb-4" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', lineHeight: 1.15 }}>
            Let's Create Something{' '}
            <span className="italic" style={{ color: 'var(--accent-gold)' }}>
              Exceptional
            </span>
          </h1>
          <p className="max-w-lg mx-auto" style={{ lineHeight: 1.8, color: 'var(--text-muted)' }}>
            Have a project in mind? I'd love to hear about it. Let's talk design, collaboration, or just say hello.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[3fr_2fr] gap-12 lg:gap-16">

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-20 px-8 rounded-2xl border"
                style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.25)' }}
              >
                <div className="text-5xl mb-6">🙏</div>
                <h2 className="mb-3" style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>
                  Thank You!
                </h2>
                <p className="mb-2" style={{ color: 'var(--text-secondary)' }}>Your message has been sent to bimal.sb@gmail.com.</p>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>I'll get back to you within 24–48 hours.</p>
                <button
                  onClick={() => { setSubmitted(false); setFormState({ name: '', email: '', subject: '', message: '' }); }}
                  className="mt-8 px-6 py-2.5 rounded-xl border text-[var(--accent)] text-sm font-medium transition-all hover:bg-[var(--accent)]/5"
                  style={{ borderColor: 'rgba(99,102,241,0.35)' }}
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
                {/* Error/fallback notice */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl border text-sm"
                    style={{ background: 'rgba(255,180,0,0.06)', borderColor: 'rgba(255,180,0,0.3)', color: 'var(--accent-hover)' }}
                  >
                    {error}
                  </motion.div>
                )}

                {/* Name + Email row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-sm" style={{ color: 'var(--text-secondary)' }}>Name <span className="text-[var(--accent)]">*</span></label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border placeholder-[#888888] text-sm outline-none focus:ring-0 transition-all" style={{ color: 'var(--text-primary)', background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm" style={{ color: 'var(--text-secondary)' }}>Email <span className="text-[var(--accent)]">*</span></label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl border placeholder-[#888888] text-sm outline-none focus:ring-0 transition-all" style={{ color: 'var(--text-primary)', background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; }}
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label className="block text-sm" style={{ color: 'var(--text-secondary)' }}>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    className="w-full px-4 py-3 rounded-xl border placeholder-[#888888] text-sm outline-none focus:ring-0 transition-all" style={{ color: 'var(--text-primary)', background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)'; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; }}
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="block text-sm" style={{ color: 'var(--text-secondary)' }}>Message <span className="text-[var(--accent)]">*</span></label>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, goals, or just say hello..."
                    className="w-full px-4 py-3 rounded-xl border placeholder-[#888888] text-sm outline-none focus:ring-0 transition-all resize-none" style={{ color: 'var(--text-primary)', background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.5)'; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; }}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="w-full flex items-center justify-center space-x-2 px-8 py-4 rounded-xl font-medium transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{ background: loading ? 'var(--accent-gold-muted)' : 'var(--cta-bg)', color: 'var(--cta-text)' }}
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#0A0A0A]/30 border-t-[#0A0A0A] rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>

                <p className="text-center text-xs mt-2" style={{ color: 'var(--text-dark)' }}>
                  Sends directly to bimal.sb@gmail.com
                </p>
              </form>
            )}
          </motion.div>

          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="space-y-8"
          >
            {/* Availability badge */}
            <div className="p-5 rounded-2xl border"
              style={{ background: 'rgba(99,102,241,0.04)', borderColor: 'rgba(99,102,241,0.2)' }}>
              <div className="flex items-center space-x-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
                <span className="text-[#4ade80] text-sm font-medium">Open to Opportunities</span>
              </div>
              <p className="text-sm" style={{ lineHeight: 1.7, color: 'var(--text-muted)' }}>
                Available for freelance UX projects, full-time roles, and consulting engagements. Typical response time: <strong style={{ color: 'var(--text-secondary)' }}>24 hours</strong>.
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>Direct Contact</h3>
              {contactDetails.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-start space-x-4 p-4 rounded-xl border transition-all group"
                  style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; }}
                >
                  <div className="p-2 rounded-lg text-[var(--accent)] flex-shrink-0"
                    style={{ background: 'rgba(99,102,241,0.1)' }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
                    <p className="text-sm group-hover:text-[var(--accent)] transition-colors" style={{ color: 'var(--text-secondary)' }}>{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social links */}
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-secondary)' }}>Social Profiles</h3>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 rounded-xl border transition-all group"
                  style={{ background: 'var(--bg-secondary)', borderColor: 'var(--border-dark)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(99,102,241,0.3)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; }}
                >
                  <div className="p-2 rounded-lg text-[var(--accent)] flex-shrink-0"
                    style={{ background: 'rgba(99,102,241,0.1)' }}>
                    {social.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs mb-0.5" style={{ color: 'var(--text-muted)' }}>{social.label}</p>
                    <p className="text-sm group-hover:text-[var(--accent)] transition-colors" style={{ color: 'var(--text-secondary)' }}>{social.username}</p>
                  </div>
                  <span className="text-xs group-hover:text-[var(--accent)] transition-colors" style={{ color: 'var(--text-muted)' }}>↗</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
