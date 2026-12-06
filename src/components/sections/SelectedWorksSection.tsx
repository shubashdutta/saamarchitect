import PortfolioImage from "./PortfolioImage";

type PortfolioItem = {
  src: string;
  alt: string;
  title: string;
  location: string;
  category: string;
};

const PORTFOLIO_ITEMS: readonly PortfolioItem[] = [
  {
    src: `/image/${encodeURIComponent("Neighborhood Construction Market Street.png")}`,
    alt: "A residence under construction along a neighborhood market street",
    title: "Market Street House",
    location: "Janakpur",
    category: "Residential",
  },
  {
    src: `/image/${encodeURIComponent("Sunlit Brick House Under Construction.png")}`,
    alt: "Sunlight across the brickwork of a house under construction",
    title: "Brick House",
    location: "Tarai",
    category: "Residential",
  },
  {
    src: `/image/${encodeURIComponent("Urban Construction Between Neighboring Buildings.png")}`,
    alt: "A residence taking shape between neighboring urban buildings",
    title: "Urban Infill Residence",
    location: "Janakpur",
    category: "Urban Infill",
  },
];

export default function SelectedWorksSection() {
  return (
    <section
      id="portfolio"
      className="bg-[#EAE7E1] px-6 py-24 text-[#141517] sm:px-10 sm:py-32 lg:px-16"
      aria-labelledby="selected-works-title"
    >
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#A45A3D]">
          Selected Works
        </p>
        <h2
          id="selected-works-title"
          className="mt-4 text-3xl font-medium tracking-[-0.035em] sm:text-4xl"
        >
          Built around real land.
        </h2>

        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-8">
          {PORTFOLIO_ITEMS.map((item) => (
            <article key={item.src} className="group min-w-0">
              <div className="relative aspect-[4/3] overflow-hidden border border-[#141517]/12 bg-[#E5E2DC]">
                <PortfolioImage src={item.src} alt={item.alt} />
              </div>
              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 className="text-base font-medium tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#141517]/65">{item.location}</p>
              </div>
              <p className="mt-2 text-[10px] uppercase tracking-[0.14em] text-[#A45A3D]">
                {item.category}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
