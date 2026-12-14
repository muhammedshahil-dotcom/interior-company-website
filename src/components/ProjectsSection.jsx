import { FaInstagram } from "react-icons/fa";

const projects = [
  { title: "Soft morning", category: "Bedroom", image: "/assets/optimized/projects/bedroom7.jpeg" },
  { title: "Quiet luxury", category: "Living room", image: "/assets/optimized/projects/livingroom4.jpg" },
  { title: "A warmer welcome", category: "Living room", image: "/assets/optimized/projects/livingroom3.jpg" },
  { title: "Made for gathering", category: "Kitchen", image: "/assets/optimized/projects/kitchen2.jpeg" },
  { title: "A little romance", category: "Bridal room", image: "/assets/optimized/projects/bridal3.jpeg" },
  { title: "Natural balance", category: "Bedroom", image: "/assets/optimized/projects/bedroom5.jpeg" },
];

function ProjectPhotoSet({ hidden = false }) {
  return (
    <div className="project-photo-set" aria-hidden={hidden}>
      {projects.map((project, idx) => (
        <img
          key={project.title}
          src={project.image}
          alt={hidden ? "" : `${project.category} interior`}
          loading="lazy"
          decoding="async"
          className={`project-loop-photo project-loop-photo--${idx % 3}`}
        />
      ))}
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="overflow-hidden bg-[#202119] py-20 sm:py-24">
      <div className="mx-auto mb-10 flex max-w-7xl flex-col gap-4 px-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#d7f36a]">Our projects</p>
          <h2 className="mt-3 text-4xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl">
            GOOD ROOMS.<br className="sm:hidden" /> GOOD FEELING.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-white/65 sm:pb-1" data-aos="fade-up">
          A little inspiration from the homes we've helped make personal.
        </p>
        <a
          href="https://www.instagram.com/elora.interiors_/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#d7f36a] transition hover:text-[#ff6845]"
        >
          <FaInstagram className="h-4 w-4" /> Follow @elora.interiors_
        </a>
      </div>

      <div className="project-loop" aria-label="A continuous loop of Elora Interiors project photos">
        <div className="project-loop-track">
          <ProjectPhotoSet />
          <ProjectPhotoSet hidden />
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-4 sm:mt-20 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center gap-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-white">Featured spaces</p>
          <div className="h-px flex-1 bg-white/15" />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#2b2d24] transition duration-300 hover:-translate-y-1 hover:border-[#d7f36a]/50 hover:shadow-[0_22px_50px_-30px_rgba(0,0,0,0.8)]"
              data-aos="fade-up"
              data-aos-delay={idx * 60}
            >
              <div className="relative h-56 overflow-hidden sm:h-64">
                <img
                  src={project.image}
                  alt={`${project.category} interior: ${project.title}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#d7f36a] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#202119]">
                  {project.category}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <h3 className="font-serif text-xl text-white">{project.title}</h3>
                <span className="text-xs font-bold tracking-[0.15em] text-[#ff6845]">0{idx + 1}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
