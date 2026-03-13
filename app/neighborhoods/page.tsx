import Link from "next/link";
import Image from "next/image";
import { neighborhoods, properties } from "@/lib/properties";

export const metadata = {
  title: "Neighborhoods — Buffalo Historic Homes",
  description:
    "Explore Buffalo's historic neighborhoods and their architectural character — from Allentown's Victorian brownstones to Delaware Avenue's grand mansions.",
};

export default function NeighborhoodsPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-[#e8e3da] bg-[#1a1a1a] text-white py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#b8860b] mb-3">
            Archive
          </div>
          <h1
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Neighborhoods
          </h1>
          <p className="text-gray-300 text-lg max-w-xl">
            Buffalo&apos;s historic architecture is best understood
            neighborhood by neighborhood — each area tells a distinct chapter of
            the city&apos;s story.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-[#e8e3da] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5">
          <div className="flex flex-wrap gap-8 text-sm">
            <div>
              <span className="font-bold text-[#1a1a1a]">{properties.length}</span>
              <span className="text-[#6b6560] ml-1">Properties Documented</span>
            </div>
            <div>
              <span className="font-bold text-[#1a1a1a]">{neighborhoods.length}</span>
              <span className="text-[#6b6560] ml-1">Neighborhoods</span>
            </div>
            <div>
              <span className="text-[#6b6560]">
                Archive updated regularly as new properties are submitted
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Neighborhoods Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="space-y-16">
          {neighborhoods.map((neighborhood) => {
            const neighborhoodProperties = properties.filter(
              (p) => p.neighborhood === neighborhood.name
            );
            return (
              <section key={neighborhood.slug} id={neighborhood.slug}>
                {/* Neighborhood Header */}
                <div className="flex items-end justify-between mb-6 pb-4 border-b border-[#e8e3da]">
                  <div>
                    <div className="text-[10px] tracking-[0.25em] uppercase text-[#b8860b] mb-2">
                      {neighborhoodProperties.length}{" "}
                      {neighborhoodProperties.length === 1
                        ? "property"
                        : "properties"}{" "}
                      documented
                    </div>
                    <h2
                      className="text-2xl md:text-3xl font-bold text-[#1a1a1a]"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      {neighborhood.name}
                    </h2>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[#2a2a2a] leading-relaxed mb-8 max-w-3xl">
                  {neighborhood.description}
                </p>

                {/* Character Badge */}
                <div className="inline-block bg-[#faf8f4] border border-[#e8e3da] px-4 py-2 mb-8">
                  <span className="text-[9px] tracking-widest uppercase text-[#b8860b] mr-2">
                    Architectural character:
                  </span>
                  <span className="text-xs text-[#1a1a1a]">
                    {neighborhood.character}
                  </span>
                </div>

                {/* Properties */}
                {neighborhoodProperties.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {neighborhoodProperties.map((property) => (
                      <Link
                        key={property.slug}
                        href={`/properties/${property.slug}`}
                        className="group card-hover bg-white border border-[#e8e3da] overflow-hidden block"
                      >
                        <div className="relative h-44 overflow-hidden">
                          <Image
                            src={property.featuredImage}
                            alt={property.address}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        </div>
                        <div className="p-4">
                          <div className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-1">
                            {property.yearBuilt} · {property.architecturalStyle}
                          </div>
                          <h3
                            className="font-bold text-[#1a1a1a] group-hover:text-[#b8860b] transition-colors text-sm"
                            style={{ fontFamily: "Georgia, serif" }}
                          >
                            {property.address.split(",")[0]}
                          </h3>
                          {property.architect && (
                            <p className="text-xs text-[#b8860b] mt-1">
                              {property.architect}
                            </p>
                          )}
                          {property.historicDesignation && (
                            <p className="text-[10px] text-[#6b6560] mt-1 line-clamp-1">
                              {property.historicDesignation.split(",")[0]}
                            </p>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="border border-dashed border-[#e8e3da] p-8 text-center">
                    <p className="text-sm text-[#6b6560]">
                      No properties documented in this neighborhood yet.
                    </p>
                    <Link
                      href="/about#submit"
                      className="inline-block mt-3 text-xs tracking-widest uppercase text-[#b8860b] hover:underline underline-offset-4"
                    >
                      Submit a Property →
                    </Link>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <section className="bg-[#1a1a1a] text-white py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#b8860b] mb-4">
            Grow the Archive
          </div>
          <h2
            className="text-2xl md:text-3xl font-bold mb-5"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Know a Historic Buffalo Home?
          </h2>
          <p className="text-gray-300 leading-relaxed mb-8">
            Every neighborhood has hidden gems. If you own, live in, or know of
            a historic Buffalo home that deserves documentation, we want to hear
            from you.
          </p>
          <Link
            href="/about#submit"
            className="inline-block bg-[#b8860b] text-white text-xs tracking-widest uppercase px-8 py-3 hover:bg-[#d4a017] transition-colors"
          >
            Submit a Property
          </Link>
        </div>
      </section>
    </div>
  );
}
