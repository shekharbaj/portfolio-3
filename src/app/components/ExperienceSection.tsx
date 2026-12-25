import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';

interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  projects?: string[];
  isEarlier?: boolean;
}

const experiences: Experience[] = [
  {
    company: 'Coforge Ltd',
    role: 'UX Designer / Senior UX & Product Designer',
    period: 'Dec 2021 – Present',
    description: 'Leading UX design initiatives for enterprise clients including APEX FAC UK and Post Office UK. Specializing in design systems, accessibility, and complex workflow optimization.',
    projects: [
      'APEX FAC, UK (Mar 2023 – Present) - Financial services platform',
      'Post Office, UK (Dec 2021 – Feb 2023) - Digital transformation project'
    ]
  },
  {
    company: 'Job World India Pvt. Ltd',
    role: 'UX Designer',
    period: 'Apr 2021 – Dec 2021',
    description: 'Designed user-centered interfaces for job search and recruitment platforms. Conducted user research, created wireframes, and developed high-fidelity prototypes.',
  },
  {
    company: 'Freelance',
    role: 'UX Designer',
    period: 'Mar 2020 – Apr 2021',
    description: 'Worked with various clients including NEAR Protocol, creating wallet interfaces and Web3 applications. Delivered multiple successful projects across different industries.',
    projects: [
      'NEAR Wallet - Cryptocurrency wallet redesign',
      'Multiple e-commerce and mobile app projects'
    ]
  },
  {
    company: 'TI Infotech Pvt. Ltd',
    role: 'Design Manager',
    period: 'Mar 2011 – Feb 2020',
    description: 'Led a team of designers, managed multiple client projects, and established design processes. Responsible for design strategy, team mentoring, and client relationships.',
    projects: [
      'Travel Cloud Suite (Mar 2011 – Feb 2020) - Comprehensive B2B/B2C travel platform',
      'GoFursan (Airline booking platform) - Arabic RTL support and responsive cross-platform experience',
      'TI Travel App - iOS and Android travel application with seamless booking UX'
    ]
  },
  {
    company: 'Brain Technosys Pvt. Ltd',
    role: 'UI/UX Designer & Graphic Designer',
    period: 'Nov 2009 – Feb 2011',
    description: 'Created user interfaces and graphics for web applications and marketing materials.',
    isEarlier: true
  },
  {
    company: 'Aditya Technologies',
    role: 'Web Designer',
    period: 'Dec 2008 – Nov 2009',
    description: 'Designed and developed websites for various clients.',
    isEarlier: true
  },
  {
    company: 'Activa Softech',
    role: 'Web Designer',
    period: 'Apr 2008 – Dec 2008',
    description: 'Started career designing websites and user interfaces for small businesses.',
    isEarlier: true
  }
];

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [showEarlier, setShowEarlier] = useState(false);

  const currentExperiences = experiences.filter(exp => !exp.isEarlier);
  const earlierExperiences = experiences.filter(exp => exp.isEarlier);

  return (
    <section id="experience" className="relative py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <span className="text-sm text-[#D4AF37]">Career Journey</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            >
              Professional{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent">
                Experience
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto"
            >
              23+ years of designing impactful digital experiences
            </motion.p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#D4AF37] via-[#D4AF37]/40 to-transparent" />

            {/* Current Experiences */}
            <div className="space-y-12">
              {currentExperiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] border-4 border-[#0a0a0a] flex items-center justify-center z-10 shadow-lg shadow-[#D4AF37]/20">
                    <Briefcase className="w-4 h-4 text-black" />
                  </div>

                  {/* Content Card */}
                  <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6 hover:border-[#D4AF37]/40 hover:bg-[#D4AF37]/[0.03] transition-all">
                      {/* Gold top line on hover */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-1">{exp.role}</h3>
                          <p className="text-[#D4AF37] font-medium">{exp.company}</p>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 mb-4 font-mono">{exp.period}</p>
                      <p className="text-gray-300 leading-relaxed mb-4">{exp.description}</p>
                      {exp.projects && (
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-gray-400">Key Projects:</p>
                          <ul className="space-y-1">
                            {exp.projects.map((project, i) => (
                              <li key={i} className="text-sm text-gray-300 pl-4 border-l-2 border-[#D4AF37]/40">
                                {project}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Earlier Career Toggle */}
            {earlierExperiences.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-12 text-center"
              >
                <button
                  onClick={() => setShowEarlier(!showEarlier)}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-white/[0.03] border border-[#D4AF37]/20 rounded-lg text-gray-300 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-all"
                >
                  <span>{showEarlier ? 'Hide' : 'Show'} Earlier Career</span>
                  {showEarlier ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </motion.div>
            )}

            {/* Earlier Experiences */}
            {showEarlier && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-12 mt-12"
              >
                {earlierExperiences.map((exp, index) => (
                  <div
                    key={index}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37]/40 z-10" />
                    
                    <div className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                      <div className="bg-white/[0.02] border border-white/5 rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">{exp.role}</h3>
                        <p className="text-[#D4AF37]/70 font-medium mb-2">{exp.company}</p>
                        <p className="text-sm text-gray-500 mb-3 font-mono">{exp.period}</p>
                        <p className="text-gray-400 text-sm">{exp.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
