import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Award, ExternalLink } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  logo?: string;
  link?: string;
}

const certifications: Certification[] = [
  {
    title: 'Certified Usability Analyst (CUA™)',
    issuer: 'Human Factors International',
    date: 'Dec 2025',
    description: 'Comprehensive certification covering usability principles, user research methods, interaction design, and usability testing techniques.',
    link: 'https://www.humanfactors.com/certification/cua-certification.asp'
  },
  {
    title: "MIT's Approach to Design Thinking",
    issuer: 'Massachusetts Institute of Technology',
    date: '2017',
    description: "Advanced training in MIT's design thinking methodology, focusing on innovation, problem-solving, and user-centered design approaches.",
  },
  {
    title: 'Human-Centered Design',
    issuer: 'IDEO + Acumen',
    date: '2017',
    description: 'Intensive course on human-centered design principles, creative confidence, and designing solutions for social impact.',
    link: 'https://www.plusacumen.org/courses/introduction-human-centered-design'
  }
];

export function CertificationsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D4AF37]/3 to-transparent" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-sm text-[#D4AF37]">Professional Development</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            >
              Certifications &{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent">
                Credentials
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto"
            >
              Continuous learning from world-class institutions
            </motion.p>
          </div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="group relative"
              >
                <div className="h-full bg-white/[0.03] border border-white/10 rounded-xl p-6 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/[0.03] transition-all relative overflow-hidden">
                  {/* Subtle gold glow on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/0 to-[#D4AF37]/0 group-hover:from-[#D4AF37]/5 group-hover:to-transparent transition-all rounded-xl" />
                  
                  {/* Icon */}
                  <div className="flex items-start justify-between mb-4 relative">
                    <div className="p-3 bg-gradient-to-br from-[#D4AF37]/20 to-[#B8860B]/20 rounded-lg border border-[#D4AF37]/30">
                      <Award className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    {cert.link && (
                      <a
                        href={cert.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ExternalLink className="w-4 h-4 text-gray-400 hover:text-[#D4AF37]" />
                      </a>
                    )}
                  </div>

                  {/* Content */}
                  <div className="space-y-3 relative">
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2 group-hover:text-[#D4AF37] transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-sm font-medium text-gray-400">{cert.issuer}</p>
                      <p className="text-xs text-[#D4AF37]/60 mt-1 font-mono">{cert.date}</p>
                    </div>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 text-center"
          >
            <div className="inline-flex items-center space-x-2 px-6 py-3 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-lg">
              <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
              <span className="text-sm text-gray-300">
                Committed to continuous learning and staying current with industry best practices
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
