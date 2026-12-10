import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { 
  Figma, 
  Palette, 
  Layout, 
  PenTool, 
  Code, 
  Smartphone,
  Users,
  Search,
  BarChart,
  Layers,
  FileText,
  Accessibility
} from 'lucide-react';

interface Skill {
  name: string;
  icon: React.ReactNode;
  category: 'design' | 'development' | 'process';
}

const skills: Skill[] = [
  // Design Tools
  { name: 'Figma', icon: <Figma className="w-6 h-6" />, category: 'design' },
  { name: 'Adobe XD', icon: <Layout className="w-6 h-6" />, category: 'design' },
  { name: 'Balsamiq', icon: <PenTool className="w-6 h-6" />, category: 'design' },
  { name: 'Photoshop', icon: <Palette className="w-6 h-6" />, category: 'design' },
  { name: 'Illustrator', icon: <Palette className="w-6 h-6" />, category: 'design' },
  
  // Core UX Skills
  { name: 'Wireframing', icon: <Layout className="w-6 h-6" />, category: 'process' },
  { name: 'Prototyping', icon: <Smartphone className="w-6 h-6" />, category: 'process' },
  { name: 'Design Systems', icon: <Layers className="w-6 h-6" />, category: 'process' },
  { name: 'Design Thinking', icon: <Users className="w-6 h-6" />, category: 'process' },
  { name: 'User Research', icon: <Search className="w-6 h-6" />, category: 'process' },
  { name: 'Usability Testing', icon: <BarChart className="w-6 h-6" />, category: 'process' },
  { name: 'Information Architecture', icon: <FileText className="w-6 h-6" />, category: 'process' },
  { name: 'Accessibility (WCAG)', icon: <Accessibility className="w-6 h-6" />, category: 'process' },
  
  // Development
  { name: 'HTML/CSS', icon: <Code className="w-6 h-6" />, category: 'development' },
  { name: 'JavaScript', icon: <Code className="w-6 h-6" />, category: 'development' },
  { name: 'SASS', icon: <Code className="w-6 h-6" />, category: 'development' },
];

const categories = [
  { id: 'design', label: 'Design Tools', color: 'from-[#D4AF37] to-[#FFD700]' },
  { id: 'process', label: 'UX Process & Methods', color: 'from-amber-400 to-yellow-300' },
  { id: 'development', label: 'Development', color: 'from-yellow-600 to-amber-500' },
];

export function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D4AF37]/3 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <span className="text-sm text-[#D4AF37]">Expertise</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            >
              Skills &{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#FFD700] bg-clip-text text-transparent">
                Technologies
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-400 max-w-2xl mx-auto"
            >
              A comprehensive toolkit for creating exceptional digital experiences
            </motion.p>
          </div>

          {/* Skills by Category */}
          <div className="space-y-12">
            {categories.map((category, catIndex) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.3 + catIndex * 0.1 }}
              >
                <div className="mb-6 flex items-center space-x-3">
                  <div className={`h-px flex-shrink-0 w-8 bg-gradient-to-r ${category.color}`} />
                  <h3 className={`text-xl font-semibold bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                    {category.label}
                  </h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {skills
                    .filter((skill) => skill.category === category.id)
                    .map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.4, delay: 0.4 + catIndex * 0.1 + index * 0.05 }}
                        className="group relative"
                      >
                        <div className="flex flex-col items-center justify-center p-6 bg-white/[0.03] border border-white/10 rounded-xl hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/5 transition-all cursor-pointer">
                          <div className="mb-3 text-gray-400 group-hover:text-[#D4AF37] transition-colors">
                            {skill.icon}
                          </div>
                          <span className="text-sm text-center text-gray-300 group-hover:text-[var(--text-primary)] transition-colors">
                            {skill.name}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Skills */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 p-8 bg-white/[0.03] border border-[#D4AF37]/15 rounded-2xl"
          >
            <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Other Competencies</h3>
            <div className="flex flex-wrap gap-3">
              {['Agile', 'Scrum', 'Google Analytics', 'Confluence', 'Jira', 'Responsive Web Design', 'Mobile-First Design', 'Storytelling'].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300 hover:border-[#D4AF37]/40 hover:text-[#D4AF37] transition-all"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
