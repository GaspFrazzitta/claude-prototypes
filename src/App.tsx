import { Routes, Route, Link, useLocation } from "react-router-dom";
import PracticeToTake from "@/screens/PracticeToTake";
import TestResults from "@/screens/TestResults";
import PrepMaterial from "@/screens/PrepMaterial";
import ComponentGallery from "@/ComponentGallery";

/**
 * Routes:
 *   /            → PracticeToTake
 *   /results     → TestResults
 *   /prep        → PrepMaterial
 *   /components  → ComponentGallery (dev-only, not part of the real app nav)
 *
 * The floating sidebar inside each screen (<SidebarNav>) is what links
 * "Practice test" <-> "Test results" <-> "Prep material" for real, via
 * react-router. This top strip is just a dev convenience for jumping to
 * the component gallery.
 */
function DevBar() {
  const location = useLocation();
  const isGallery = location.pathname === "/components";
  return (
    <div className="sticky top-0 z-10 flex justify-center gap-2 bg-[#101112] p-2">
      <Link
        to="/"
        className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
          !isGallery ? "bg-white text-[#101112]" : "text-white/70"
        }`}
      >
        App
      </Link>
      <Link
        to="/components"
        className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
          isGallery ? "bg-white text-[#101112]" : "text-white/70"
        }`}
      >
        Component gallery
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <div>
      <DevBar />
      <Routes>
        <Route path="/" element={<PracticeToTake />} />
        <Route path="/results" element={<TestResults />} />
        <Route path="/prep" element={<PrepMaterial />} />
        <Route path="/components" element={<ComponentGallery />} />
      </Routes>
    </div>
  );
}
