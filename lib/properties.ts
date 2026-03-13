export interface WorkHistoryEntry {
  contractor: string
  work: string
  year: number
  verified: boolean
}

export interface Property {
  slug: string
  address: string
  neighborhood: string
  yearBuilt: number
  architecturalStyle: string
  architect?: string
  developer?: string
  historicDesignation?: string
  description: string
  architecturalDetails: string[]
  featuredImage: string
  images: string[]
  workHistory: WorkHistoryEntry[]
}

export const properties: Property[] = [
  {
    slug: "darwin-martin-house",
    address: "125 Jewett Pkwy, Buffalo, NY 14214",
    neighborhood: "North Buffalo",
    yearBuilt: 1905,
    architecturalStyle: "Prairie Style",
    architect: "Frank Lloyd Wright",
    developer: "Darwin D. Martin",
    historicDesignation: "National Historic Landmark, National Register of Historic Places",
    description: `The Darwin Martin House is widely considered Frank Lloyd Wright's most important early residential commission and one of the finest examples of Prairie Style architecture in existence. Commissioned by Darwin D. Martin, a successful executive at the Larkin Soap Company, the complex was designed between 1903 and 1905 and represents a turning point in Wright's career and in American residential architecture.

The property is not a single building but an interconnected complex of six structures: the main house, a pergola, a conservatory, a carriage house and stable, a gardener's cottage, and the smaller Barton House built for Martin's sister and brother-in-law. Together, these buildings demonstrate Wright's concept of "organic architecture" — the idea that a building should grow naturally from its environment and serve the needs of those who inhabit it.

The main house features Wright's signature horizontal emphasis, with low-pitched rooflines, wide overhanging eaves, and bands of art glass windows that blur the boundary between interior and exterior. The famous "Tree of Life" art glass windows, with their intricate geometric patterns derived from the sumac plant, are considered masterworks of decorative glass design.

After decades of neglect — including the demolition of the pergola, conservatory, and carriage house in the 1960s — a major restoration effort began in 2002. The Martin House Restoration Corporation undertook one of the most ambitious historic preservation projects in American history, meticulously reconstructing lost structures based on Wright's original drawings. Today the complex is fully restored and operates as a museum and cultural center, welcoming visitors from around the world.`,
    architecturalDetails: [
      "Prairie Style horizontal emphasis with low-pitched hipped roofs",
      "Distinctive 'Tree of Life' art glass windows throughout",
      "Open floor plan organized around a central hearth",
      "Integration of interior and exterior spaces",
      "Complex of six interconnected structures across the property",
      "Original Roman brick in warm earth tones",
      "Wisteria pergola connecting main house to conservatory (reconstructed)",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Darwin_D._Martin_House.jpg",
    images: [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
    ],
    workHistory: [],
  },
  {
    slug: "guaranty-building",
    address: "28 Church St, Buffalo, NY 14202",
    neighborhood: "Delaware Avenue",
    yearBuilt: 1896,
    architecturalStyle: "Chicago School / Proto-Skyscraper",
    architect: "Louis Sullivan (with Dankmar Adler)",
    developer: "Hascal L. Taylor",
    historicDesignation: "National Historic Landmark, National Register of Historic Places",
    description: `The Guaranty Building — originally known as the Prudential Building — stands as one of the most significant commercial structures in American architectural history. Designed by the legendary partnership of Louis Sullivan and Dankmar Adler and completed in 1896, it represents a pivotal moment in the development of the modern skyscraper and is considered among the purest expressions of Sullivan's architectural philosophy.

At thirteen stories, the Guaranty was among the tallest buildings in Buffalo when completed, and it demonstrated Sullivan's famous dictum that "form ever follows function." The building's steel skeleton is expressed honestly on its exterior, with vertical piers rising uninterrupted from base to cornice to emphasize the building's height and structural logic. This approach — treating a tall building as a unified organism rather than a stack of classical floors — was revolutionary.

What makes the Guaranty truly extraordinary is Sullivan's ornamental genius. Every surface not defined by structural necessity is covered in intricate terracotta ornament of Sullivan's own design — flowing, organic patterns inspired by natural forms that seem to grow from the building's surface. The building is covered in a rich reddish-brown terracotta glaze that catches light differently throughout the day.

The building suffered years of neglect in the mid-twentieth century but was rescued through preservation efforts in the 1970s. Today it has been meticulously restored and houses law offices and commercial tenants. The ground floor and lobby, with its spectacular ornamental ironwork and art glass, can be visited and offer one of the great interior architectural experiences in upstate New York.`,
    architecturalDetails: [
      "Thirteen-story steel-frame construction expressed on the exterior",
      "Tripartite facade division: base, shaft, and ornamental attic cornice",
      "Elaborate terracotta ornament covering non-structural surfaces",
      "Circular windows in the uppermost story forming a decorative frieze",
      "Original ornamental ironwork and art glass in the lobby",
      "Reddish-brown terracotta glaze with organic botanical motifs",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/1/13/Guaranty_Building%2C_Buffalo.jpg",
    images: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
      "https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200&q=80",
    ],
    workHistory: [],
  },
  {
    slug: "richardson-olmsted-complex",
    address: "400 Forest Ave, Buffalo, NY 14213",
    neighborhood: "Elmwood Village",
    yearBuilt: 1880,
    architecturalStyle: "Richardsonian Romanesque",
    architect: "Henry Hobson Richardson",
    developer: "Buffalo State Asylum for the Insane",
    historicDesignation: "National Historic Landmark, National Register of Historic Places",
    description: `The Richardson Olmsted Complex — originally built as the Buffalo State Asylum for the Insane — represents one of the great collaborative achievements of nineteenth-century American design. Conceived by two of the era's most influential designers, architect Henry Hobson Richardson and landscape architect Frederick Law Olmsted, the complex was designed under the humanitarian philosophy of Dr. Thomas Story Kirkbride, who believed that beautiful surroundings and dignified architecture could aid in the treatment and recovery of the mentally ill.

Richardson's design, begun in 1870 and constructed through the 1880s, established many of the hallmarks of what would become known as Richardsonian Romanesque: massive rough-cut stone walls, round-arched openings, bold towers, and deeply carved decorative details that convey a sense of permanence and strength. The main building's dramatic silhouette — with its central administration tower flanked by symmetrical wings that step down in height — became one of the most recognized profiles in Buffalo's skyline.

Olmsted's landscape design, created in collaboration with his partner Calvert Vaux, provided sweeping pastoral grounds that complemented Richardson's monumental architecture. Rolling lawns, curvilinear paths, and carefully placed plantings created an environment meant to be therapeutic in itself.

After the facility closed in 1974, the buildings fell into serious disrepair. A major rehabilitation project, completed in 2017, converted the main building into the Hotel Henry, a boutique hotel operated under the Richardson Hotel brand. The project won numerous preservation awards for its sensitive adaptation of this extraordinary landmark.`,
    architecturalDetails: [
      "Massive rough-hewn Medina sandstone construction",
      "Richardsonian Romanesque round arches and deeply recessed openings",
      "Central administration tower rising 185 feet",
      "Symmetrical Kirkbride-plan wings stepping down from center",
      "Polychrome slate roofing with decorative ridge work",
      "Olmsted-designed therapeutic landscape grounds",
      "Bold corbeled cornices and carved stone foliate details",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/e/e7/North_Wing%2C_Old_Buffalo_State_Hospital%2C_Richardson_Olmsted_Complex%2C_Forest%2C_Buffalo%2C_NY_-_52596003660.jpg",
    images: [
      "https://images.unsplash.com/photo-1464146072230-91cabc968266?w=1200&q=80",
      "https://images.unsplash.com/photo-1605146769289-a3b5a0e7c9f3?w=1200&q=80",
    ],
    workHistory: [],
  },
  {
    slug: "clement-house",
    address: "184 Ashland Ave, Buffalo, NY 14222",
    neighborhood: "Elmwood Village",
    yearBuilt: 1892,
    architecturalStyle: "Queen Anne Victorian",
    architect: "Unknown",
    developer: "George Clement",
    historicDesignation: "Buffalo Local Landmark, Elmwood-Mariner Historic District",
    description: `The Clement House at 184 Ashland Avenue exemplifies the exuberant Queen Anne Victorian style that defined Elmwood Village's residential character in the boom years of the 1880s and 1890s. Built for George Clement, a prosperous Buffalo merchant, in 1892, the house reflects the aspirations of Buffalo's growing professional class during the city's peak industrial prosperity.

The house is a quintessential late Victorian composition, featuring an asymmetrical facade with a prominent corner tower capped by a conical roof, decorative fish-scale and patterned wood shingles in the gable ends, and a wraparound porch with turned spindles and decorative brackets. Original stained glass transoms survive above the main entrance and principal windows, casting warm colored light into the interior.

Elmwood Village developed primarily during the 1880s through early 1900s as Buffalo's street railway system expanded, making the area accessible to middle and upper-middle-class families who worked downtown but sought roomier suburban settings. The neighborhood filled rapidly with homes in the popular styles of the day — Queen Anne, Shingle Style, Foursquare, and early Colonial Revival — creating the cohesive architectural character that the neighborhood retains today.

The Clement House has been continuously occupied and has seen thoughtful stewardship by successive owners, who have maintained its original exterior character while updating systems. The original wraparound porch was restored in the 1990s after decades of weathering, and the home remains one of the finest intact examples of Queen Anne residential architecture in the Elmwood-Mariner Historic District.`,
    architecturalDetails: [
      "Asymmetrical Queen Anne massing with prominent corner tower",
      "Conical tower roof with decorative fish-scale shingles",
      "Wraparound front porch with turned spindles and decorative brackets",
      "Mixed shingle patterns in gable ends: fish-scale and staggered cut",
      "Original stained glass transoms at entry and principal windows",
      "Decorative wood corbels and vergeboard trim",
      "Clapboard siding with contrasting shingle belt courses",
    ],
    featuredImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1200&q=80",
    ],
    workHistory: [],
  },
  {
    slug: "twentieth-century-club",
    address: "595 Delaware Ave, Buffalo, NY 14202",
    neighborhood: "Delaware Avenue",
    yearBuilt: 1894,
    architecturalStyle: "Neoclassical / Beaux-Arts",
    architect: "Green & Wicks",
    developer: "The Twentieth Century Club",
    historicDesignation: "National Register of Historic Places, Delaware Avenue Historic District",
    description: `The Twentieth Century Club at 595 Delaware Avenue stands as one of the finest examples of Beaux-Arts civic architecture on Buffalo's grand Delaware Avenue corridor. Designed by the prominent Buffalo firm of Green & Wicks and completed in 1894, the clubhouse was built to serve one of Buffalo's most distinguished women's organizations, founded in 1894 to advance the intellectual and cultural life of the city's women.

The architects — Edward Brodhead Green and William Sidney Wicks — were at the height of their powers when they received this commission, and the result is a confident exercise in the classical language that would dominate American institutional architecture through the early twentieth century. The facade is composed in the grand Beaux-Arts manner, with a rusticated limestone base supporting engaged Ionic columns and pilasters at the piano nobile level, topped by a richly detailed entablature and cornice.

The building's interior is equally distinguished. The main ballroom, with its barrel-vaulted ceiling, decorative plasterwork, and original chandeliers, has hosted generations of Buffalo's cultural and intellectual life. The library and reading rooms retain their original millwork and built-in shelving.

Delaware Avenue in the 1890s was at the peak of its glory as Buffalo's most fashionable residential and institutional address. Lined with the mansions of Buffalo's industrial elite and punctuated by civic institutions like the Twentieth Century Club, it presented one of the finest streetscapes in America. The Club building has been carefully maintained and continues to operate as a private club, preserving its role as an anchor of this historic corridor.`,
    architecturalDetails: [
      "Beaux-Arts classical facade with Ionic engaged columns",
      "Rusticated limestone base with smooth ashlar upper floors",
      "Projecting central pavilion with pedimented entry",
      "Barrel-vaulted main ballroom with decorative plasterwork",
      "Original ornamental ironwork fence and gate",
      "Formal symmetrical composition with balanced fenestration",
      "Elaborate carved stone entablature and decorative cornice",
    ],
    featuredImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&q=80",
    ],
    workHistory: [],
  },
  {
    slug: "brewster-house-allentown",
    address: "29 Johnson Park, Buffalo, NY 14201",
    neighborhood: "Allentown",
    yearBuilt: 1868,
    architecturalStyle: "Italianate Brownstone",
    architect: "Unknown",
    developer: "William Brewster",
    historicDesignation: "National Register of Historic Places, Allentown Historic District",
    description: `The Brewster House at 29 Johnson Park is among the most distinguished surviving examples of Italianate brownstone architecture in Buffalo's Allentown neighborhood, which holds the distinction of being one of the largest contiguous urban historic districts in New York State. Built in 1868 for William Brewster, a prominent Buffalo attorney, the house reflects the mid-Victorian taste for the Italian Renaissance idiom as interpreted through American domestic architecture.

Johnson Park itself is one of Allentown's most intimate streetscapes — a short, elliptical street encircling a small park that was laid out in the 1850s as a planned residential enclave for Buffalo's professional class. The houses fronting the park were among the most desirable addresses in the neighborhood, and the Brewster House, with its substantial three-story brownstone facade and finely carved Italianate details, was clearly built to impress.

The house features the characteristic Italianate vocabulary of bracketed cornices, round-arched windows with elaborate hood moldings, and a projecting bay window at the parlor level. Original brownstone carving survives in remarkably fine condition, including the foliate brackets, carved keystones, and the decorative paneling at the entry vestibule. A cast-iron stoop and fence — typical of mid-Victorian Buffalo — anchors the house to the street.

Allentown developed rapidly between the 1850s and 1880s as Buffalo's professional and merchant class sought addresses just north of downtown. Today the neighborhood is a vibrant urban district of galleries, restaurants, and residences, with its Victorian architectural character carefully protected under the historic district designation established in 1975.`,
    architecturalDetails: [
      "Three-story Italianate brownstone with symmetrical five-bay facade",
      "Bracketed wooden cornice with paired brackets",
      "Round-arched windows with carved brownstone hood moldings",
      "Projecting parlor-level bay window with decorative frieze",
      "Cast-iron stoop, railings, and street fence",
      "Carved brownstone keystones and foliate entry surround",
      "Original entry vestibule with decorative tile floor",
    ],
    featuredImage: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    ],
    workHistory: [],
  },
  {
    slug: "knox-mansion",
    address: "800 Delaware Ave, Buffalo, NY 14209",
    neighborhood: "Delaware Avenue",
    yearBuilt: 1915,
    architecturalStyle: "Georgian Revival",
    architect: "Green & Wicks",
    developer: "Seymour H. Knox",
    historicDesignation: "National Register of Historic Places, Delaware Avenue Historic District",
    description: `The Knox Mansion at 800 Delaware Avenue represents the apogee of Delaware Avenue's grandeur, built for Seymour H. Knox Sr., co-founder of the five-and-dime retail chain that would become the F.W. Woolworth Company. Completed in 1915 and designed by Buffalo's preeminent architectural firm of Green & Wicks, the mansion exemplifies the formal Georgian Revival style that wealthy Americans favored in the early twentieth century as a dignified alternative to the exuberance of Victorian eclecticism.

Green & Wicks — responsible for many of Buffalo's finest public and private buildings of the era — brought their considerable command of historical styles to bear on this commission. The result is a rigorously symmetrical red brick and limestone mansion set back from Delaware Avenue behind a formal forecourt, conveying wealth through restraint and proportion rather than ornament.

The house is organized on a grand scale appropriate to the Knox family's social position. The formal rooms along the Delaware Avenue facade — including a double-height ballroom on the south end — were designed for entertaining on a lavish scale, with plaster ceilings, marble fireplaces, and oak paneling of the highest quality. The rear of the house contains more intimate family rooms arranged around a sun-filled garden courtyard.

Seymour Knox Sr. was a central figure in Buffalo's Gilded Age civic and cultural life. His son, Seymour Knox Jr., would go on to found the Albright-Knox Art Gallery's modern collection. The mansion was later adapted for institutional use and today serves as a private club and events venue, its grand rooms preserved for the community to enjoy.`,
    architecturalDetails: [
      "Formal Georgian Revival red brick with limestone quoins and trim",
      "Strictly symmetrical five-bay facade with central projecting pavilion",
      "Ionic-columned portico at formal entry",
      "Hipped slate roof with paired interior chimneys",
      "Double-height ballroom wing at south end",
      "Marble fireplaces and oak paneling in principal rooms",
      "Formal forecourt with iron fence and gate piers",
    ],
    featuredImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1200&q=80",
    ],
    workHistory: [],
  },
  {
    slug: "parkside-craftsman",
    address: "32 Norwood Ave, Buffalo, NY 14222",
    neighborhood: "North Buffalo",
    yearBuilt: 1912,
    architecturalStyle: "Arts & Crafts / Craftsman Bungalow",
    architect: "Unknown",
    developer: "Frederick H. Spencer",
    historicDesignation: "Parkside East Historic District",
    description: `The Spencer House at 32 Norwood Avenue is one of the finest surviving examples of Arts and Crafts residential architecture in Buffalo's Parkside neighborhood, a planned community developed in the 1890s and 1900s around Frederick Law Olmsted's Delaware Park. Built in 1912 for Frederick H. Spencer, a foreman at the Larkin Company, the house represents the domestic aspirations of Buffalo's skilled working and professional class during the city's industrial peak.

The Craftsman style arrived in Buffalo as part of the broader Arts and Crafts movement that swept American domestic architecture in the first two decades of the twentieth century. Promoted by Gustav Stickley through his influential magazine "The Craftsman," the style celebrated honest materials, exposed structural elements, and handcrafted details as an antidote to Victorian excess. The Spencer house embodies these values in its broad low-pitched gabled roof, wide overhanging eaves with exposed rafter tails, and generous front porch supported by tapered columns on brick piers.

The house was built using locally quarried materials, with a fieldstone foundation and porch piers, and original cedar shingles — now replaced with historically appropriate fiber cement — on the upper story. The interior retains remarkable original fabric: a living room inglenook with brick fireplace and built-in window seats, beamed ceilings, and original arts-and-crafts woodwork throughout.

Parkside developed as one of Buffalo's first planned suburban neighborhoods, with curvilinear streets designed to complement the adjoining Olmsted park. The neighborhood filled with a mix of Craftsman bungalows, Foursquare houses, and early Colonials, creating a cohesive early-twentieth-century character that remains largely intact.`,
    architecturalDetails: [
      "Low-pitched gabled roof with wide overhanging eaves",
      "Exposed rafter tails and decorative knee braces in gable ends",
      "Full-width front porch with tapered columns on brick piers",
      "Fieldstone foundation and porch piers",
      "Original inglenook with brick fireplace and built-in window seats",
      "Beamed ceilings and craftsman woodwork throughout interior",
      "Shed-roof dormer with paired windows at attic level",
    ],
    featuredImage: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1200&q=80",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80",
    ],
    workHistory: [],
  },
]

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug)
}

