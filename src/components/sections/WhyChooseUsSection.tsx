const PRACTICE_PILLARS = [
  {
    number: "01",
    title: "Plot-Specific Planning",
    description:
      "Layouts shaped by exact land dimensions, sunlight, ventilation, and practical Vastu considerations.",
  },
  {
    number: "02",
    title: "Local Market & Site Mastery",
    description:
      "Hands-on understanding of tight market plots, open residential lands, and commercial frontages.",
  },
  {
    number: "03",
    title: "Clear Cost & Material Guidance",
    description:
      "Straightforward structural estimates and practical material choices, discussed before work begins.",
  },
  {
    number: "04",
    title: "Design to Finishing Support",
    description:
      "Coordination from 2D and 3D drawings through woodwork, lighting, and final handover.",
  },
] as const;

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="bg-[#E6E1D8] px-6 py-24 text-[#16181A] sm:px-10 sm:py-28 lg:px-16"
      aria-labelledby="why-choose-us-title"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A65D3B]">
            Why Choose Us
          </p>
          <h2
            id="why-choose-us-title"
            className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl"
          >
            Thoughtful planning before the first brick is laid.
          </h2>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {PRACTICE_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="min-h-56 border border-[#16181A]/12 p-5 sm:p-6"
            >
              <p className="text-xs font-medium tracking-[0.14em] text-[#A65D3B]">
                {pillar.number}
              </p>
              <h3 className="mt-8 text-base font-semibold leading-snug tracking-[-0.02em]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#4A4D52]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
