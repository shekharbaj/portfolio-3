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
        <h1 className="text-6xl font-bold text-[#D68B42] mb-4">404</h1>
        <p className="mb-8" style={{ color: 'var(--text-muted)' }}>Page not found</p>
        <a href="/" className="px-6 py-3 bg-gradient-to-r from-[#D68B42] to-[#E6A664] text-black rounded-lg font-medium">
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