export function getPropertiesByNeighborhood(neighborhood: string): Property[] {
  return properties.filter((p) => p.neighborhood === neighborhood)
}

export const neighborhoods = [
  {
    name: "Elmwood Village",
    slug: "elmwood-village",
    description:
      "Buffalo's most vibrant urban neighborhood, defined by a rich mix of Queen Anne Victorians, Shingle Style homes, and early twentieth-century apartment buildings along tree-lined streets.",
    character:
      "Eclectic Victorian residential architecture from the 1880s–1910s, featuring Queen Anne, Shingle Style, and Colonial Revival homes alongside early apartment buildings.",
  },
  {
    name: "Allentown",
    slug: "allentown",
    description:
      "One of New York State's largest contiguous urban historic districts, preserving an exceptional collection of mid-Victorian Italianate and Second Empire architecture.",
    character:
      "Mid-Victorian Italianate brownstones, Second Empire mansions, and Greek Revival rowhouses from the 1850s–1880s.",
  },
  {
    name: "Delaware Avenue",
    slug: "delaware-avenue",
    description:
      "Buffalo's grand civic boulevard, once lined with the mansions of industrial titans and anchored by magnificent Beaux-Arts institutions.",
    character:
      "Beaux-Arts mansions, Georgian Revival estates, and Neoclassical civic institutions from the 1880s–1920s.",
  },
  {
    name: "North Buffalo",
    slug: "north-buffalo",
    description:
      "A broad residential district encompassing the Parkside neighborhood planned around Olmsted's Delaware Park, filled with Craftsman bungalows and early twentieth-century Foursquares.",
    character:
      "Arts and Crafts bungalows, American Foursquares, and early Colonial Revivals from the 1900s–1930s.",
  },
  {
    name: "East Side",
    slug: "east-side",
    description:
      "Buffalo's historic East Side holds a diverse architectural legacy, with surviving Victorian-era homes, institutional buildings, and early twentieth-century workers' housing.",
    character:
      "Working-class Victorian rowhouses, Queen Anne cottages, and brick double-flats from the 1870s–1920s.",
  },
  {
    name: "South Buffalo",
    slug: "south-buffalo",
    description:
      "South Buffalo's residential streets preserve a remarkable concentration of early twentieth-century working-class housing, including Irish and Polish immigrant neighborhoods.",
    character:
      "American Foursquares, Craftsman cottages, and double-decker flats from the 1900s–1940s.",
  },
]
