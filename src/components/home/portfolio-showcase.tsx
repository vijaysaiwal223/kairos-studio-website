import Image from "next/image";

import { Eyebrow } from "@/components/ui/eyebrow";
import { GuideRailBlinks, GuideRuleBlink } from "@/components/ui/guide-blinks";
import { SplitText } from "@/components/ui/split-text";
import { TrophyModel } from "@/components/ui/trophy-model";

/**
 * Ported from the legacy site's "portfolio" sticky-scroll block: a pinned
 * image on one side while a short project story scrolls past on the other,
 * alternating sides between projects. Content is drawn from the real project
 * records rather than the legacy's placeholder copy.
 */
/** The trophies, as 3D models from public/website-trophies. Each story picks its own mix. */
const TROPHY = {
  archdaily: { name: "ArchDaily Building of the Year", model: "/website-trophies/archdaily-building-of-the-year.glb" },
  masterprize: { name: "Architecture MasterPrize", model: "/website-trophies/architecture-masterprize.glb" },
  kyoorius: { name: "Kyoorius Blue Elephant", model: "/website-trophies/kyoorius-blue-elephant.glb" },
  adca: { name: "Architecture & Design Collaborative Awards", model: "/website-trophies/adca-2026-final.glb" },
} as const;

const STORIES = [
  {
    slug: "casa-pura-vida",
    title: "Casa Pura Vida",
    location: "Pacific coast, Mexico",
    architect: "Zozaya Arquitectos",
    summary:
      "A house held between the palm canopy and the sea. Heavy in plan, weightless in section — the roof does the work, and the walls step back until the building is mostly threshold.",
    body: "The site gives more than a plan can hold: a beach edge, a run of palms, a prevailing wind that arrives from one direction all year. The response is not a volume placed on the ground but a roof lifted over it, with the living floor slid underneath.",
    pinnedImage: {
      src: "/projects/casa-pura-vida/feature-01.jpg",
      alt: "Living terrace under a deep timber soffit, opening to the pool and palms",
    },
    mediumImage: {
      src: "/projects/casa-pura-vida/gallery-02.jpg",
      alt: "Kitchen with a fluted stone island and dark timber cabinetry",
    },
    smallImage: {
      src: "/projects/casa-pura-vida/gallery-05.jpg",
      alt: "Two-storey rendered facade shaded by a timber canopy above desert planting",
    },
    awards: [TROPHY.kyoorius, TROPHY.archdaily],
  },
  {
    slug: "house-klaus",
    title: "House Klaus",
    location: "Western Cape, South Africa",
    architect: "Neo Architects",
    summary:
      "The brief called for a contemporary six-bedroom coastal residence on a steeply sloping site, built to hold panoramic sea views without fighting the land it sits on.",
    body: "The architectural concept is founded on the idea of Fragmented Living — a collection of distinct spatial volumes composed to respond to the site's dramatic topography, panoramic ocean views and indigenous landscape, rather than one monolithic form.",
    pinnedImage: {
      src: "/projects/house-klaus/coastal-slope.jpg",
      alt: "The house on its fynbos slope, glazed gable turned to the open sea",
    },
    mediumImage: {
      src: "/projects/house-klaus/green-roof-pavilion.jpg",
      alt: "A glazed pavilion under a low gable, its roof and terrace planted with fynbos",
    },
    smallImage: {
      src: "/projects/house-klaus/outdoor-living.jpg",
      alt: "The sheltered outdoor room, its seating turned to the fire and the pool beyond",
    },
    awards: [TROPHY.adca, TROPHY.archdaily, TROPHY.masterprize],
  },
  {
    slug: "poznan-apartment",
    title: "Poznań Apartment",
    location: "Poznań, Poland",
    architect: "Małgorzata Zboina",
    summary:
      "A 119 m² apartment in Poznań, completed in 2024. Warm oak, soft curves and confident colour turn each room into a calm, personal retreat.",
    body: "Arched headboards in coral and terracotta anchor the bedrooms, a burl-wood island gathers the kitchen and dining space, and fluted glass screens divide the rooms while letting the light carry through.",
    pinnedImage: {
      src: "/projects/poznan-apartment/bedroom.jpg",
      alt: "Bedroom with an arched terracotta headboard, a red-fringed bed and pale blue cushions",
    },
    mediumImage: {
      src: "/projects/poznan-apartment/dining-kitchen.jpg",
      alt: "Oval dining table under sculptural pendant lights, with a burl-wood kitchen island beyond",
    },
    smallImage: {
      src: "/projects/poznan-apartment/living-room.jpg",
      alt: "Living room with olive armchairs, a curved cream sofa and herringbone oak floors",
    },
    awards: [TROPHY.masterprize, TROPHY.adca],
  },
] as const;

