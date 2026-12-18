export const ARCHITECTS = [
  {
    slug: "zz-architects",
    name: "ZZ Architects",
    description: "Architecture and interiors shaped by craft, detail and the people who use each space.",
    bio: ["Architecture and interiors shaped by craft, detail and the people who use each space."],
    portrait: "/home/architect-spotlight/zz-architects.png",
    portraitPosition: "center 35%",
    projects: [
      { id: "zz-coastal", title: "Selected work 01", image: "/home/architect-spotlight/background.png", alt: "Coastal residence opening onto an ocean terrace", tags: [] },
      { id: "zz-luxury", title: "Selected work 02", image: "/home/architect-spotlight/zz-luxury-background.png", alt: "Luxury architectural interior by ZZ Architects", tags: [] },
    ],
  },
  {
    slug: "sanjay-puri-architects",
    name: "Sanjay Puri Architects",
    description: "Sustainable, contextual designs across educational, retail and residential spaces.",
    bio: ["Sustainable, contextual designs across educational, retail and residential spaces."],
    portrait: "/home/architect-spotlight/sanjay-portrait.png",
    portraitPosition: "center",
    projects: [
      { id: "sanjay-selected", title: "Selected work 01", image: "/home/architect-spotlight/sanjay-background.png", alt: "Architectural project by Sanjay Puri Architects", tags: [] },
    ],
  },
  {
    slug: "ronak-chugh",
    name: "Ronak Chugh",
    description: "Explore Ronak Chugh's profile and selected work.",
    bio: [
      "Ronak Chugh is a director working with 1st December Films. He directed the seven-film Google Gemini campaign (2026), which grounds AI in everyday Indian moments from GST filings to passport queues, and the Malaysia Airlines 'Cricket at 30,000 Feet' film with the Mumbai Indians.",
      "His wider body of work spans commercials, music videos and narrative film, including 'The Unfiltered History Tour' for Vice, among the most awarded campaigns in Indian advertising history, as well as campaigns for Swiggy, Uber and UCB.",
    ],
    portrait: null,
    portraitPosition: "center",
    projects: [
      { id: "jumeirah-marsa-01", title: "Jumeirah Marsa Al Arab, Dubai", image: null, alt: "", tags: ["Interior", "Hotel", "UAE", "2026"] },
      { id: "jumeirah-marsa-02", title: "Jumeirah Marsa Al Arab, Dubai", image: null, alt: "", tags: ["Interior", "Hotel", "UAE", "2026"] },
    ],
  },
] as const;
