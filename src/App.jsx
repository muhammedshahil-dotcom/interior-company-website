import { useCallback, useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AuthModal from "./components/AuthModal";

function App() {
  const [authMode, setAuthMode] = useState("");
  const openAuth = useCallback((mode = "login") => setAuthMode(mode), []);
  const closeAuth = useCallback(() => setAuthMode(""), []);

  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
      anchorPlacement: "top-bottom",
    });
  }, []);

  return (
    <Router>
      <div className="w-full min-h-screen bg-[#f7f5ef] text-[#282820] overflow-x-hidden">
        <Navbar onOpenAuth={openAuth} />
        <Routes>
          <Route path="/" element={<Home onOpenAuth={openAuth} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
        {authMode && (
          <AuthModal mode={authMode} onClose={closeAuth} onModeChange={setAuthMode} />
        )}
      </div>
    </Router>
  );
}

export default App;

