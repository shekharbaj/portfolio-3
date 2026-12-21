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
    document.title = 'Bimlendu Shekhar Bajpayee — Senior Lead UX Designer | AI & Design Systems';
    document.body.style.fontFamily = 'var(--font-sans)';
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div
      className="min-h-screen overflow-x-clip antialiased transition-colors duration-300"
      style={{
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-sans)',
      }}
    >
      {/* Subtle precision ambient grid */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-[160px]"
          style={{ background: 'var(--accent)', opacity: 0.08 }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(var(--text-muted) 1px, transparent 1px), linear-gradient(90deg, var(--text-muted) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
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
