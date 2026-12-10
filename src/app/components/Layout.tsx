import { Outlet, useLocation } from 'react-router';
import { useEffect } from 'react';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { FloatingTalkButton } from './FloatingTalkButton';

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    document.title = 'Bimlendu Shekhar Bajpayee — Senior UX & Product Designer | HFI CUA™';
    document.body.style.fontFamily = '"DM Sans", "Inter", -apple-system, sans-serif';
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip antialiased transition-colors duration-300" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)', fontFamily: '"DM Sans", "Inter", sans-serif' }}>
      {/* Background decorative orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[150px]" style={{ background: 'var(--accent-gold)', opacity: 0.04 }} />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full blur-[150px]" style={{ background: 'var(--accent-gold-highlight)', opacity: 0.03 }} />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 dark:opacity-[0.025] light:opacity-[0.015]"
          style={{
            backgroundImage: 'linear-gradient(var(--accent-gold) 1px, transparent 1px), linear-gradient(90deg, var(--accent-gold) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <Navigation />

      <main id="main-content" className="relative" role="main">
        <Outlet />
      </main>

      <Footer />
      <FloatingTalkButton />
    </div>
  );
}