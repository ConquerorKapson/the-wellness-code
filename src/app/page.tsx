import Link from "next/link";

const sections = [
  {
    title: "Green Plate Protocol",
    subtitle: "7-Day Vegetarian Meal Plan",
    description: "Millet-forward, low-glycemic Indian meals with office tiffin packing guides. Every meal is family-friendly and designed for sustained energy.",
    href: "/green-plate",
    icon: "🌿",
    tags: ["Millet-Forward", "No Refined Sugar", "Ancient Grains", "Timed Eating"],
    gradient: "from-[#1a3a2a] to-[#2d5a3d]",
  },
  {
    title: "Balanced Plate Protocol",
    subtitle: "7-Day Protein-Rich Meal Plan",
    description: "High-protein plan with eggs & chicken at dinner only, chai protocol, and 55-65g daily protein targets. Tuesday is fully vegetarian.",
    href: "/balanced-plate",
    icon: "🍽️",
    tags: ["55-65g Protein", "Non-Veg Dinner Only", "Chai Protocol", "Protein Mapped"],
    gradient: "from-[#1a2f23] to-[#2d5a3d]",
  },
  {
    title: "Dawn Healing Rituals",
    subtitle: "Morning & Night Wellness Practices",
    description: "Timed morning routine from 7:30 AM, pranayama, herbal medicine phases, night rituals, and daily monitoring protocols.",
    href: "/dawn-rituals",
    icon: "🌅",
    tags: ["Pranayama", "Herbal Phases", "Night Ritual", "Daily Monitoring"],
    gradient: "from-[#2d5a3d] to-[#1a2f23]",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen" style={{ fontFamily: "'Georgia', serif" }}>
      {/* Hero Header */}
      <header
        className="text-center py-16 px-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a3a2a 0%, #2d5a3d 50%, #1a3a2a 100%)" }}
      >
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 0%, transparent 50%), radial-gradient(circle at 80% 20%, white 0%, transparent 50%)" }} />
        <div className="relative z-10 max-w-2xl mx-auto">
          <p className="text-[11px] tracking-[4px] uppercase mb-3" style={{ color: "#a8c5a0" }}>
            Complete Wellness Protocol
          </p>
          <h1 className="text-4xl md:text-5xl font-normal mb-4" style={{ color: "#f5f0e8", letterSpacing: "1px" }}>
            The Wellness Code
          </h1>
          <p className="text-sm md:text-base italic" style={{ color: "#a8c5a0" }}>
            Ancient wisdom, modern lifestyle — your daily guide to vibrant health
          </p>
          <div className="mt-6 flex justify-center gap-6 flex-wrap">
            {["🌾 Ayurvedic", "🧘 Holistic", "🌿 Natural", "⏰ Timed"].map(tag => (
              <span key={tag} className="text-[11px] tracking-wide" style={{ color: "#c8dfc0" }}>{tag}</span>
            ))}
          </div>
        </div>
      </header>

      {/* Section Cards */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-1">
          {sections.map((section) => (
            <Link key={section.href} href={section.href} className="block group no-underline">
              <div
                className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-white/10"
                style={{ background: "white" }}
              >
                {/* Card Header */}
                <div
                  className={`bg-gradient-to-r ${section.gradient} p-6 md:p-8`}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <span className="text-3xl">{section.icon}</span>
                    <div>
                      <h2 className="text-xl md:text-2xl font-normal" style={{ color: "#f5f0e8" }}>
                        {section.title}
                      </h2>
                      <p className="text-xs italic mt-1" style={{ color: "#a8c5a0" }}>
                        {section.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3 flex-wrap mt-4">
                    {section.tags.map(tag => (
                      <span
                        key={tag}
                        className="text-[10px] tracking-wide px-3 py-1 rounded-full"
                        style={{ background: "rgba(255,255,255,0.1)", color: "#c8dfc0" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {/* Card Body */}
                <div className="p-6">
                  <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
                    {section.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-sm font-bold" style={{ color: "#2d5a3d" }}>
                    <span>Explore Protocol</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 px-4" style={{ borderTop: "1px solid #e8e0d4" }}>
        <p className="text-xs" style={{ color: "#999" }}>
          The Wellness Code — Built with ancient Ayurvedic principles for modern living
        </p>
        <p className="text-[10px] mt-2 italic" style={{ color: "#bbb" }}>
          This is a wellness support protocol — not a replacement for medical treatment. Consult your physician.
        </p>
      </footer>
    </main>
  );
}
