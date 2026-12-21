import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router';
import { Menu, X, Download, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '../context/ThemeContext';
import resumePdf from '../../imports/resume.pdf?url';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/work' },
  { label: 'Contact', to: '/contact' },
];

export function Navigation() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Skip to main content link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:rounded-lg focus:text-white focus:font-medium focus:shadow-xl"
        style={{ background: 'var(--accent)' }}
      >
        Skip to main content
      </a>

      <motion.header
        role="banner"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'top-2.5 px-3 sm:px-6' : 'top-0 px-0'
        }`}
      >
        <nav
          role="navigation"
          aria-label="Main navigation"
          className={`mx-auto transition-all duration-300 ${
            isScrolled
              ? 'max-w-6xl rounded-2xl border backdrop-blur-xl shadow-lg'
              : 'max-w-7xl border-b border-transparent bg-transparent'
          }`}
          style={
            isScrolled
              ? {
                  backdropFilter: 'blur(20px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                  background: theme === 'dark' ? 'rgba(18, 21, 28, 0.78)' : 'rgba(255, 255, 255, 0.82)',
                  borderColor: 'var(--border-dark)',
                  boxShadow:
                    theme === 'dark'
                      ? '0 12px 36px rgba(0, 0, 0, 0.45)'
                      : '0 10px 30px rgba(15, 23, 42, 0.08)',
                }
              : {}
          }
        >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-14 lg:h-16' : 'h-16 lg:h-20'}`}>

            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group shrink-0">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="200 165 590 670"
                className="w-10 h-11 object-contain transition-transform duration-300 group-hover:scale-105"
                aria-label="Bimlendu Shekhar Bajpayee Logo"
              >
                <title>Bajpayee B monogram</title>
                <defs>
                  <linearGradient id="nav-logo-base">
                    <stop stopColor={theme === 'dark' ? '#E2E8F0' : '#0f172a'} />
                    <stop offset="1" stopColor={theme === 'dark' ? '#E2E8F0' : '#0f172a'} />
                  </linearGradient>
                  <linearGradient id="nav-logo-accent">
                    <stop stopColor="#6366F1" />
                    <stop offset="1" stopColor="#6366F1" />
                  </linearGradient>
                  <linearGradient id="nav-logo-fold" x1="0" y1="1" x2="1" y2="0">
                    <stop stopColor="#6366F1" />
                    <stop offset="1" stopColor={theme === 'dark' ? '#312E81' : '#0f172a'} />
                  </linearGradient>
                </defs>
                <g id="B-monogram">
                  <path
                    id="navy-lower-loop"
                    fill="url(#nav-logo-base)"
                    d="M 462,474 C 620,453 764,493 770,625 C 777,736 688,817 578,817 L 303,817 C 448,775 572,723 574,633 C 577,554 518,499 462,474 Z"
                  />
                  <path
                    id="copper-ribbon-fold"
                    fill="url(#nav-logo-fold)"
                    d="M 294,183 L 555,183 C 644,183 701,237 702,306 C 704,423 621,504 486,505 C 350,504 254,562 220,667 C 217,589 273,530 353,483 C 418,445 454,403 455,333 C 455,250 394,205 294,183 Z"
                  />
                  <path
                    id="copper-upper-face"
                    fill="url(#nav-logo-accent)"
                    d="M 294,183 L 555,183 C 634,183 699,235 702,301 C 704,375 605,414 507,447 C 435,471 373,487 320,519 C 391,468 415,426 415,350 C 415,265 376,207 294,183 Z"
                  />
                </g>
              </svg>
              <div className="hidden sm:flex flex-col leading-none">
                <span
                  className="font-light tracking-tight whitespace-nowrap"
                  style={{ color: theme === 'dark' ? '#818CF8' : '#4F46E5', fontSize: '0.95rem', lineHeight: 1.05 }}
                >
                  Bimlendu Shekhar
                </span>
                <span
                  className="font-bold tracking-tight whitespace-nowrap"
                  style={{ color: theme === 'dark' ? '#E2E8F0' : '#0f172a', fontSize: '1.12rem', lineHeight: 1.05 }}
                >
                  Bajpayee
                </span>
                <span
                  className="mt-1 flex items-center gap-1.5 text-[8.5px] font-medium uppercase tracking-[0.2em] whitespace-nowrap"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span>Product</span>
                  <span style={{ color: 'var(--accent)' }}>×</span>
                  <span>Experience</span>
                  <span style={{ color: 'var(--accent)' }}>×</span>
                  <span>Design</span>
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  style={({ isActive }) => ({
                    color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                  })}
                  className="relative px-4 py-2 text-sm font-medium tracking-tight transition-colors rounded-lg hover:text-[var(--text-primary)]"
                >
                  {({ isActive }) => (
                    <>
                      <span className="relative z-10">{link.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="activeNavPill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-lg border"
                          style={{
                            background: 'var(--accent-soft)',
                            borderColor: 'var(--accent-border)',
                          }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center space-x-2.5">
              {/* Theme Toggle */}
              <motion.button
                onClick={toggleTheme}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                className="hidden sm:flex p-2 rounded-lg border transition-colors"
                style={{
                  background: 'var(--bg-secondary)',
                  borderColor: 'var(--border-dark)',
                  color: 'var(--text-secondary)',
                }}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                <AnimatePresence mode="wait">
                  {theme === 'dark' ? (
                    <motion.div
                      key="sun"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Sun className="w-4 h-4" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="moon"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Moon className="w-4 h-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              <motion.a
                href={resumePdf}
                download="Bimlendu_Shekhar_Bajpayee_Resume.pdf"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: 'var(--cta-bg)',
                  color: 'var(--cta-text)',
                }}
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </motion.a>

              {/* Social icons */}
              <motion.a
                href="https://www.linkedin.com/in/bimlendushekharbajpayee"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="hidden sm:flex p-2 rounded-lg transition-all"
                style={{ color: 'var(--text-muted)' }}
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </motion.a>
              <motion.a
                href="https://www.behance.net/shekharb"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="hidden sm:flex p-2 rounded-lg transition-all"
                style={{ color: 'var(--text-muted)' }}
                aria-label="Behance"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.938 4.503c.702 0 1.34.06 1.92.188.577.13 1.07.33 1.485.61.41.28.733.65.96 1.12.225.47.34 1.05.34 1.73 0 .74-.17 1.36-.507 1.86-.338.5-.837.9-1.502 1.22.906.26 1.576.72 2.022 1.37.448.66.665 1.45.665 2.36 0 .75-.13 1.39-.41 1.93-.28.55-.67 1-1.16 1.35-.48.348-1.05.6-1.67.767-.61.165-1.252.254-1.91.254H0V4.51h6.938v-.007zM3.495 7.08v2.93h2.915c.47 0 .875-.114 1.205-.345.33-.23.49-.625.49-1.18 0-.58-.18-.99-.538-1.24-.357-.245-.864-.36-1.517-.36H3.495v.19zm0 5.17v3.34h3.08c.24 0 .478-.03.715-.076.24-.05.45-.13.64-.26.19-.13.34-.308.44-.535.10-.23.16-.52.16-.885 0-.708-.23-1.21-.69-1.508-.46-.3-1.054-.45-1.782-.45H3.496l-.001-.026zm13.31-1.78c.4.448.6 1.12.6 2.01 0 .08-.01.19-.02.35-.01.16-.02.295-.03.42h-5.44c.05.88.33 1.48.81 1.81.48.33 1.04.49 1.67.49.65 0 1.14-.13 1.58-.39.44-.26.75-.5.93-.74h2.05c-.35.97-.91 1.71-1.69 2.23-.78.52-1.73.78-2.85.78-.78 0-1.47-.12-2.07-.36-.6-.24-1.1-.58-1.5-1-.4-.43-.7-.94-.92-1.54-.22-.6-.33-1.26-.33-1.98 0-.7.11-1.35.32-1.96.21-.61.52-1.13.94-1.57.4-.44.9-.79 1.48-1.03.58-.24 1.24-.36 1.98-.36.85 0 1.54.16 2.09.46.54.3.98.69 1.31 1.17l.01.02zm-3.84.72c-.36.33-.58.82-.66 1.47h3.45c-.08-.65-.3-1.14-.66-1.47-.36-.33-.82-.5-1.38-.5-.56 0-1.02.17-1.38.5h.03zM13.4 2.5h5.9v1.6h-5.9V2.5z"/>
                </svg>
              </motion.a>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg transition-all"
                style={{ color: 'var(--text-secondary)' }}
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {isMobileMenuOpen ? (
                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <X className="w-6 h-6" />
                    </motion.div>
                  ) : (
                    <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Menu className="w-6 h-6" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden backdrop-blur-xl border-t"
              style={{
                background: theme === 'dark' ? 'rgba(18, 21, 28, 0.97)' : 'rgba(255, 255, 255, 0.97)',
                borderColor: 'var(--border-dark)',
              }}
            >
              <div className="px-4 py-6 space-y-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setIsMobileMenuOpen(false)}
                      style={({ isActive }) => ({
                        color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
                        background: isActive ? 'var(--accent-soft)' : 'transparent',
                        border: isActive ? '1px solid var(--accent-border)' : '1px solid transparent',
                      })}
                      className="block w-full px-4 py-3 rounded-lg text-base font-medium transition-all"
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
                <div className="pt-4 space-y-3">
                  {/* Theme Toggle for Mobile */}
                  <button
                    onClick={toggleTheme}
                    className="flex items-center justify-center space-x-2 w-full px-4 py-3 rounded-lg font-medium border transition-all"
                    style={{
                      background: 'var(--bg-secondary)',
                      borderColor: 'var(--border-dark)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    <span>Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode</span>
                  </button>

                  <a
                    href={resumePdf}
                    download="Bimlendu_Shekhar_Bajpayee_Resume.pdf"
                    className="flex items-center justify-center space-x-2 w-full px-4 py-3 rounded-lg font-medium"
                    style={{
                      background: 'var(--cta-bg)',
                      color: 'var(--cta-text)',
                    }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                  </a>
                  <div className="flex justify-center space-x-6 pt-2">
                    <a href="https://www.linkedin.com/in/bimlendushekharbajpayee" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors" style={{ color: 'var(--text-muted)' }}>LinkedIn</a>
                    <a href="https://www.behance.net/shekharb" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors" style={{ color: 'var(--text-muted)' }}>Behance</a>
                    <a href="https://twitter.com/shekharbaj" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors" style={{ color: 'var(--text-muted)' }}>Twitter</a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </nav>
      </motion.header>
    </>
  );
}