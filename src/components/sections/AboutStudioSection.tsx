import AboutStudioPhoto from "./AboutStudioPhoto";

const ABOUT_PHOTO = {
  src: `/image/${encodeURIComponent("Modern Architect’s Studio at Dusk.png")}`,
  alt: "An architectural studio at dusk",
};

const STUDIO_METRICS = [
  { value: "100%", label: "Site-tailored plans" },
  { value: "Homes + places", label: "Residential & commercial" },
  { value: "Local", label: "Janakpur & Tarai" },
];

export default function AboutStudioSection() {
  return (
    <section
      id="about"
      className="bg-[#F3F0EA] px-6 py-24 text-[#16181A] sm:px-10 sm:py-28 lg:px-16"
      aria-labelledby="about-studio-title"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <figure>
          <div className="border border-[#16181A]/20 p-2">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#E1DCD3]">
              <AboutStudioPhoto
                src={ABOUT_PHOTO.src}
                alt={ABOUT_PHOTO.alt}
              />
            </div>
          </div>
          <figcaption className="mt-4 text-[10px] font-medium uppercase tracking-[0.16em] text-[#4A4D52]">
            Janakpurdham &amp; Tarai Region
          </figcaption>
        </figure>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A65D3B]">
            About Us
          </p>
          <h2
            id="about-studio-title"
            className="mt-5 max-w-xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl"
          >
            Grounded architecture built for real families and growing towns.
          </h2>
          <div className="mt-6 max-w-xl space-y-4 text-sm leading-7 text-[#4A4D52]">
            <p>
              Every project starts with the plot: its dimensions, light,
              access, and intended use. We shape practical plans around the
              land and the people who will live or work there.
            </p>
            <p>
              From structural precision to residential and market
              construction, we coordinate local execution across Janakpur and
              the Tarai—with clear decisions from first plan to finish.
            </p>
          </div>

          <dl className="mt-9 grid grid-cols-3 border-t border-[#16181A]/15 pt-5">
            {STUDIO_METRICS.map((metric, index) => (
              <div
                key={metric.label}
                className={`pr-3 ${index > 0 ? "border-l border-[#16181A]/15 pl-3 sm:pl-5" : ""}`}
              >
                <dt className="text-sm font-semibold leading-5 tracking-[-0.02em] text-[#16181A] sm:text-base">
                  {metric.value}
                </dt>
                <dd className="mt-2 text-[10px] leading-4 text-[#4A4D52] sm:text-xs">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
