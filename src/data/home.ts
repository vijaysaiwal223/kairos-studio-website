/** Content for the active homepage sections. */

/** The six steps of the kai.ros Execution Model, paired with the Kairos process animations. */
type Offering = { title: string; body: string; video: string; poster: string };

export const OFFERINGS: Offering[] = [
  {
    title: "Architect Onboarding",
    body: "We curate and onboard world-class international architects into our collaborative ecosystem.",
    video: "/home/Kairos%20Process%20WebM/01_Kairos_Idea.webm",
    poster: "/home/Kairos%20Process%20WebM/01_Kairos_Idea.jpg",
  },
  {
    title: "Portfolio Curation",
    body: "We showcase each architect's expertise and match design sensibilities with client aspirations.",
    video: "/home/Kairos%20Process%20WebM/02_Kairos_Strategy.webm",
    poster: "/home/Kairos%20Process%20WebM/02_Kairos_Strategy.jpg",
  },
  {
    title: "Project Matchmaking",
    body: "We connect the right architect with the right project based on style, scale and vision.",
    video: "/home/Kairos%20Process%20WebM/03_Kairos_Design.webm",
    poster: "/home/Kairos%20Process%20WebM/03_Kairos_Design.jpg",
  },
  {
    title: "Design Co-Creation",
    body: "A collaborative design process that integrates local expertise.",
    video: "/home/Kairos%20Process%20WebM/04_Kairos_Development.webm",
    poster: "/home/Kairos%20Process%20WebM/04_Kairos_Development.jpg",
  },
  {
    title: "Execution & Delivery",
    body: "We manage on-ground execution, quality control and timely project completion.",
    video: "/home/Kairos%20Process%20WebM/05_Kairos_Execution.webm",
    poster: "/home/Kairos%20Process%20WebM/05_Kairos_Execution.jpg",
  },
  {
    title: "Global Showcase",
    body: "We amplify project visibility and architect recognition through strategic marketing.",
    video: "/home/Kairos%20Process%20WebM/06_Kairos_Delivery.webm",
    poster: "/home/Kairos%20Process%20WebM/06_Kairos_Delivery.jpg",
  },
];

/** Service categories in the Figma 25:470 overview. */
export const SERVICES = [
  {
    title: "Strategy / Consulting",
    heading: "A clear direction for every decision that follows.",
    body: "We test the possibilities, sharpen the brief and bring the right people together so each project begins with purpose.",
    image: "/home/expertise/consulting-figma.png",
  },
  {
    title: "Design",
    heading: "Spaces shaped around the people who use them.",
    body: "We guide the creative work from first concept to considered detail, balancing imagination with the needs of the place.",
    image: "/home/expertise/interior.jpg",
  },
  {
    title: "Project Management",
    heading: "One team, one plan, every detail in view.",
    body: "We keep architects, specialists, budgets and decisions aligned throughout the project, with a clear point of contact.",
    image: "/home/expertise/procurement.jpg",
  },
  {
    title: "Execution",
    heading: "The design intent carried through to the site.",
    body: "We coordinate the work on the ground, resolve details as they arise and keep delivery moving toward the shared vision.",
    image: "/home/expertise/architecture.jpg",
  },
  {
    title: "Bespoke / End-to-End Solutions",
    heading: "A complete service shaped around your ambition.",
    body: "From the earliest conversation to final handover, we assemble the right expertise and guide the entire journey.",
    image: "/home/expertise/marketing.jpg",
  },
] as const;

/** Project types from the original service offering section. */
export const SERVICE_OFFERINGS = [
  {
    title: "Interior Design",
    body: "Spaces shaped around the way people live, work and gather.",
    image: "/home/expertise/interior-design.png",
    outline: "/home/expertise/interior-design-outline.png",
    imageAlt: "Bedroom with a lit headboard and floor-length curtains",
  },
  {
    title: "Commercial Spaces",
    body: "Places that express a business clearly and work for the people inside them.",
    image: "/home/expertise/commercial-spaces.jpg",
    outline: "/home/expertise/commercial-spaces-outline.png",
    imageAlt: "Terracotta retail interior with skylights, garment rails and a stone display plinth",
  },
  {
    title: "Residential Architecture",
    body: "Homes responsive to their site and the rhythms of everyday life.",
    image: "/home/expertise/residential-architecture.jpg",
    outline: "/home/expertise/residential-architecture-outline.png",
    imageAlt: "A long timber-roofed house on a concrete base, set among mature trees",
  },
  {
    title: "Workplace Design",
    body: "Offices and meeting rooms that help teams think, focus and work together.",
    image: "/home/expertise/consulting.jpg",
    imageAlt: "Dark boardroom with leather chairs beneath a glowing orange grid ceiling",
  },
  {
    title: "Luxury Villas",
    body: "Private homes set into their landscape, from first sketch to final detail.",
    image: "/home/expertise/architecture.jpg",
    imageAlt: "Modern white villa terraced into a hillside vineyard",
  },
] as const;
