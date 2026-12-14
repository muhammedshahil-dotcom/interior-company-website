import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { useAuth } from "../context/useAuth";

const links = [
  { label: "Home", href: "/" },
  { label: "Categories", href: "/#categories" },
  { label: "Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar({ onOpenAuth }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 12);
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const navStyles =
    scrolled || menuOpen
      ? "bg-[#f7f5ef]/95 shadow-md backdrop-blur-xl border-b border-[#e8e3d8]"
      : "bg-[#f7f5ef] border-b border-[#e8e3d8]";

  // Scrolls to in-page sections when hash links are clicked; falls back to navigation for other routes.
  const handleAnchor = (href) => {
    setMenuOpen(false);
    if (href.includes("#")) {
      const id = href.split("#")[1];
      if (location.pathname !== "/") {
        navigate(href);
      } else {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navStyles}`}>
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-3 text-gray-900 group"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src="/assets/logo.jpg"
              alt="Elora Interiors logo"
              loading="eager"
              className="h-11 w-auto rounded-full object-cover"
            />
            <div className="leading-tight">
              <p className="text-[15px] sm:text-lg font-bold uppercase tracking-[0.28em] text-[#282820]">
                Elora
              </p>
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#777263]">Interiors</p>
            </div>
          </Link>

          <nav className="hidden lg:flex flex-1 items-center justify-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => handleAnchor(link.href)}
                className="text-sm font-medium text-gray-700 transition hover:text-[#92774f]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {!isAuthenticated ? (
              <>
                <button
                  type="button"
                  className="text-sm font-medium text-gray-700 hover:text-[#92774f] transition"
                  onClick={() => { setMenuOpen(false); onOpenAuth("login"); }}
                >
                  Login
                </button>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full bg-[#ff6845] px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#ed4f2b]"
                  onClick={() => { setMenuOpen(false); onOpenAuth("register"); }}
                >
                  Join
                </button>
              </>
            ) : (
              <>
                <span className="text-sm font-semibold text-gray-900">
                  Hi, {user?.name?.split(" ")[0] || "Guest"}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-full border border-[#ded9cd] px-3 py-2 text-xs font-semibold text-gray-700 transition hover:border-[#92774f] hover:text-[#65563c]"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          <button
            aria-label="Toggle navigation"
            className="lg:hidden text-gray-800 hover:text-[#92774f] transition"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <HiX className="h-7 w-7" /> : <HiOutlineMenuAlt3 className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden w-full bg-white shadow border-t border-gray-100">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-4 flex flex-col gap-3 pt-3">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => handleAnchor(link.href)}
                className="rounded-lg px-3 py-2 text-base font-medium text-gray-800 transition hover:bg-gray-50"
              >
                {link.label}
              </Link>
            ))}
            {!isAuthenticated ? (
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => { setMenuOpen(false); onOpenAuth("login"); }}
                  className="rounded-lg border border-[#ded9cd] px-3 py-3 text-sm font-semibold text-center text-gray-800 transition hover:border-[#92774f] hover:text-[#65563c]"
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => { setMenuOpen(false); onOpenAuth("register"); }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#292a22] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#706044]"
                >
                  Join
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMenuOpen(false);
                }}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#292a22] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#706044]"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
