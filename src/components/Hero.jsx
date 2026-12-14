import { Link, useLocation } from "react-router-dom";
import { HiOutlineArrowRight, HiOutlineSparkles } from "react-icons/hi";

export default function Hero() {
  const location = useLocation();

  const handleContactClick = (e) => {
    // Smooth scroll to contact if already on home; otherwise let router handle navigation
    if (location.pathname === "/") {
      e.preventDefault();
      const el = document.getElementById("contact");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleProjectsClick = (e) => {
    if (location.pathname === "/") {
      e.preventDefault();
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
    <section className="relative isolate flex w-full items-center overflow-hidden bg-[#171914] min-h-[88vh]">
      <img
        src="/assets/optimized/hero.jpg"
        alt="Modern living room designed by Elora Interiors"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#171914]/95 via-[#171914]/75 to-[#171914]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#171914]/60 via-transparent to-transparent" />
      <div className="hero-sunburst absolute -right-32 top-1/3 hidden h-[34rem] w-[34rem] rounded-full border border-[#ff6845]/40 md:block" />
      <div className="absolute right-[-7rem] top-[38%] hidden h-[22rem] w-[22rem] rounded-full bg-[#ff6845]/15 md:block" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pb-20 md:grid md:grid-cols-2 md:items-center md:gap-14 md:pt-32 md:pb-24">
        <div data-aos="fade-up" data-aos-delay="50" className="max-w-4xl space-y-7">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#d7f36a] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#202119] shadow-[0_8px_30px_rgba(215,243,106,0.2)]">
            Modern / Personal / Elora
          </span>

          <h1 className="max-w-4xl text-5xl leading-[0.9] font-black tracking-[-0.055em] text-white sm:text-7xl md:text-8xl lg:text-[6.8rem]">
            MAKE SPACE<br />
            FOR GOOD <span className="text-[#ff6845]">LIVING.</span>
          </h1>

          <p className="max-w-lg text-base leading-7 text-white/80 sm:text-lg">
            Thoughtful interiors, shaped around the way you live. Designed with intention. Made to feel like home.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/#projects"
              onClick={handleProjectsClick}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6845] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(255,104,69,0.28)] transition hover:-translate-y-1 hover:bg-[#f45632] w-full sm:w-auto"
            >
              View Projects
              <HiOutlineArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/#contact"
              onClick={handleContactClick}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-[#d7f36a] hover:text-[#d7f36a] w-full sm:w-auto"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
    <div className="overflow-hidden bg-[#d7f36a] py-3.5 text-[#202119]" aria-hidden="true">
      <div className="energy-marquee flex w-max items-center gap-7 whitespace-nowrap text-xs font-black uppercase tracking-[0.22em] sm:text-sm">
        {Array.from({ length: 4 }, (_, index) => (
          <span key={index} className="flex items-center gap-7">
            Good spaces. Good energy. Good living.
            <HiOutlineSparkles className="h-4 w-4 text-[#ff6845]" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
    </>
  );
}


