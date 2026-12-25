import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  details?: string;
  behanceUrl?: string;
}

const projects: Project[] = [
  {
    id: '1',
    title: 'NEAR Wallet',
    description: 'Cryptocurrency wallet redesign with enhanced security UX and seamless Web3 onboarding',
    image: 'https://images.unsplash.com/photo-1720135885007-454165745e21?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMGJsb2NrY2hhaW4lMjB3YWxsZXQlMjBhcHAlMjBpbnRlcmZhY2UlMjBkYXJrfGVufDF8fHx8MTc3NDk3NTE5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Figma', 'Design System', 'Web3', 'Responsive'],
    details: 'Redesigned the NEAR Protocol wallet interface focusing on user onboarding, transaction flows, and security features. Implemented a cohesive design system that improved user trust and reduced support tickets by 35%.',
    behanceUrl: 'https://behance.net/shekharb',
  },
  {
    id: '2',
    title: 'Machine19',
    description: 'Luxury fashion e-commerce platform with immersive editorial shopping experience',
    image: 'https://images.unsplash.com/photo-1622212993957-6d4631a0ba8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmYXNoaW9uJTIwZWNvbW1lcmNlJTIwd2Vic2l0ZSUyMG1pbmltYWwlMjBkYXJrfGVufDF8fHx8MTc3NDk3NTE5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['E-commerce', 'Prototyping', 'User Research', 'Mobile'],
    details: 'Created a premium e-commerce experience for luxury fashion brand Machine19. Conducted extensive user research and A/B testing to optimize the checkout flow, resulting in a 40% increase in conversion rate.',
    behanceUrl: 'https://behance.net/shekharb',
  },
  {
    id: '3',
    title: 'Post Office UK',
    description: 'Digital transformation of front & back office operations for millions of UK users',
    image: 'https://images.unsplash.com/photo-1635239971561-384f23ac851c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVSyUyMHBvc3QlMjBvZmZpY2UlMjBkaWdpdGFsJTIwc2VydmljZSUyMGludGVyZmFjZXxlbnwxfHx8fDE3NzQ5NzUxOTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Enterprise', 'Accessibility', 'Design System', 'WCAG 2.1'],
    details: 'Led the UX architecture for Post Office UK\'s digital transformation project. Designed accessible interfaces meeting WCAG 2.1 AA standards, serving millions of users across web and mobile platforms.',
    behanceUrl: 'https://behance.net/shekharb',
  },
  {
    id: '4',
    title: 'APEX FAC UK',
    description: 'Complex financial asset management platform with real-time data visualization',
    image: 'https://images.unsplash.com/photo-1642751226315-e6dc6b47fd54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhc3NldCUyMG1hbmFnZW1lbnQlMjBkYXNoYm9hcmQlMjBkYXJrfGVufDF8fHx8MTc3NDk3NTE5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['FinTech', 'Dashboard', 'Data Visualization', 'Responsive'],
    details: 'Designed a comprehensive financial dashboard for asset managers with complex data visualization, real-time updates, and customizable workflows. Improved task completion time by 50%.',
    behanceUrl: 'https://behance.net/shekharb',
  },
  {
    id: '5',
    title: 'Travel Booking App',
    description: 'End-to-end travel booking experience with AI-powered recommendations',
    image: 'https://images.unsplash.com/photo-1767449181027-dbca7575f91b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjB0cmF2ZWwlMjBib29raW5nJTIwYXBwJTIwVUklMjBkZXNpZ258ZW58MXx8fHwxNzc0OTc1MjAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Mobile App', 'Prototyping', 'User Testing', 'iOS/Android'],
    details: 'Created an intuitive mobile-first travel booking app with AI-powered recommendations, seamless booking flows, and integrated payment solutions across iOS and Android platforms.',
    behanceUrl: 'https://behance.net/shekharb',
  },
  {
    id: '6',
    title: 'Flight Booking with Loyalty',
    description: 'Airline booking platform seamlessly integrated with a rewards loyalty program',
    image: 'https://images.unsplash.com/photo-1720962158883-b0f2021fb51e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJwbGFuZSUyMHRyYXZlbCUyMGJvb2tpbmclMjBpbnRlcmZhY2UlMjBkYXJrJTIwVUl8ZW58MXx8fHwxNzc0OTc1MjA3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Web App', 'Loyalty Program', 'Responsive', 'UX Research'],
    details: 'Designed a comprehensive flight booking system with integrated loyalty rewards, seat selection, and personalized recommendations. Increased repeat bookings by 45%.',
    behanceUrl: 'https://behance.net/shekharb',
  },
  {
    id: '7',
    title: 'OpenX',
    description: 'Enterprise software simplifying complex digital advertising operations for publishers',
    image: 'https://images.unsplash.com/photo-1625296276703-3fbc924f07b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9ncmFtbWF0aWMlMjBhZHZlcnRpc2luZyUyMGVudGVycHJpc2UlMjBzb2Z0d2FyZSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NzQ5NzUyMDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Enterprise', 'Dashboard', 'Complex Workflows', 'B2B'],
    details: 'Redesigned complex advertising operations platform for OpenX, simplifying workflows for publishers and advertisers. Reduced learning curve by 60% through better information architecture.',
    behanceUrl: 'https://behance.net/shekharb',
  },
  {
    id: '8',
    title: 'GoFursan',
    description: 'Social commerce platform connecting buyers and sellers with in-app messaging',
    image: 'https://images.unsplash.com/photo-1721549369164-2fd07f795ce4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVWCUyMGRlc2lnbiUyMHBvcnRmb2xpbyUyMGRhcmslMjBlbGVnYW50fGVufDF8fHx8MTc3NDk3NTE2MHww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Mobile App', 'Social Commerce', 'React Native', 'User Testing'],
    details: 'Built a mobile-first social commerce platform with in-app messaging, product discovery, and secure transactions. Achieved 100K+ downloads in first 6 months.',
    behanceUrl: 'https://behance.net/shekharb',
  },
];

