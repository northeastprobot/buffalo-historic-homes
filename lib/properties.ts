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
  {
    slug: "roycroft-campus",
    address: "31 S. Grove St, East Aurora, NY 14052",
    neighborhood: "East Aurora",
    yearBuilt: 1895,
    architecturalStyle: "Arts & Crafts",
    architect: "Elbert Hubbard (campus founder), various craftsmen",
    developer: "Elbert Hubbard / Roycroft Press",
    historicDesignation: "National Historic Landmark, National Register of Historic Places",
    description: `The Roycroft Campus in East Aurora stands as the most significant surviving complex of the American Arts and Crafts movement — a fourteen-building campus where craftsmen produced hand-printed books, copper metalwork, furniture, and leather goods from 1895 until the 1930s. Founded by Elbert Hubbard, a charismatic writer and philosopher who left the Larkin Soap Company to pursue his artistic vision, the campus grew from a single print shop into a thriving artisan community that employed over five hundred workers at its peak.

Hubbard was inspired by a 1894 visit to William Morris's Kelmscott Press in England, and he returned to East Aurora determined to establish an American equivalent. The Roycroft Press began publishing limited-edition books in 1895, decorated with hand-lettered titles, hand-illuminated borders, and bindings in hand-tooled leather. The quality and artistry of these productions attracted a following nationwide, and Hubbard expanded into furniture, copper metalwork, wrought iron, and leather.

The campus buildings, constructed over three decades, represent a coherent expression of Arts and Crafts ideals in architecture — honest stone and timber construction, hand-crafted ornament, and buildings that seem to grow naturally from their landscape. The Roycroft Inn, constructed in 1905, housed the steady stream of visitors who came to experience the community firsthand. The campus became one of the most-visited destinations in New York State in the early twentieth century.

Elbert Hubbard and his wife Alice perished on the RMS Lusitania in 1915, and the campus continued under his son Elbert Hubbard II until economic pressures forced closure in 1938. Since the 1970s, a major revival has brought artisans back to the campus. Today the Roycroft Inn operates as a boutique hotel and restaurant, and numerous original buildings house working craftspeople continuing the Roycroft tradition.`,
    architecturalDetails: [
      "Fourteen-building Arts and Crafts campus on fourteen acres",
      "Roycroft Inn (1905): fieldstone construction with Arts and Crafts furnishings",
      "Roycroft Chapel/Power House: coursed stone with hand-carved decorative details",
      "Copper Shop: brick industrial building with Arts and Crafts fenestration",
      "Hand-carved stonework and lettering throughout campus",
      "Original Roycroft furniture and metalwork in surviving interiors",
      "Coherent campus layout reflecting communal Arts and Crafts village ideals",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/1/15/RoycroftCampusWelcome.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/1/15/RoycroftCampusWelcome.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "wilcox-mansion-roosevelt-inaugural",
    address: "641 Delaware Ave, Buffalo, NY 14202",
    neighborhood: "Delaware Avenue",
    yearBuilt: 1838,
    architecturalStyle: "Greek Revival",
    architect: "Unknown",
    developer: "Adam Meldrum (later Ansley Wilcox)",
    historicDesignation: "National Historic Landmark, National Register of Historic Places",
    description: `The Wilcox Mansion at 641 Delaware Avenue occupies a unique place in American history as the site where Theodore Roosevelt was inaugurated as the twenty-sixth President of the United States on September 14, 1901, following the assassination of President William McKinley at the Pan-American Exposition in Buffalo. Roosevelt took the oath of office in the library of this elegant Greek Revival home owned by his friend Ansley Wilcox — the only presidential inauguration to take place in a private residence.

The house was originally built around 1838 and has been significantly remodeled over the decades. By the time of the 1901 inauguration, it had been updated in a refined Federal and Colonial Revival manner by Ansley Wilcox, a prominent Buffalo attorney. The library where Roosevelt was sworn in, with Wilcox's wife Louisa and key administration figures present, has been carefully preserved and restored to its 1901 appearance.

Ansley Wilcox acquired the property in 1883 and made it one of Delaware Avenue's most distinguished addresses. The house sits on spacious grounds set back from the avenue, reflecting the generous setbacks that characterized Delaware Avenue's residential character in its prime years.

After the Wilcox family sold the property, it went through various uses and fell into disrepair. A preservation campaign in the 1960s saved the building from demolition, and it was established as the Theodore Roosevelt Inaugural National Historic Site in 1971. Today it operates as a museum dedicated to the events of September 1901 and to the life and presidency of Theodore Roosevelt. The site's collections include period furnishings, photographs, and documents related to McKinley's assassination and Roosevelt's swearing-in.`,
    architecturalDetails: [
      "Greek Revival portico with Doric columns at main entry",
      "Symmetrical five-bay facade with central pedimented pavilion",
      "Library restored to 1901 appearance for presidential inauguration context",
      "Spacious Delaware Avenue setback with formal grounds",
      "Refined Federal and Colonial Revival interior details",
      "Original wide-plank hardwood floors in historic rooms",
      "Paneled interior shutters and six-over-six double-hung windows",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Theodore_Roosevelt_Inaugural_National_Historic_Site.jpg/1280px-Theodore_Roosevelt_Inaugural_National_Historic_Site.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Theodore_Roosevelt_Inaugural_National_Historic_Site.jpg/1280px-Theodore_Roosevelt_Inaugural_National_Historic_Site.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "hotel-lafayette",
    address: "391 Washington St, Buffalo, NY 14203",
    neighborhood: "Downtown Buffalo",
    yearBuilt: 1904,
    architecturalStyle: "Beaux-Arts",
    architect: "Louise Blanchard Bethune",
    developer: "Hotel Lafayette Corporation",
    historicDesignation: "National Register of Historic Places",
    description: `The Hotel Lafayette at 391 Washington Street is one of Buffalo's most beloved landmarks and holds the distinction of being designed by Louise Blanchard Bethune — the first professionally practicing woman architect in the United States and Buffalo's own architectural pioneer. Completed in 1904, the hotel was conceived as a first-class establishment to serve the city's growing commercial district and to accommodate visitors attending the many conventions and events that Buffalo hosted in the early twentieth century.

Bethune's design is a confident exercise in the Beaux-Arts classical style, with a richly ornamented terra cotta facade organized around a rusticated base, an ornate midsection with arched windows and applied columns, and a pronounced cornice at the roofline. The Washington Street elevation presents a commanding presence in the cityscape, anchoring its corner site with a curved bay and layered classical ornament.

The hotel's interior was no less impressive. The lobby featured marble floors, coffered ceilings, and ornamental plasterwork of the highest quality. The grand ballroom and dining rooms, decorated in Louis XVI style, were among the finest in upstate New York and hosted society events, banquets, and political gatherings for decades.

Like many grand urban hotels, the Lafayette fell on difficult times in the latter half of the twentieth century, operating at reduced capacity and eventually closing. A heroic restoration, completed in 2012 by developer Larry Huntington, transformed the building into a boutique hotel with 76 rooms and suites. The restoration preserved and restored the magnificent public spaces — including the lobby, corridors, and ballroom — while updating guest rooms for modern use. The reopened Hotel Lafayette has become a centerpiece of Buffalo's downtown revival and a symbol of the city's resurgent confidence in its architectural heritage.`,
    architecturalDetails: [
      "Beaux-Arts terra cotta facade with layered classical ornament",
      "Rusticated limestone base with arched entry portals",
      "Curved corner bay with paired Ionic pilasters",
      "Ornate bracketed cornice with carved cartouches",
      "Marble lobby with coffered plaster ceiling (restored)",
      "Louis XVI-style grand ballroom with original ornamental plasterwork",
      "Nine-story brick and terra cotta construction on steel frame",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/HotelLafayette_cropped.jpg/1280px-HotelLafayette_cropped.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/HotelLafayette_cropped.jpg/1280px-HotelLafayette_cropped.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "ellicott-square-building",
    address: "295 Main St, Buffalo, NY 14203",
    neighborhood: "Downtown Buffalo",
    yearBuilt: 1896,
    architecturalStyle: "Chicago School Commercial",
    architect: "D.H. Burnham & Company",
    developer: "Charles W. Goodyear",
    historicDesignation: "National Register of Historic Places",
    description: `The Ellicott Square Building at 295 Main Street was, at the time of its completion in 1896, the largest office building in the world — a distinction that speaks to Buffalo's enormous commercial ambitions in the Gilded Age. Designed by the celebrated Chicago firm of D.H. Burnham & Company, the building represented a direct importation of Chicago's revolutionary commercial architecture to Buffalo and demonstrated that the Queen City could compete with the nation's most dynamic metropolitan centers.

Daniel Burnham's design draws on the Chicago School tradition that he had helped to pioneer, featuring a steel skeleton expressed through the building's rational grid of windows and piers. Ten stories rise above a richly ornamented base of pink granite and terra cotta, with the building organized around a spectacular skylit interior courtyard — the largest interior atrium in the United States when constructed.

The courtyard is the building's crown jewel: a vast light-filled space measuring 60 by 165 feet, topped by an ornamental iron and glass roof that floods the interior with natural light. Shops and businesses line the ground floor of the courtyard, accessed by arcaded galleries on upper floors. The elaborate ornamental ironwork of the balconies and the original mosaic tile floor of the courtyard are among the finest surviving examples of Gilded Age commercial interior design.

Charles W. Goodyear, the developer, named the building to honor Joseph Ellicott, the surveyor who laid out Buffalo's street grid in 1804. The building was added to the National Register of Historic Places in 1976 and remains one of Buffalo's most visited landmarks, still operating as a commercial office building with active retail on the courtyard level.`,
    architecturalDetails: [
      "Ten-story steel-frame construction — world's largest office building at completion",
      "Chicago School rational grid of windows with ornate terra cotta piers",
      "60 x 165-foot skylit interior courtyard with ornamental iron and glass roof",
      "Arcaded upper-floor galleries overlooking the central atrium",
      "Original mosaic tile courtyard floor in geometric patterns",
      "Pink granite and carved terra cotta at base with elaborate ornamental cornice",
      "Formal Main Street facade with arched entrance and carved cartouches",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Ellicott_Square_Building%2C_Main_Street_and_Division_Street%2C_Buffalo%2C_NY.jpg/1280px-Ellicott_Square_Building%2C_Main_Street_and_Division_Street%2C_Buffalo%2C_NY.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Ellicott_Square_Building%2C_Main_Street_and_Division_Street%2C_Buffalo%2C_NY.jpg/1280px-Ellicott_Square_Building%2C_Main_Street_and_Division_Street%2C_Buffalo%2C_NY.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "buffalo-city-hall",
    address: "65 Niagara Square, Buffalo, NY 14202",
    neighborhood: "Downtown Buffalo",
    yearBuilt: 1931,
    architecturalStyle: "Art Deco",
    architect: "Dietel, Wade & Jones",
    developer: "City of Buffalo",
    historicDesignation: "National Register of Historic Places",
    description: `Buffalo City Hall at 65 Niagara Square is one of the finest Art Deco civic buildings in the United States and, at 32 stories and 378 feet, the tallest city hall in the nation. Completed in 1931 during the depths of the Great Depression, it stands as a monument to Buffalo's civic ambition and to the extraordinary talent of its designers — the local firm of Dietel, Wade & Jones — who created an authentically original work of Art Deco architecture rather than merely applying period ornament to a conventional tower.

The building's design is a tour de force of Art Deco integration: every element, from the soaring massing to the smallest decorative detail, is governed by the same geometric and symbolic logic. The tower rises from a broad base in a series of setbacks that echo the stepped profiles of pre-Columbian temples — a common Art Deco motif — before culminating in an observation deck and pyramidal crown at the top. Polychrome terra cotta in buff, gold, and reddish-brown covers the upper portions, with intricate bas-relief panels depicting the history and industry of Buffalo and western New York.

The Council Chambers on the thirteenth floor are among the most spectacular Art Deco public interiors in America. The vast circular room features a vaulted ceiling of ornamental plasterwork, walls of polished marble, and bronze light fixtures of extraordinary craftsmanship. Murals by noted artist William de Leftwich Dodge depict allegorical scenes from the region's history.

City Hall remains in active use as Buffalo's municipal government center. The observation deck on the 25th floor offers one of the best panoramic views of the city and Lake Erie and is open to visitors, making the building both a working civic institution and one of Buffalo's most beloved tourist destinations.`,
    architecturalDetails: [
      "32-story Art Deco tower — tallest city hall in the United States at 378 feet",
      "Stepped setback massing with polychrome buff, gold, and reddish-brown terra cotta",
      "Bas-relief terra cotta panels depicting Buffalo's history and industry",
      "Spectacular circular Council Chamber with vaulted plaster ceiling",
      "Polished marble walls and bronze light fixtures in principal interiors",
      "Observation deck on 25th floor with panoramic views of city and Lake Erie",
      "Intricate geometric Art Deco ornament at cornice, spandrels, and entry",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/View_of_Buffalo_City_Hall_%28cropped%29.jpg/1280px-View_of_Buffalo_City_Hall_%28cropped%29.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/View_of_Buffalo_City_Hall_%28cropped%29.jpg/1280px-View_of_Buffalo_City_Hall_%28cropped%29.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "st-pauls-episcopal-cathedral",
    address: "128 Pearl St, Buffalo, NY 14202",
    neighborhood: "Downtown Buffalo",
    yearBuilt: 1851,
    architecturalStyle: "Gothic Revival",
    architect: "Richard Upjohn",
    developer: "St. Paul's Episcopal Church",
    historicDesignation: "National Register of Historic Places",
    description: `St. Paul's Episcopal Cathedral at 128 Pearl Street is Richard Upjohn's masterwork in western New York and one of the finest Gothic Revival churches in the United States. Designed by the same architect who created Trinity Church in New York City — the defining American Gothic Revival building — St. Paul's was completed in 1851 and immediately recognized as an architectural landmark of the first order.

Richard Upjohn was the foremost proponent of the Gothic Revival ecclesiastical style in America, and his designs were guided by the belief that Gothic architecture — with its pointed arches, stone construction, and soaring verticality — was the natural and proper expression of Christian worship. St. Paul's embodies these convictions in its cruciform plan, its rough-cut Medina sandstone walls, its steeply pitched slate roofs, and its tower that, at 270 feet, remains one of the tallest structures in downtown Buffalo.

The interior is breathtaking. The nave, with its high pointed arches and timber trusses, creates a space of austere grandeur. Light enters through superb stained glass windows, including a magnificent rose window at the west end. The stone work throughout — in the carved capitals, the clustered piers, and the intricate tracery of the windows — reflects the skill of nineteenth-century craftsmen working at the height of the Gothic Revival.

The cathedral has been the spiritual center of Buffalo's Episcopal community for over 170 years and has witnessed many of the city's most significant historic moments. It has been thoughtfully maintained and has undergone several careful restorations that have preserved its original character. The building's dramatic silhouette, rising above the surrounding commercial district, remains one of the most powerful images in downtown Buffalo's architectural landscape.`,
    architecturalDetails: [
      "Cruciform Gothic Revival plan with 270-foot tower in rough-cut Medina sandstone",
      "Steeply pitched slate roofs with carved stone pinnacles",
      "High pointed nave arches supported on clustered stone piers",
      "Timber hammer-beam and scissor-truss roof construction",
      "Magnificent rose window and historic stained glass throughout",
      "Carved stone capitals and Gothic tracery in window openings",
      "Prominent downtown presence anchoring the Pearl Street streetscape",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/f/f3/St._Paul%27s_Episcopal_Cathedral%2C_Buffalo%2C_New_York%2C_October_2012.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/f/f3/St._Paul%27s_Episcopal_Cathedral%2C_Buffalo%2C_New_York%2C_October_2012.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "old-fort-niagara",
    address: "Fort Niagara State Park, Youngstown, NY 14174",
    neighborhood: "Niagara / Youngstown",
    yearBuilt: 1726,
    architecturalStyle: "French Colonial / Military Fortification",
    architect: "Gaspard-Joseph Chaussegros de Léry",
    developer: "Kingdom of France",
    historicDesignation: "National Historic Landmark, National Register of Historic Places",
    description: `Old Fort Niagara at the mouth of the Niagara River is one of the oldest and most historically significant fortifications in North America, with roots stretching back to 1679 when French explorer René-Robert Cavelier, Sieur de La Salle, erected a temporary stockade at the strategic junction of the Niagara River and Lake Ontario. The present stone fortifications, begun in 1726 under the direction of French military engineer Gaspard-Joseph Chaussegros de Léry, represent the most substantial surviving example of French colonial military architecture in the eastern United States.

The centerpiece of the complex is the "French Castle" — the Maison à Mâchicoulis or House of Peace — a substantial stone structure built in 1726 under the guise of a trading post to avoid alarming the neighboring Iroquois. The three-story building, with its projecting corner towers, loopholed walls, and machicolation, was designed to serve as both a residence and a fortification, and it remains the oldest surviving building in the Great Lakes region.

The fort passed from French to British hands following the French and Indian War in 1759 and was held by the British throughout the American Revolution, serving as a base for Loyalist raids into the Mohawk Valley. Under the Jay Treaty of 1796, it was transferred to the United States but was recaptured by British forces during the War of 1812. The Americans regained control in 1815 and the fort remained an active military installation through both World Wars.

Today Old Fort Niagara is operated as a New York State Historic Site and is one of the most visited historic attractions in western New York. Living history programs, military re-enactments, and excellent interpretive displays bring three centuries of Great Lakes history to life on this extraordinary site.`,
    architecturalDetails: [
      "French Castle (1726): three-story stone fortification with corner machiolation towers",
      "Coursed limestone construction with loopholed walls for musket defense",
      "Corner towers with conical roofs providing flanking fire",
      "British-era earthwork redoubts and defensive ditches (post-1759)",
      "American-era stone and masonry powder magazines and barracks",
      "Strategic location commanding the junction of Lake Ontario and the Niagara River",
      "Oldest surviving building in the Great Lakes region (French Castle, 1726)",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/French_castle_at_Fort_Niagara_2.JPG/1280px-French_castle_at_Fort_Niagara_2.JPG",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/French_castle_at_Fort_Niagara_2.JPG/1280px-French_castle_at_Fort_Niagara_2.JPG",
    ],
    workHistory: [],
  },
  {
    slug: "graycliff-estate",
    address: "6472 Old Lake Shore Rd, Derby, NY 14047",
    neighborhood: "Derby / Lake Erie",
    yearBuilt: 1926,
    architecturalStyle: "Prairie Style",
    architect: "Frank Lloyd Wright",
    developer: "Darwin D. Martin",
    historicDesignation: "National Register of Historic Places",
    description: `Graycliff, perched dramatically on the limestone bluffs above Lake Erie in Derby, New York, is the summer estate Frank Lloyd Wright designed for Darwin D. Martin and his wife Isabelle between 1926 and 1931. The same client for whom Wright had designed the magnificent Martin House complex in Buffalo two decades earlier, Darwin Martin commissioned Graycliff as a summer retreat, and Wright responded with a design that is among his most joyful and site-responsive works.

The name "Graycliff" derives from the gray limestone bluffs that form the dramatic western edge of the property, where the land drops sharply to Lake Erie some forty feet below. Wright seized on this topography as the organizing principle of the design: the main house and guest house are sited near the cliff's edge, with broad terraces cantilevering toward the lake and horizontal bands of windows that frame the sweeping views of Lake Erie and the Canadian shore beyond.

The main residence, called the Martin House, is a two-story Prairie Style composition with the characteristic Wright vocabulary of low-pitched roofs, wide overhanging eaves, and strong horizontal emphasis. Bands of casement windows and continuous horizontal bands of Roman brick give the house a streamlined quality that anticipates Wright's later Usonian designs. The guest cottage, called the Garage and Servants' Quarters, completes the ensemble and features some of Wright's most inventive ornamental brickwork.

After years of private ownership and institutional use, Graycliff was transferred to the non-profit Graycliff Conservancy in 1997. An extensive restoration program has been underway since, carefully documenting and restoring the buildings to their 1931 appearance based on Wright's original drawings and historic photographs. The estate is open for tours and has become an essential destination for anyone interested in Frank Lloyd Wright's work.`,
    architecturalDetails: [
      "Two-story Prairie Style main house sited on limestone bluffs 40 feet above Lake Erie",
      "Broad cantilevered terraces extending toward the lake",
      "Continuous horizontal bands of casement windows framing lake views",
      "Roman brick with pronounced horizontal mortar joints",
      "Low-pitched hipped roofs with wide overhanging eaves",
      "Guest cottage/garage with inventive ornamental brickwork",
      "Strong horizontal banding in both massing and material expressing Wright's Prairie philosophy",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Graycliff.jpg/1280px-Graycliff.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Graycliff.jpg/1280px-Graycliff.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "medina-railroad-museum",
    address: "530 West Ave, Medina, NY 14103",
    neighborhood: "Medina",
    yearBuilt: 1905,
    architecturalStyle: "Beaux-Arts Railroad Depot",
    architect: "New York Central Railroad (attributed)",
    developer: "New York Central Railroad",
    historicDesignation: "National Register of Historic Places",
    description: `The Medina Railroad Museum occupies one of the finest surviving small-city railroad depots in New York State — the former New York Central passenger station at 530 West Avenue in Medina, a handsome Beaux-Arts structure built in 1905 at the height of American rail travel. Medina, located on the Erie Canal in Orleans County, was a prosperous agricultural and quarrying center whose economic life was organized around both the canal and the railroad corridor that paralleled it.

The New York Central Railroad was one of the most powerful transportation companies in American history, and its station buildings across upstate New York reflected the railroad's pride and its desire to present a dignified image to the communities it served. The Medina station, while modest compared to the great urban terminals, is a polished example of the Beaux-Arts depot type: a symmetrical buff brick structure with limestone trim, round-arched windows, a prominent hip roof with broad eaves, and a porte-cochère that once sheltered arriving passengers.

The interior retains much of its original character: high ceilings, tile floors, original woodwork in the waiting room, and the agent's bay window overlooking the tracks. For decades after rail passenger service declined, the building sat unused and deteriorating before local preservationists rallied to save it.

Today the building operates as the Medina Railroad Museum, housing an extensive collection of model trains, railroading memorabilia, and historical exhibits covering the New York Central, the Erie Canal, and the history of transportation in Orleans County. A restored New York Central passenger car on the adjacent tracks offers visitors an immersive glimpse of railroad travel in its golden age.`,
    architecturalDetails: [
      "Beaux-Arts buff brick depot with limestone trim and round-arched windows",
      "Symmetrical facade with prominent hip roof and broad overhanging eaves",
      "Original porte-cochère sheltering the main entry",
      "Agent's bay window projecting toward the former trackside",
      "High-ceilinged waiting room with original tile floors and woodwork",
      "Restored New York Central passenger car on adjacent tracks",
      "Strategic Erie Canal corridor location reflecting Medina's transportation heritage",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Medina_Railroad_Museum.JPG/1280px-Medina_Railroad_Museum.JPG",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Medina_Railroad_Museum.JPG/1280px-Medina_Railroad_Museum.JPG",
    ],
    workHistory: [],
  },
  {
    slug: "fredonia-opera-house",
    address: "9-11 Church St, Fredonia, NY 14063",
    neighborhood: "Fredonia",
    yearBuilt: 1891,
    architecturalStyle: "Richardsonian Romanesque",
    architect: "Unknown",
    developer: "Village of Fredonia",
    historicDesignation: "National Register of Historic Places",
    description: `The Fredonia Opera House, housed within the Village Hall at 9-11 Church Street, stands as the cultural heart of Chautauqua County's oldest village and one of the best-preserved Victorian-era performing arts venues in western New York. Built in 1891, the structure combines civic government functions on the lower floors with a full-scale opera house and theater on the upper level — a common arrangement in prosperous nineteenth-century American towns where civic pride and cultural aspiration went hand in hand.

The building's architectural character reflects the Richardsonian Romanesque influence that swept American civic architecture in the 1880s and 1890s following the enormous success of Henry Hobson Richardson's work in Boston and elsewhere. The facade presents a bold composition of rough-cut limestone, round-arched openings, and massive corner tower elements that convey civic authority and permanence. The tower, rising above the Church Street corner, has long been a landmark of downtown Fredonia.

Fredonia holds a notable place in American entertainment history as the site of the world's first performance by the Marx Brothers, who played the Fredonia Opera House in 1905. The town's name later inspired the fictional country of "Freedonia" in the 1933 Marx Brothers film "Duck Soup." The opera house has hosted a continuous tradition of live performance since its opening, including visiting theatrical companies, vaudeville acts, lectures, and concerts.

Today the Fredonia Opera House operates as a year-round performing arts center, presenting live theater, independent cinema, and community events. The historic auditorium, with its original balcony and Victorian decorative details, has been carefully maintained and continues to bring audiences together in one of Chautauqua County's finest historic spaces.`,
    architecturalDetails: [
      "Richardsonian Romanesque rough-cut limestone with round-arched openings",
      "Prominent corner tower marking the Church Street civic presence",
      "Combined village hall and opera house — civic and cultural functions integrated",
      "Victorian auditorium with original balcony and period decorative details",
      "Massive masonry construction conveying civic permanence and authority",
      "Arched entry vestibule with decorative stonework",
      "Historic performance tradition since 1891, including early Marx Brothers appearances",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Fredonia_Village_Hall.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/5/5d/Fredonia_Village_Hall.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "chautauqua-institution",
    address: "1 Ames Ave, Chautauqua, NY 14722",
    neighborhood: "Chautauqua",
    yearBuilt: 1874,
    architecturalStyle: "Victorian Vernacular / Camp Meeting",
    architect: "Various (campus evolved over decades)",
    developer: "Lewis Miller and John Heyl Vincent",
    historicDesignation: "National Historic Landmark",
    description: `The Chautauqua Institution, founded in 1874 on the shores of Chautauqua Lake in southwestern New York, is one of the most extraordinary cultural communities in the United States — a 750-acre Victorian village that has operated continuously as a center for education, religion, music, and the arts for over 150 years. Founded by Methodist minister John Heyl Vincent and industrialist Lewis Miller as a summer training program for Sunday school teachers, Chautauqua rapidly evolved into something far grander: a national institution that shaped American intellectual and cultural life at the turn of the twentieth century.

The Chautauqua Literary and Scientific Circle, established in 1878, became the first book club in the United States, with hundreds of thousands of members across the country following the same four-year reading program. The "Chautauqua movement" inspired thousands of traveling tent shows — "circuit Chautauquas" — that brought lectures, concerts, and cultural programming to small towns across America through the 1920s.

The physical campus is a National Historic Landmark of extraordinary completeness: a Victorian planned community with hundreds of cottages, hotels, auditoriums, and civic buildings constructed between the 1870s and the 1930s and remarkably well preserved. Victorian stick-style and carpenter Gothic cottages line the shaded streets of the grounds, while major public buildings include the 4,500-seat open-air Amphitheater, the Hall of Philosophy — a Greek Revival open colonnade used for lectures and discussions — and the Chautauqua Amphitheater.

The Institution continues its original mission, operating a nine-week summer season each year with an extraordinary program of symphony concerts, opera, theater, lectures, religious services, and adult education that draws over 100,000 visitors annually.`,
    architecturalDetails: [
      "750-acre Victorian planned community with over 700 contributing historic structures",
      "Victorian stick-style and carpenter Gothic cottages lining shaded grounds streets",
      "4,500-seat open-air Amphitheater for symphony and major performances",
      "Hall of Philosophy: Greek Revival open colonnade for lectures and discussions",
      "Brick Victorian institutional buildings: hotels, hall of education, denominational houses",
      "Original Victorian cottage district with rare intact nineteenth-century resort character",
      "Continuous operation since 1874 — longest-running cultural institution of its type",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/ChautauquaInst_HallPhilosophy.jpg/1280px-ChautauquaInst_HallPhilosophy.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/ChautauquaInst_HallPhilosophy.jpg/1280px-ChautauquaInst_HallPhilosophy.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "morgan-manning-house",
    address: "151 Main St, Brockport, NY 14420",
    neighborhood: "Brockport",
    yearBuilt: 1854,
    architecturalStyle: "Italianate",
    architect: "Unknown",
    developer: "Dayton S. Morgan",
    historicDesignation: "National Register of Historic Places",
    description: `The Morgan-Manning House at 151 Main Street in Brockport is one of the finest surviving Italianate residences in Monroe County and an eloquent survivor of the prosperity that the Erie Canal brought to western New York's canal towns in the mid-nineteenth century. Built in 1854 for Dayton S. Morgan, a prosperous merchant and civic leader, the house reflects the aspirations of Brockport's leading citizens at the height of the canal era, when the village was a bustling commercial center on the nation's most important inland waterway.

The house is a richly detailed example of the Italianate style that dominated American domestic architecture in the 1850s, inspired by the rural villas of northern Italy as interpreted through the influential pattern books of Andrew Jackson Downing and Calvert Vaux. The characteristic features of the style appear here in abundance: a low-pitched roof with wide bracketed eaves, round-arched windows with decorative hood moldings and carved stone keystones, a projecting entry porch with slender wooden columns, and a three-story cupola that was both decorative and functional as a lookout.

The Morgan family sold the property to James Manning in the 1870s, and it remained in the Manning family for several generations. By the mid-twentieth century the house had passed out of private residential use and faced an uncertain future. Local preservationists formed the Western Monroe Historical Society, which acquired the property and undertook a careful restoration beginning in the 1970s.

Today the Morgan-Manning House serves as a museum operated by the Western Monroe Historical Society, with period rooms furnished to reflect the mid-Victorian domestic life of a prosperous canal-era family. The property includes an original carriage house and formal gardens, creating one of the most complete Victorian house museum ensembles in the Genesee Valley.`,
    architecturalDetails: [
      "Italianate low-pitched roof with wide bracketed eaves",
      "Round-arched windows with decorative hood moldings and carved keystones",
      "Three-story cupola serving as decorative feature and observation post",
      "Projecting entry porch with slender wooden columns and ornamental brackets",
      "Bay windows with Italianate arched lights",
      "Clapboard siding with decorative corner boards and window surrounds",
      "Original carriage house and period garden completing the ensemble",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Morgan-Manning_House_Oct_09.jpg/1280px-Morgan-Manning_House_Oct_09.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Morgan-Manning_House_Oct_09.jpg/1280px-Morgan-Manning_House_Oct_09.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "lockport-locks-erie-canal",
    address: "210 Market St, Lockport, NY 14094",
    neighborhood: "Lockport",
    yearBuilt: 1825,
    architecturalStyle: "Industrial / Civil Engineering",
    architect: "Benjamin Wright and Nathan Roberts (chief engineers)",
    developer: "New York State (Erie Canal Commission)",
    historicDesignation: "National Historic Landmark, National Register of Historic Places",
    description: `The Lockport Locks represent one of the greatest engineering achievements of nineteenth-century America — the solution to the most dramatic engineering challenge on the entire 363-mile Erie Canal. When surveyors laid out the canal route across New York State in the 1810s, they confronted a seemingly insurmountable obstacle at Lockport: the Niagara Escarpment, a sheer limestone ridge rising 60 feet above the canal level below. Engineers Benjamin Wright and Nathan Roberts devised a solution of breathtaking boldness: a double flight of five paired locks — one for eastbound traffic, one for westbound — cut directly through the escarpment's solid limestone bedrock.

Completed in 1825 as part of the original Erie Canal, the "Flight of Five" locks raised or lowered boats the full 60-foot height of the escarpment in a single dramatic sequence. The locks were hand-cut from the solid limestone ridge, a feat accomplished by hundreds of immigrant workers — many of them newly arrived Irish laborers — over several years of brutal labor with only hand tools and black powder.

The limestone cut through the escarpment, still visible today, is itself an extraordinary artifact: a canyon up to 30 feet deep and nearly a mile long, its walls showing the marks of hand drilling and powder blasting from 1823. The original 1825 lock structures, though later modified and supplemented, established the industrial character that gives Lockport its name and identity.

The locks attracted visitors from the moment of their completion, and the town of Lockport grew up almost overnight to serve the traffic they generated. Today the Erie Canal Museum in Lockport and the adjacent Lockport Cave and Underground Boat Ride preserve the history of the locks, while active modern locks continue to lift and lower recreational boats on the current Erie Canal.`,
    architecturalDetails: [
      "Double flight of five paired locks raising boats 60 feet over the Niagara Escarpment",
      "Hand-cut limestone canyon up to 30 feet deep through solid escarpment bedrock",
      "Original 1825 stone lock chambers with hand-set masonry walls",
      "Industrial infrastructure: lock tender houses, waste weirs, and overflow channels",
      "Limestone cut visible for nearly one mile through the escarpment",
      "Active modern locks adjacent to historic 1825 structures",
      "Canal-era commercial and industrial buildings lining the historic lock district",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Erie_Canal_and_Flight_of_Five_Locks_from_Canal_Street%2C_Lockport%2C_New_York_-_20210531.jpg/1280px-Erie_Canal_and_Flight_of_Five_Locks_from_Canal_Street%2C_Lockport%2C_New_York_-_20210531.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Erie_Canal_and_Flight_of_Five_Locks_from_Canal_Street%2C_Lockport%2C_New_York_-_20210531.jpg/1280px-Erie_Canal_and_Flight_of_Five_Locks_from_Canal_Street%2C_Lockport%2C_New_York_-_20210531.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "albright-knox-art-gallery",
    address: "1285 Elmwood Ave, Buffalo, NY 14222",
    neighborhood: "Elmwood Village",
    yearBuilt: 1905,
    architecturalStyle: "Neoclassical / Greek Revival",
    architect: "Edward B. Green",
    developer: "Buffalo Fine Arts Academy / John J. Albright",
    historicDesignation: "National Register of Historic Places",
    description: `The Albright-Knox Art Gallery — now known as the Buffalo AKG Art Museum — at 1285 Elmwood Avenue is one of the great art museums of the United States, housed in a magnificent Neoclassical building that is itself a landmark of American civic architecture. The original building was designed by Buffalo's preeminent architect Edward B. Green and funded by industrialist and philanthropist John J. Albright, and it opened in 1905 as the home of the Buffalo Fine Arts Academy, one of the oldest art institutions in the country.

Green's design is among the finest American examples of the Neoclassical temple form applied to museum architecture. The building's austere Greek Doric portico — with its massive unfluted columns of Vermont marble — presents one of the most powerful classical facades in upstate New York. The severity of the exterior gives way inside to grand top-lit galleries perfectly suited to the display of painting and sculpture. A Knox addition of 1962 by Gordon Bunshaft of Skidmore, Owings & Merrill extended the museum with a glass-walled wing that has itself become a modernist landmark.

The Albright-Knox built one of the most remarkable collections of modern and contemporary art of any museum its size, with particularly strong holdings in Abstract Expressionism, Pop Art, and contemporary painting and sculpture. Works by Pollock, de Kooning, Warhol, and hundreds of other major artists made the collection internationally significant.

In 2019, the institution embarked on a transformative $230 million expansion designed by New York firm Shohei Shigematsu of OMA, which added a major new building adjacent to the historic structure while preserving and restoring Green's 1905 original. The expanded campus reopened in 2023 as the Buffalo AKG Art Museum, with the historic building serving as the anchor of a revitalized campus.`,
    architecturalDetails: [
      "Neoclassical Greek Doric portico with unfluted Vermont marble columns",
      "Severe classical facade with tripartite marble base and entablature",
      "Grand top-lit interior galleries for optimal natural light on artwork",
      "Knox Addition (1962) by Gordon Bunshaft/SOM: modernist glass-walled wing",
      "OMA expansion (2023) adding contemporary galleries while preserving historic structure",
      "Elmwood Avenue presence anchoring the cultural corridor of the neighborhood",
      "Vermont marble construction throughout original 1905 building",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/2024.10.10_AKGCampusExteriorDronePhotos-1001.jpg/1280px-2024.10.10_AKGCampusExteriorDronePhotos-1001.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/2024.10.10_AKGCampusExteriorDronePhotos-1001.jpg/1280px-2024.10.10_AKGCampusExteriorDronePhotos-1001.jpg",
    ],
    workHistory: [],
  },
  {
    slug: "pierce-arrow-motor-car-company",
    address: "1695 Elmwood Ave, Buffalo, NY 14207",
    neighborhood: "Black Rock / Elmwood",
    yearBuilt: 1906,
    architecturalStyle: "Industrial Daylight Factory",
    architect: "Albert Kahn (attributed)",
    developer: "Pierce-Arrow Motor Car Company",
    historicDesignation: "National Register of Historic Places",
    description: `The Pierce-Arrow Motor Car Company factory complex at 1695 Elmwood Avenue stands as one of the most significant surviving industrial landmarks in western New York — the birthplace of one of America's most celebrated and prestigious automobiles. Founded in Buffalo in 1901, Pierce-Arrow grew from a manufacturer of bicycles and birdcages into the producer of the finest and most expensive motorcar in America, whose customers included presidents, royalty, and the ultra-wealthy elite of the Gilded Age and Jazz Era.

The company's Elmwood Avenue factory complex was constructed beginning in 1906 and expanded through the 1910s and 1920s. The multi-building campus exemplifies the "daylight factory" building type pioneered by industrial architect Albert Kahn for the Ford Motor Company — a rational system of reinforced concrete construction with vast windows that flooded the factory floor with natural light, improving working conditions and enabling precise manufacturing. The Pierce-Arrow buildings represent an early and significant adoption of this progressive industrial building type in Buffalo.

Pierce-Arrow automobiles were renowned for their quality, elegance, and engineering innovation. The company introduced the fender-mounted headlight — a feature that became a Pierce-Arrow trademark — and produced cars for U.S. presidents from William Howard Taft through Franklin D. Roosevelt. The factory at its peak employed thousands of workers and embodied Buffalo's status as a major center of American automobile manufacturing.

The Depression devastated Pierce-Arrow's market, and the company ceased production in 1938. The factory buildings survived and today house the Buffalo Transportation Pierce-Arrow Museum, which preserves a remarkable collection of Pierce-Arrow automobiles alongside exhibits on Buffalo's transportation history. The museum is a pilgrimage site for automotive historians and enthusiasts worldwide.`,
    architecturalDetails: [
      "Daylight factory concrete construction with expansive multi-pane industrial windows",
      "Reinforced concrete frame with flat slabs — early adoption of modern industrial building type",
      "Multi-building campus spanning several acres of the Elmwood Avenue industrial corridor",
      "Sawtooth roof sections providing northern light on factory floors",
      "Brick cladding with minimal classical ornament at entry bays",
      "Original administrative offices with period millwork",
      "Museum collection of historic Pierce-Arrow automobiles displayed in factory spaces",
    ],
    featuredImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Buffalo_Transportation_Pierce_Arrow_Museum.jpg/1280px-Buffalo_Transportation_Pierce_Arrow_Museum.jpg",
    images: [
      "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Buffalo_Transportation_Pierce_Arrow_Museum.jpg/1280px-Buffalo_Transportation_Pierce_Arrow_Museum.jpg",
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
  {
    name: "Downtown Buffalo",
    slug: "downtown-buffalo",
    description:
      "Buffalo's downtown core contains one of the most remarkable collections of commercial and civic architecture in America, from Gilded Age skyscrapers to Art Deco civic monuments.",
    character:
      "Beaux-Arts hotels, Chicago School office towers, Art Deco civic buildings, and Gothic Revival churches from the 1850s–1930s.",
  },
  {
    name: "East Aurora",
    slug: "east-aurora",
    description:
      "The village of East Aurora, eighteen miles southeast of Buffalo, was home to the Roycroft Arts and Crafts community — one of the most significant artistic movements in American history.",
    character:
      "Arts and Crafts campus buildings, Victorian vernacular commercial architecture, and early twentieth-century residential streetscapes.",
  },
  {
    name: "Niagara / Youngstown",
    slug: "niagara-youngstown",
    description:
      "The Niagara frontier, anchored by Old Fort Niagara at the mouth of the Niagara River, preserves three centuries of military and civic history at one of North America's most strategic locations.",
    character:
      "French Colonial fortifications, nineteenth-century military architecture, and Victorian-era commercial buildings.",
  },
  {
    name: "Derby / Lake Erie",
    slug: "derby-lake-erie",
    description:
      "The Lake Erie shoreline south of Buffalo, including the hamlet of Derby in the Town of Evans, contains some of the region's most spectacular lakefront historic properties.",
    character:
      "Prairie Style estates, Victorian summer cottages, and lakefront vernacular architecture from the 1880s–1930s.",
  },
  {
    name: "Chautauqua",
    slug: "chautauqua",
    description:
      "The Chautauqua Institution grounds constitute a National Historic Landmark of extraordinary completeness — a Victorian planned community devoted to education, religion, and the arts.",
    character:
      "Victorian stick-style and carpenter Gothic cottages, civic auditoriums, and institutional buildings from the 1870s–1930s.",
  },
  {
    name: "Medina",
    slug: "medina",
    description:
      "Medina, an Erie Canal town in Orleans County, preserves a remarkable concentration of canal-era commercial and civic architecture built from the distinctive local Medina sandstone.",
    character:
      "Canal-era commercial blocks, Beaux-Arts civic and railroad buildings, and Victorian residential architecture from the 1820s–1910s.",
  },
  {
    name: "Lockport",
    slug: "lockport",
    description:
      "Lockport owes its existence and name to the Erie Canal locks that conquered the Niagara Escarpment — one of the great engineering achievements of nineteenth-century America.",
    character:
      "Erie Canal industrial infrastructure, canal-era commercial architecture, and Victorian residential neighborhoods from the 1820s–1890s.",
  },
  {
    name: "Brockport",
    slug: "brockport",
    description:
      "Brockport, a Monroe County village on the Erie Canal, grew rapidly in the mid-nineteenth century as a prosperous agricultural and commercial center whose wealth is preserved in its fine Italianate and Greek Revival architecture.",
    character:
      "Italianate and Greek Revival residences and commercial blocks from the 1840s–1870s, reflecting canal-era prosperity.",
  },
  {
    name: "Fredonia",
    slug: "fredonia",
    description:
      "Fredonia, in Chautauqua County, claims historic distinction as the site of the nation's first natural gas well and preserves an exceptional collection of nineteenth-century civic and residential architecture.",
    character:
      "Richardsonian Romanesque civic buildings, Italianate commercial blocks, and Victorian residential architecture from the 1850s–1890s.",
  },
]