export function PortfolioShowcase() {
  return (
    <section id="portfolio" aria-labelledby="hp-portfolio-heading" className="relative bg-[var(--ink-ground)] px-[40px] font-[family-name:var(--font-geist)] text-white max-[700px]:px-[20px]">
      <GuideRailBlinks />
      <div className="relative border-x border-white/10">
        <div className="relative flex items-center justify-center border-b border-white/10 px-[20px] py-[40px] text-center">
          <GuideRuleBlink className="right-0 bottom-0 left-0 z-[3]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-[660px] -translate-x-1/2 border-x border-white/10 max-[700px]:hidden" />
          <div className="relative z-10 flex max-w-[660px] flex-col items-center">
            <Eyebrow>Portfolio</Eyebrow>
            <SplitText tag="h2" id="hp-portfolio-heading" className="mt-[12px] max-w-[578px] text-[48px] leading-[56px] font-normal tracking-[-0.02em] max-[700px]:text-[38px] max-[700px]:leading-[44px] max-[480px]:text-[32px] max-[480px]:leading-[38px]">
              Three projects,<br className="max-[480px]:hidden" /> told in full.
            </SplitText>
            <p className="mt-[12px] max-w-[620px] text-[16px] leading-[24px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
              A closer look at how a brief becomes a building — from the first response to the site to the details that carry it through.
            </p>
          </div>
        </div>

        {STORIES.map((story, index) => (
          <div
            key={story.slug}
            className={`flex gap-[32px] border-b border-white/10 px-[24px] py-[64px] last:border-b-0 max-[900px]:flex-col max-[900px]:gap-[40px] max-[900px]:px-[20px] max-[900px]:py-[48px] ${index % 2 === 1 ? "flex-row-reverse" : ""}`}
          >
            <div className="sticky top-[40px] h-[90vh] max-h-[760px] min-h-[420px] w-1/2 shrink-0 self-start max-[900px]:static max-[900px]:h-[56vw] max-[900px]:max-h-none max-[900px]:min-h-[260px] max-[900px]:w-full">
              <div className="relative h-full w-full overflow-hidden">
                <Image src={story.pinnedImage.src} alt={story.pinnedImage.alt} fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute bottom-[16px] left-[16px] font-[family-name:var(--font-geist-mono)] text-[13px] leading-[18px] tracking-[0.1em] text-white/85 uppercase">
                  {story.architect}
                </span>
              </div>
            </div>

            <div className="flex w-1/2 flex-col items-start gap-[32px] max-[900px]:w-full">
              <div>
                <span className="font-[family-name:var(--font-geist-mono)] text-[14px] leading-[20px] tracking-[0.12em] text-[#FF9152] uppercase">
                  {story.location}
                </span>
                <h3 className="mt-[8px] text-[40px] leading-[48px] tracking-[-0.02em] max-[480px]:text-[30px] max-[480px]:leading-[36px]">{story.title}</h3>
                <p className="mt-[16px] max-w-[480px] text-[16px] leading-[24px] text-white/80">{story.summary}</p>
              </div>

              {story.awards.length > 0 && (
                <ul aria-label={`${story.title} awards`} className="m-0 grid w-full list-none grid-cols-4 gap-[16px] max-[560px]:grid-cols-2 max-[560px]:gap-y-[24px] p-0 max-[480px]:gap-[8px]">
                  {story.awards.map((award) => (
                    <li key={award.name} className="flex flex-col items-center text-center">
                      <TrophyModel src={award.model} label={`${award.name} trophy`} className="aspect-square w-[60%] max-w-[96px]" />
                      <span className="mt-[4px] font-[family-name:var(--font-geist-mono)] text-[11px] leading-[15px] tracking-[0.1em] text-white/70 uppercase text-balance max-[480px]:text-[10px]">
                        {award.name}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image src={story.mediumImage.src} alt={story.mediumImage.alt} fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" />
              </div>

              <p className="max-w-[480px] text-[16px] leading-[24px] text-white/80">{story.body}</p>

              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image src={story.smallImage.src} alt={story.smallImage.alt} fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