export function WorkSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="work" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <span className="text-sm text-[#D4AF37]">Featured Work</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            >
              Selected{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent">
                Projects
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto"
            >
              A showcase of impactful design solutions across various industries — view the full case studies on Behance
            </motion.p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#D4AF37]/10">
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="flex items-center space-x-2 px-4 py-2 rounded-lg font-medium shadow-lg" style={{ background: 'var(--cta-bg)', color: '#fff' }}>
                        <span>View Details</span>
                        <ExternalLink className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Gold corner accent */}
                    <div className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute top-0 right-0 w-0 h-0 border-l-[64px] border-l-transparent border-t-[64px] border-t-[#D4AF37]/20" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-semibold text-[var(--text-primary)] group-hover:text-[#D4AF37] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs bg-white/5 border border-white/10 rounded text-gray-400 group-hover:border-[#D4AF37]/20 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Behance CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="text-center mt-12"
          >
            <a
              href="https://www.behance.net/shekharb"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 px-8 py-4 border border-[#D4AF37]/40 text-[#D4AF37] rounded-lg font-medium hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/70 transition-all group"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.254-1.91.254H0V4.51h6.938v-.007zM3.495 7.08v2.93h2.915c.47 0 .875-.114 1.205-.345.33-.23.49-.625.49-1.18 0-.58-.18-.99-.538-1.24-.357-.245-.864-.36-1.517-.36H3.495v.19zm0 5.17v3.34h3.08c.24 0 .478-.03.715-.076.24-.05.45-.13.64-.26.19-.13.34-.308.44-.535.10-.23.16-.52.16-.885 0-.708-.23-1.21-.69-1.508-.46-.3-1.054-.45-1.782-.45H3.496l-.001-.026zm13.31-1.78c.4.448.6 1.12.6 2.01 0 .08-.01.19-.02.35-.01.16-.02.295-.03.42h-5.44c.05.88.33 1.48.81 1.81.48.33 1.04.49 1.67.49.65 0 1.14-.13 1.58-.39.44-.26.75-.5.93-.74h2.05c-.35.97-.91 1.71-1.69 2.23-.78.52-1.73.78-2.85.78-.78 0-1.47-.12-2.07-.36-.6-.24-1.1-.58-1.5-1-.4-.43-.7-.94-.92-1.54-.22-.6-.33-1.26-.33-1.98 0-.7.11-1.35.32-1.96.21-.61.52-1.13.94-1.57.4-.44.9-.79 1.48-1.03.58-.24 1.24-.36 1.98-.36.85 0 1.54.16 2.09.46.54.3.98.69 1.31 1.17l.01.02zm-3.84.72c-.36.33-.58.82-.66 1.47h3.45c-.08-.65-.3-1.14-.66-1.47-.36-.33-.82-.5-1.38-.5-.56 0-1.02.17-1.38.5h.03zM13.4 2.5h5.9v1.6h-5.9V2.5z"/>
              </svg>
              <span>View All Projects on Behance</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative max-w-4xl w-full bg-[#0d0d0d] border border-[#D4AF37]/20 rounded-2xl overflow-hidden shadow-2xl shadow-[#D4AF37]/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gold top border accent */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-[#D4AF37]/20 border border-transparent hover:border-[#D4AF37]/30 rounded-lg transition-all"
            >
              <X className="w-6 h-6 text-[var(--text-primary)]" />
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full aspect-video object-cover"
            />

            <div className="p-8 space-y-6">
              <div>
                <h3 className="text-3xl font-bold text-[var(--text-primary)] mb-2">{selectedProject.title}</h3>
                <p className="text-lg text-gray-400">{selectedProject.description}</p>
              </div>

              {selectedProject.details && (
                <p className="text-gray-300 leading-relaxed">{selectedProject.details}</p>
              )}

              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-lg text-[#D4AF37]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-4">
                <a
                  href={selectedProject.behanceUrl || 'https://behance.net/shekharb'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-medium hover:shadow-lg hover:shadow-[var(--accent)]/30 transition-all"
                  style={{ background: 'var(--cta-bg)', color: '#fff' }}
                >
                  <span>View on Behance</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
