import Link from "next/link";

export const metadata = {
  title: "About — Buffalo Historic Homes",
  description:
    "About the Buffalo Historic Homes community archive — our mission, how to submit a property, and how to get involved.",
};

export default function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#1a1a1a] text-white py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-[10px] tracking-[0.3em] uppercase text-[#b8860b] mb-3">
            About
          </div>
          <h1
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{ fontFamily: "Georgia, serif" }}
          >
            About This Archive
          </h1>
          <p className="text-gray-300 text-lg max-w-xl">
            A community project to document and celebrate Buffalo&apos;s
            extraordinary architectural heritage.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-[10px] tracking-[0.25em] uppercase text-[#b8860b] mb-3">
          Our Mission
        </div>
        <h2
          className="text-2xl md:text-3xl font-bold mb-8"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Preserving Buffalo&apos;s Built Heritage
        </h2>

        <div className="prose-editorial space-y-5">
          <p>
            Buffalo, New York possesses one of the most remarkable concentrations
            of historic architecture in North America. From Frank Lloyd
            Wright&apos;s Prairie masterpiece at the Darwin Martin House to Louis
            Sullivan&apos;s proto-skyscraper at the Guaranty Building; from H.H.
            Richardson&apos;s monumental asylum to block after block of
            Victorian-era homes in Allentown and Elmwood Village — the built
            environment of Buffalo tells the story of American architecture and
            American ambition across more than a century and a half.
          </p>
          <p>
            This archive exists to document that heritage. We photograph, research,
            and record Buffalo&apos;s historic homes and buildings — not as a
            commercial service, but as a community resource. Our goal is simple:
            to ensure that the stories behind these buildings are not lost, and
            that the people who care for them today understand what they&apos;re
            stewarding.
          </p>
          <p>
            We are not affiliated with any contractor, real estate company, or
            municipal agency. We have no commercial interest in the properties we
            document. This is a labor of love for Buffalo&apos;s architectural
            heritage.
          </p>
        </div>
      </section>

      {/* What We Document */}
      <section className="bg-white border-y border-[#e8e3da] py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#b8860b] mb-3">
            The Archive
          </div>
          <h2
            className="text-2xl font-bold mb-8"
            style={{ fontFamily: "Georgia, serif" }}
          >
            What We Document
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: "Addresses & History",
                description:
                  "Every property in the archive includes a full address, construction date, and historical context situating the building in Buffalo's development.",
              },
              {
                title: "Architectural Style & Pedigree",
                description:
                  "We document architectural styles, original architects (where known), original owners and developers, and the design traditions each building represents.",
              },
              {
                title: "Historic Designations",
                description:
                  "We track local, state, and national historic landmark designations — National Register listings, local landmarks, and historic district membership.",
              },
              {
                title: "Work History",
                description:
                  "Over time, we hope to build records of the tradespeople, contractors, and craftspeople who have maintained these buildings — a living record of stewardship.",
              },
              {
                title: "Photographs",
                description:
                  "Current exterior photography documents the present state of each property. We also seek historical photographs to show how buildings have changed over time.",
              },
              {
                title: "Architectural Details",
                description:
                  "We catalog notable architectural features — distinctive ornament, materials, construction techniques — that define each building's character.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border border-[#e8e3da] p-5"
              >
                <div
                  className="font-bold text-[#1a1a1a] mb-2"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  {item.title}
                </div>
                <p className="text-sm text-[#2a2a2a] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit a Property */}
      <section
        id="submit"
        className="max-w-3xl mx-auto px-4 sm:px-6 py-16"
      >
        <div className="text-[10px] tracking-[0.25em] uppercase text-[#b8860b] mb-3">
          Get Involved
        </div>
        <h2
          className="text-2xl md:text-3xl font-bold mb-6"
          style={{ fontFamily: "Georgia, serif" }}
        >
          Submit a Property
        </h2>

        <p className="text-[#2a2a2a] leading-relaxed mb-6">
          The archive grows through community contributions. If you own or work
          on a historic Buffalo home — or if you simply know of a building that
          deserves documentation — we want to hear from you.
        </p>

        <div className="bg-[#faf8f4] border border-[#e8e3da] p-6 mb-8">
          <div
            className="font-bold mb-4"
            style={{ fontFamily: "Georgia, serif" }}
          >
            What to Include
          </div>
          <ul className="space-y-3 text-sm text-[#2a2a2a]">
            {[
              "Full street address",
              "Approximate construction date (if known)",
              "Architect or builder (if known)",
              "Original owner or developer (if known)",
              "Any historic designations (local landmark, National Register, etc.)",
              "Photographs of the exterior (current or historical)",
              "Any documents, deeds, permits, or records you have access to",
              "A brief description of the building's history and significance",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-[#b8860b] flex-shrink-0 mt-0.5">◆</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#1a1a1a] text-white p-6">
          <div
            className="font-bold text-lg mb-2"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Contact Us
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Send submissions, questions, or historical materials to:
          </p>
          <a
            href="mailto:hello@buffalohistorichomes.com"
            className="text-[#b8860b] hover:text-[#d4a017] transition-colors font-medium"
          >
            hello@buffalohistorichomes.com
          </a>
          <p className="text-gray-400 text-xs mt-4 leading-relaxed">
            We review all submissions and will follow up within a few weeks.
            There is no fee to be included in the archive. We&apos;re a
            volunteer community project, not a commercial service.
          </p>
        </div>
      </section>

      {/* Work History CTA */}
      <section className="border-t border-[#e8e3da] bg-white py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-[10px] tracking-[0.25em] uppercase text-[#b8860b] mb-3">
            For Tradespeople
          </div>
          <h2
            className="text-2xl font-bold mb-4"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Document Your Work on Historic Properties
          </h2>
          <p className="text-[#2a2a2a] leading-relaxed mb-6">
            If you&apos;re a contractor, mason, painter, roofer, or other
            tradesperson who has worked on a historic Buffalo home, consider
            submitting a work history record to the archive. This creates a
            permanent record of the stewardship these buildings receive — and
            helps future owners and preservationists understand the work
            that&apos;s been done.
          </p>
          <p className="text-sm text-[#6b6560] mb-6">
            Work history records are verified before being published. We
            document the nature of the work, the year it was performed, and
            the contractor involved. No pricing or proprietary information is
            included.
          </p>
          <a
            href="mailto:hello@buffalohistorichomes.com?subject=Work History Submission"
            className="inline-block bg-[#b8860b] text-white text-xs tracking-widest uppercase px-6 py-3 hover:bg-[#d4a017] transition-colors"
          >
            Submit Work History
          </a>
        </div>
      </section>

      {/* Browse Properties CTA */}
      <section className="bg-[#1a1a1a] text-white py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2
            className="text-2xl md:text-3xl font-bold mb-5"
            style={{ fontFamily: "Georgia, serif" }}
          >
            Explore the Archive
          </h2>
          <p className="text-gray-300 mb-8">
            Browse properties by neighborhood, or explore individual landmarks
            in depth.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/neighborhoods"
              className="inline-block bg-[#b8860b] text-white text-xs tracking-widest uppercase px-6 py-3 hover:bg-[#d4a017] transition-colors"
            >
              Browse Neighborhoods
            </Link>
            <Link
              href="/"
              className="inline-block border border-white text-white text-xs tracking-widest uppercase px-6 py-3 hover:bg-white hover:text-[#1a1a1a] transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
