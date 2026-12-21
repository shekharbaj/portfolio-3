import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Work } from "./pages/Work";
import { Contact } from "./pages/Contact";
import { WorkDetail } from "./pages/WorkDetail";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4" style={{ color: 'var(--accent)', fontFamily: 'var(--font-display)' }}>404</h1>
        <p className="mb-8" style={{ color: 'var(--text-muted)' }}>Page not found</p>
        <a href="/" className="px-6 py-3 rounded-lg font-medium" style={{ background: 'var(--cta-bg)', color: 'var(--cta-text)' }}>
          Go Home
        </a>
      </div>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "work", Component: Work },
      { path: "work/:id", Component: WorkDetail },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);