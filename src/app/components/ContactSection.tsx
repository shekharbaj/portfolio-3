import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter } from 'lucide-react';

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full mb-6"
            >
              <span className="text-sm text-[#D4AF37]">Get In Touch</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            >
              Let's{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent">
                Work Together
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto"
            >
              Have a project in mind? Let's discuss how I can help bring your ideas to life
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-8"
            >
              <div className="bg-white/[0.03] border border-[#D4AF37]/15 rounded-2xl p-8 space-y-6">
                <h3 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Contact Details</h3>
                
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-lg border border-[#D4AF37]/30">
                    <Mail className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Email</p>
                    <a href="mailto:bimal.sb@gmail.com" className="text-[var(--text-primary)] hover:text-[#D4AF37] transition-colors">
                      bimal.sb@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-lg border border-[#D4AF37]/30">
                    <Phone className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Phone</p>
                    <a href="tel:+919717463399" className="text-[var(--text-primary)] hover:text-[#D4AF37] transition-colors">
                      +91-9717463399
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-[#D4AF37]/10 rounded-lg border border-[#D4AF37]/30">
                    <MapPin className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Location</p>
                    <p className="text-[var(--text-primary)]">Noida, Delhi, India</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white/[0.03] border border-[#D4AF37]/15 rounded-2xl p-8">
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Connect With Me</h3>
                <div className="flex space-x-4">
                  <a
                    href="https://www.linkedin.com/in/bimlendu-shekhar-bajpayee"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-lg hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 transition-all group"
                    aria-label="Connect with Bimlendu on LinkedIn"
                  >
                    <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-[#D4AF37]" />
                  </a>
                  <a
                    href="https://behance.net/shekharb"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-lg hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 transition-all group"
                    aria-label="View Bimlendu's portfolio on Behance"
                  >
                    <svg className="w-5 h-5 text-gray-400 group-hover:text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.254-1.91.254H0V4.51h6.938v-.007zM3.495 7.08v2.93h2.915c.47 0 .875-.114 1.205-.345.33-.23.49-.625.49-1.18 0-.58-.18-.99-.538-1.24-.357-.245-.864-.36-1.517-.36H3.495v.19zm0 5.17v3.34h3.08c.24 0 .478-.03.715-.076.24-.05.45-.13.64-.26.19-.13.34-.308.44-.535.10-.23.16-.52.16-.885 0-.708-.23-1.21-.69-1.508-.46-.3-1.054-.45-1.782-.45H3.496l-.001-.026zm13.31-1.78c.4.448.6 1.12.6 2.01 0 .08-.01.19-.02.35-.01.16-.02.295-.03.42h-5.44c.05.88.33 1.48.81 1.81.48.33 1.04.49 1.67.49.65 0 1.14-.13 1.58-.39.44-.26.75-.5.93-.74h2.05c-.35.97-.91 1.71-1.69 2.23-.78.52-1.73.78-2.85.78-.78 0-1.47-.12-2.07-.36-.6-.24-1.1-.58-1.5-1-.4-.43-.7-.94-.92-1.54-.22-.6-.33-1.26-.33-1.98 0-.7.11-1.35.32-1.96.21-.61.52-1.13.94-1.57.4-.44.9-.79 1.48-1.03.58-.24 1.24-.36 1.98-.36.85 0 1.54.16 2.09.46.54.3.98.69 1.31 1.17l.01.02zm-3.84.72c-.36.33-.58.82-.66 1.47h3.45c-.08-.65-.3-1.14-.66-1.47-.36-.33-.82-.5-1.38-.5-.56 0-1.02.17-1.38.5h.03zM13.4 2.5h5.9v1.6h-5.9V2.5z"/>
                    </svg>
                  </a>
                  <a
                    href="https://twitter.com/shekharbaj"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 rounded-lg hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 transition-all group"
                    aria-label="Follow Bimlendu on Twitter"
                  >
                    <Twitter className="w-5 h-5 text-gray-400 group-hover:text-[#D4AF37]" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="bg-white/[0.03] border border-[#D4AF37]/15 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-[var(--text-primary)] mb-6">Send a Message</h3>
                
                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12"
                  >
                    <div className="w-16 h-16 bg-[#D4AF37]/20 rounded-full flex items-center justify-center mb-4 border border-[#D4AF37]/30">
                      <svg className="w-8 h-8 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-lg font-medium text-[var(--text-primary)] mb-2">Message Sent!</p>
                    <p className="text-sm text-gray-400 text-center">Thank you for reaching out. I'll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[var(--text-primary)] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40 focus:border-[#D4AF37]/40 transition-all"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[var(--text-primary)] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40 focus:border-[#D4AF37]/40 transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-[var(--text-primary)] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/40 focus:border-[#D4AF37]/40 transition-all resize-none"
                        placeholder="Tell me about your project..."
                      />
                    </div>

                    <motion.button
                      type="submit"
                      className="w-full flex items-center justify-center space-x-2 px-6 py-4 rounded-lg font-medium hover:shadow-xl hover:shadow-[var(--accent)]/30 transition-all"
                      style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Send Message</span>
                      <Send className="w-5 h-5" />
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
