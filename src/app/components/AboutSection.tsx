import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D4AF37]/3 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Label */}
          <div className="flex items-center space-x-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/50" />
            <span className="text-sm uppercase tracking-wider text-[#D4AF37]">About Me</span>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/50" />
          </div>

          {/* Content */}
          <div className="space-y-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center"
            >
              Crafting{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent">
                Exceptional Digital Experiences
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white/[0.03] border border-[#D4AF37]/15 rounded-2xl p-8 lg:p-12 backdrop-blur-sm"
            >
              <p className="text-lg leading-relaxed text-gray-300">
                Senior UX & Product Designer with <span className="text-[#D4AF37] font-semibold">23+ years of experience</span> designing intuitive, scalable, and user-centered digital products across web, mobile, and tablet platforms. Currently working at <span className="text-[var(--text-primary)] font-semibold">Coforge Ltd</span>, I specialize in translating complex business requirements into simple, elegant user experiences using Design Thinking and Human-Centered Design principles.
              </p>
              <p className="text-lg leading-relaxed text-gray-300 mt-6">
                Passionate about <span className="text-[#D4AF37] font-semibold">Design Systems</span>, <span className="text-[#D4AF37] font-semibold">Accessibility (WCAG/W3C)</span>, and delivering measurable impact for clients like <span className="text-[var(--text-primary)] font-semibold">Post Office UK</span> and <span className="text-[var(--text-primary)] font-semibold">APEX FAC UK</span>.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8"
            >
              {[
                { value: '23+', label: 'Years Experience' },
                { value: '100+', label: 'Projects Delivered' },
                { value: '50+', label: 'Happy Clients' },
                { value: '3', label: 'Major Certifications' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  className="text-center p-6 bg-white/[0.03] border border-[#D4AF37]/15 rounded-xl hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/5 transition-all"
                >
                  <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
