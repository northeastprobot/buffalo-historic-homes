import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getPropertyBySlug, properties } from "@/lib/properties";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const property = getPropertyBySlug(params.slug);
  if (!property) return { title: "Property Not Found" };
  return {
    title: `${property.address.split(",")[0]} — Buffalo Historic Homes`,
    description: property.description.substring(0, 160),
  };
}

export default function PropertyPage({ params }: Props) {
  const property = getPropertyBySlug(params.slug);
  if (!property) notFound();

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-[#e8e3da] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <nav className="flex items-center gap-2 text-xs text-[#6b6560]">
            <Link href="/" className="hover:text-[#b8860b] transition-colors">
              Home
            </Link>
            <span>›</span>
            <Link
              href="/neighborhoods"
              className="hover:text-[#b8860b] transition-colors"
            >
              Neighborhoods
            </Link>
            <span>›</span>
            <span className="text-[#1a1a1a]">
              {property.address.split(",")[0]}
            </span>
          </nav>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative w-full h-64 md:h-96 bg-[#1a1a1a] overflow-hidden">
        <Image
          src={property.featuredImage}
          alt={property.address}
          fill
          className="object-cover opacity-80"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a]/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 max-w-6xl mx-auto">
          <span className="inline-block bg-[#b8860b] text-white text-[9px] tracking-widest uppercase px-3 py-1 mb-3">
            {property.neighborhood}
          </span>
          <h1
            className="text-2xl md:text-4xl font-bold text-white"
            style={{ fontFamily: "Georgia, serif" }}
          >
            {property.address.split(",")[0]}
          </h1>
          <p className="text-white/70 text-sm mt-1">{property.address}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Sidebar */}
          <aside className="lg:col-span-1 order-2 lg:order-1">
            <div className="bg-white border border-[#e8e3da] p-6 sticky top-24">
              <div
                className="text-[10px] tracking-[0.2em] uppercase text-[#b8860b] mb-5 pb-3 border-b border-[#e8e3da]"
              >
                Property Details
              </div>
              <dl className="space-y-4">
                <div>
                  <dt className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-1">
                    Address
                  </dt>
                  <dd className="text-sm text-[#1a1a1a] font-medium">
                    {property.address}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-1">
                    Neighborhood
                  </dt>
                  <dd className="text-sm text-[#1a1a1a]">
                    {property.neighborhood}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-1">
                    Year Built
                  </dt>
                  <dd className="text-sm text-[#1a1a1a]">{property.yearBuilt}</dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-1">
                    Architectural Style
                  </dt>
                  <dd className="text-sm text-[#1a1a1a]">
                    {property.architecturalStyle}
                  </dd>
                </div>
                {property.architect && (
                  <div>
                    <dt className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-1">
                      Original Architect
                    </dt>
                    <dd className="text-sm text-[#1a1a1a] font-medium">
                      {property.architect}
                    </dd>
                  </div>
                )}
                {property.developer && (
                  <div>
                    <dt className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-1">
                      Original Owner / Developer
                    </dt>
                    <dd className="text-sm text-[#1a1a1a]">
                      {property.developer}
                    </dd>
                  </div>
                )}
                {property.historicDesignation && (
                  <div className="pt-2 border-t border-[#e8e3da]">
                    <dt className="text-[10px] tracking-widest uppercase text-[#6b6560] mb-2">
                      Historic Designation
                    </dt>
                    <dd className="text-sm text-[#1a1a1a] leading-relaxed">
                      {property.historicDesignation
                        .split(", ")
                        .map((d, i) => (
                          <span
                            key={i}
                            className="inline-block bg-[#faf8f4] border border-[#e8e3da] text-[#1a1a1a] text-[10px] tracking-wide px-2 py-1 mr-1 mb-1"
                          >
                            {d}
                          </span>
                        ))}
                    </dd>
                  </div>
                )}
              </dl>

              {/* Submit work history CTA */}
              <div className="mt-6 pt-5 border-t border-[#e8e3da]">
                <p className="text-xs text-[#6b6560] leading-relaxed">
                  Have you worked on this property? Help us document its history.
                </p>
                <Link
                  href="/about#submit"
                  className="inline-block mt-3 text-[10px] tracking-widest uppercase text-[#b8860b] border border-[#b8860b] px-4 py-2 hover:bg-[#b8860b] hover:text-white transition-colors"
                >
                  Submit Information
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            {/* Historical Description */}
            <section className="mb-10">
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#b8860b] mb-4">
                Historical Record
              </div>
              <div className="prose-editorial">
                {property.description.trim().split("\n\n").map((para, i) => (
                  <p key={i}>{para.trim()}</p>
                ))}
              </div>
            </section>

            {/* Architectural Details */}
            {property.architecturalDetails.length > 0 && (
              <section className="mb-10 bg-white border border-[#e8e3da] p-6">
                <div className="text-[10px] tracking-[0.2em] uppercase text-[#b8860b] mb-5 pb-3 border-b border-[#e8e3da]">
                  Architectural Details
                </div>
                <ul className="space-y-2">
                  {property.architecturalDetails.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#2a2a2a]">
                      <span className="text-[#b8860b] mt-0.5 flex-shrink-0">◆</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Work History */}
            <section className="mb-10">
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#b8860b] mb-4 pb-3 border-b border-[#e8e3da]">
                Work History
              </div>
              {property.workHistory.length === 0 ? (
                <div className="bg-[#faf8f4] border border-dashed border-[#e8e3da] p-6 text-center">
                  <p className="text-sm text-[#6b6560]">
                    No work history documented yet.
                  </p>
                  <p className="text-xs text-[#6b6560] mt-1">
                    Contractors, tradespeople, or owners who have worked on this
                    property can submit records to the archive.
                  </p>
                  <Link
                    href="/about#submit"
                    className="inline-block mt-4 text-[10px] tracking-widest uppercase text-[#b8860b] hover:underline underline-offset-4"
                  >
                    Submit Work History →
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {property.workHistory.map((entry, i) => (
                    <div
                      key={i}
                      className="border border-[#e8e3da] p-4 bg-white"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-sm text-[#1a1a1a]">
                          {entry.contractor}
                        </span>
                        <span className="text-xs text-[#6b6560]">
                          {entry.year}
                        </span>
                      </div>
                      <p className="text-sm text-[#2a2a2a]">{entry.work}</p>
                      {entry.verified && (
                        <span className="inline-block mt-2 text-[9px] tracking-widest uppercase bg-green-50 text-green-700 border border-green-200 px-2 py-0.5">
                          Verified
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>

      {/* More Properties */}
      <section className="border-t border-[#e8e3da] bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-[10px] tracking-[0.2em] uppercase text-[#b8860b] mb-6">
            More from the Archive
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {properties
              .filter((p) => p.slug !== property.slug)
              .slice(0, 3)
              .map((p) => (
                <Link
                  key={p.slug}
                  href={`/properties/${p.slug}`}
                  className="group card-hover border border-[#e8e3da] overflow-hidden"
                >
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={p.featuredImage}
                      alt={p.address}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-4 bg-white">
                    <div className="text-[9px] tracking-widest uppercase text-[#6b6560] mb-1">
                      {p.neighborhood} · {p.yearBuilt}
                    </div>
                    <div
                      className="text-sm font-bold text-[#1a1a1a] group-hover:text-[#b8860b] transition-colors"
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      {p.address.split(",")[0]}
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
