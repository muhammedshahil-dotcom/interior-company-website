import { Link } from "react-router-dom";

const categories = [
  {
    name: "Bedroom",
    image: "/assets/optimized/categories/bedroom.jpg",
    description: "Soft palettes, sculptural bedside lighting, and bespoke wardrobes tailored to your rituals.",
  },
  {
    name: "Living Room",
    image: "/assets/optimized/categories/living-room.jpg",
    description: "Layered seating, curated art, and lighting that sets the mood from sunrise to after-hours.",
  },
  {
    name: "Bridal Room",
    image: "/assets/optimized/categories/bridal-room.jpg",
    description: "Calm, elegant suites with romantic textures, concealed storage, and flattering lighting.",
  },
  {
    name: "Kitchen",
    image: "/assets/optimized/categories/kitchen.jpg",
    description: "Streamlined cabinetry, stone islands, and integrated appliances for effortless hosting.",
  },
];

export default function Categories() {
  return (
    <section id="categories" className="w-full bg-[#f7f5ef] py-20 sm:py-24">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 text-center" data-aos="fade-up">
          <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#f15b3a]">
            Your home, but make it you
          </p>
          <h2 className="text-4xl font-black tracking-tight text-[#202119] sm:text-6xl">
            WHAT'S YOUR <span className="text-[#f15b3a]">ROOM MOOD?</span>
          </h2>
          <p className="text-base leading-7 text-[#716e64] sm:max-w-3xl sm:mx-auto">
            From calm bedrooms to statement dining rooms, we tailor textures, light, and flow to the way you live.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category, idx) => (
            <Link
              key={category.name}
              to="/#projects"
              onClick={(event) => {
                event.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group overflow-hidden rounded-[1.4rem] border border-[#e9e4d9] bg-white shadow-[0_18px_48px_-38px_rgba(38,34,25,0.45)] transition duration-300 hover:-translate-y-2 hover:rotate-[0.5deg] hover:shadow-[0_24px_54px_-34px_rgba(38,34,25,0.4)] focus:outline-none focus:ring-2 focus:ring-[#f15b3a] focus:ring-offset-2"
              data-aos="zoom-in-up"
              data-aos-delay={idx * 70}
            >
              <div className="relative overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-56 w-full object-cover transition duration-700 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#d7f36a] text-sm font-black text-[#202119] shadow-sm transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                  0{idx + 1}
                </span>
              </div>
              <div className="space-y-2 px-5 pb-6 pt-4">
                <h3 className="font-serif text-2xl font-medium text-[#282820]">{category.name}</h3>
                <p className="text-sm leading-relaxed text-[#716e64]">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
