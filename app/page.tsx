import Link from "next/link";
import Image from "next/image";
import { properties, neighborhoods } from "@/lib/properties";

export default function HomePage() {
  const featured = properties.filter(p => p.featuredImage.includes("wikimedia")).slice(0, 6);
  const recent = properties.filter(p => p.featuredImage.includes("wikimedia")).slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[#1a1a1a] text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1600&q=80')",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-28 md:py-40">
          <div className="max-w-2xl">
            <div
              className="text-[10px] tracking-[0.3em] uppercase mb-6"
              style={{ color: "#b8860b" }}
            >
              Buffalo, New York
            </div>
            <h1
              className="text-4xl md:text-6xl font-bold leading-tight mb-6"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Buffalo&apos;s Architectural Heritage
            </h1>
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10">
              Documenting the homes that define our city.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/neighborhoods"
                className="inline-block bg-[#b8860b] text-white text-xs tracking-widest uppercase px-6 py-3 hover:bg-[#d4a017] transition-colors"
              >
                Explore Neighborhoods
              </Link>
              <Link
                href="/about"
                className="inline-block border border-white text-white text-xs tracking-widest uppercase px-6 py-3 hover:bg-white hover:text-[#1a1a1a] transition-colors"
              >
                About This Archive
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Divider quote */}
      <section className="border-y border-[#e8e3da] bg-white py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p
            className="text-base md:text-lg italic text-[#6b6560]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            &ldquo;Buffalo is the only American city with a complete set of major
            buildings by the four most important architects of the nineteenth
            century.&rdquo;
          </p>
          <p className="text-xs tracking-widest uppercase text-[#b8860b] mt-3">
            — Architectural Historian
          </p>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-[10px] tracking-[0.25em] uppercase text-[#b8860b] mb-2">
              Featured Properties
            </div>
            <h2
              className="text-2xl md:text-3xl font-bold"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Landmarks of the Archive
            </h2>
          </div>
          <Link
            href="/neighborhoods"
            className="hidden sm:inline-block text-xs tracking-widest uppercase text-[#b8860b] hover:underline underline-offset-4"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((property) => (
            <Link
              key={property.slug}
              href={`/properties/${property.slug}`}
              className="group card-hover bg-white border border-[#e8e3da] overflow-hidden block"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={property.featuredImage}
                  alt={property.address}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-[#b8860b] text-white text-[9px] tracking-widest uppercase px-2 py-1">
                    {property.neighborhood}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-1">
                  {property.yearBuilt} · {property.architecturalStyle}
                </div>
                <h3
                  className="font-bold text-[#1a1a1a] text-base leading-snug mb-1 group-hover:text-[#b8860b] transition-colors"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {property.address.split(",")[0]}
                </h3>
                <p className="text-xs text-[#6b6560]">{property.address}</p>
                {property.architect && (
                  <p className="text-xs text-[#b8860b] mt-2">
                    Arch: {property.architect}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Neighborhoods Strip */}
      <section className="bg-[#1a1a1a] text-white py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#b8860b] mb-2 text-center">
            Explore by Area
          </div>
          <h2
            className="text-2xl md:text-3xl font-bold text-center mb-10"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Buffalo&apos;s Historic Neighborhoods
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {neighborhoods.map((n) => {
              const count = properties.filter(
                (p) => p.neighborhood === n.name
              ).length;
              return (
                <Link
                  key={n.slug}
                  href={`/neighborhoods#${n.slug}`}
                  className="border border-white/20 p-5 hover:border-[#b8860b] hover:bg-white/5 transition-all group"
                >
                  <div className="text-xs tracking-widest uppercase text-[#b8860b] mb-1">
                    {count} {count === 1 ? "property" : "properties"}
                  </div>
                  <div
                    className="text-base font-bold group-hover:text-[#b8860b] transition-colors"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    {n.name}
                  </div>
                  <div className="text-xs text-white/60 mt-2 leading-relaxed line-clamp-2">
                    {n.description}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Additions */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-[10px] tracking-[0.25em] uppercase text-[#b8860b] mb-2">
          Recent Additions
        </div>
        <h2
          className="text-2xl md:text-3xl font-bold mb-10"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Newly Documented
        </h2>
        <div className="space-y-0 divide-y divide-[#e8e3da]">
          {recent.map((property) => (
            <Link
              key={property.slug}
              href={`/properties/${property.slug}`}
              className="group flex gap-5 py-6 hover:bg-white/60 -mx-3 px-3 rounded transition-colors"
            >
              <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden">
                <Image
                  src={property.featuredImage}
                  alt={property.address}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="96px"
                />
              </div>
              <div className="flex-1 min-w-0 py-1">
                <div className="text-[10px] tracking-widest uppercase text-[#b8860b] mb-1">
                  {property.neighborhood} · {property.yearBuilt}
                </div>
                <h3
                  className="font-bold text-[#1a1a1a] group-hover:text-[#b8860b] transition-colors mb-1"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {property.address.split(",")[0]}
                </h3>
                <p className="text-sm text-[#6b6560] line-clamp-2">
                  {property.description.split("\n")[0].substring(0, 120)}…
                </p>
              </div>
              <div className="hidden sm:flex items-center text-[#b8860b] text-lg flex-shrink-0">
                →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About / CTA */}
      <section className="bg-white border-y border-[#e8e3da]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#b8860b] mb-4">
            About This Project
          </div>
          <h2
            className="text-2xl md:text-3xl font-bold mb-6"
            style={{ fontFamily: "Georgia, serif" }}
          >
            A Living Archive
          </h2>
          <p className="text-base text-[#2a2a2a] leading-relaxed mb-4">
            This is a community archive documenting Buffalo&apos;s historic
            residential architecture. If you own or work on a historic Buffalo
            home, we&apos;d love to feature it.
          </p>
          <p className="text-sm text-[#6b6560] leading-relaxed mb-8">
            We document addresses, architectural styles, original architects and
            developers, historic designations, and the stories behind the
            structures. Every building has a history worth preserving.
          </p>
          <Link
            href="/about#submit"
            className="inline-block bg-[#1a1a1a] text-white text-xs tracking-widest uppercase px-8 py-3 hover:bg-[#b8860b] transition-colors"
          >
            Submit a Property
          </Link>
        </div>
      </section>
    </div>
  );
}
