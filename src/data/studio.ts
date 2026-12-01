export interface CaseStudy {
  slug: string;
  index: string;
  client: string;
  title: string;
  discipline: "Branding" | "Web Platform" | "Motion" | "Product";
  year: string;
  impact: string;
  image: string;
  summary: string;
  deliverables: string[];
}

export const CASES: CaseStudy[] = [
  {
    slug: "solvik-lighting-rebrand",
    index: "01",
    client: "Solvik Lighting",
    title: "Sculpting Light Into Digital Form",
    discipline: "Branding",
    year: "2026",
    impact: "+164% Direct Web Revenue",
    image: "/images/case-1.jpg",
    summary:
      "Complete visual identity, bespoke typographic system, and tactile 3D product showcase for a Copenhagen architectural lighting house.",
    deliverables: ["Brand Architecture", "Custom Wordmark", "Design System", "Editorial Art Direction"],
  },
  {
    slug: "ember-culinary-flagship",
    index: "02",
    client: "Ember Collective",
    title: "Sensory Hospitality Experience",
    discipline: "Web Platform",
    year: "2026",
    impact: "3.2× Table Reservation Conversion",
    image: "/images/case-2.jpg",
    summary:
      "Cinematic dark-mode digital flagship pairing live-fire photography with sub-second Next.js booking choreography.",
    deliverables: ["UX Strategy", "Next.js App Router", "Motion Choreography", "Reservation UX"],
  },
  {
    slug: "mercer-architectural-monograph",
    index: "03",
    client: "Mercer Tower NY",
    title: "Interactive Penthouse Monograph",
    discipline: "Product",
    year: "2025",
    impact: "$92M Sold Out in 90 Days",
    image: "/images/case-3.jpg",
    summary:
      "Bespoke digital sales gallery and interactive floorplate explorer for a 44-story Tribeca residential tower.",
    deliverables: ["Interactive Product UI", "3D Floorplan Explorer", "Private Broker Portal"],
  },
  {
    slug: "aarhus-craft-film-system",
    index: "04",
    client: "Aarhus Makers",
    title: "Kinetic Craft Identity System",
    discipline: "Motion",
    year: "2025",
    impact: "2.4M Organic Campaign Views",
    image: "/images/case-4.jpg",
    summary:
      "Variable typography and kinetic motion guidelines celebrating Danish joinery across web, print, and exhibition installations.",
    deliverables: ["Motion Language", "Kinetic Typography", "Exhibition Microsite"],
  },
];

export const SERVICES = [
  {
    num: "01",
    name: "Brand Systems & Identity",
    desc: "Positioning, bespoke logotypes, typographic hierarchies, and comprehensive brand guidelines built to stand apart.",
  },
  {
    num: "02",
    name: "Flagship Web Platforms",
    desc: "High-craft Next.js & TypeScript engineering with buttery 60fps Framer Motion interactions and sub-second loads.",
  },
  {
    num: "03",
    name: "Digital Product & Design Systems",
    desc: "Scalable Figma-to-React component libraries, interactive dashboards, and enterprise UX architecture.",
  },
  {
    num: "04",
    name: "Art Direction & Motion",
    desc: "Editorial photography direction, launch films, kinetic typography, and interactive campaign microsites.",
  },
];
