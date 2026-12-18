import Image from "next/image";

import { Eyebrow } from "@/components/ui/eyebrow";
import { GuideRailBlinks, GuideRuleBlink } from "@/components/ui/guide-blinks";
import { SplitText } from "@/components/ui/split-text";

type GridItem = {
  title: string;
  location: string;
  image: string;
  alt: string;
  shape: "square" | "wide" | "tall";
};

/**
 * Ported from the legacy site's `.projects__grid` masonry: cells of three
 * fixed shapes (square, wide, tall) with a hover reveal. The legacy markup
 * pointed at another studio's project photography (gnb-architects.com); this
 * version draws only from kai.ros's own project records.
 */
const GRID_ITEMS: GridItem[] = [
  { title: "Casa Pura Vida", location: "Pacific coast, Mexico", image: "/projects/casa-pura-vida/gallery-02.jpg", alt: "Kitchen with a fluted stone island and dark timber cabinetry", shape: "square" },
  { title: "House Klaus", location: "Western Cape, South Africa", image: "/projects/house-klaus/coastal-slope.jpg", alt: "The house on its fynbos slope, glazed gable turned to the open sea", shape: "wide" },
  { title: "Casa Pura Vida", location: "Pacific coast, Mexico", image: "/projects/casa-pura-vida/feature-02.jpg", alt: "The house among palms, its pool terrace set against the hillside beyond", shape: "wide" },
  { title: "House Klaus", location: "Western Cape, South Africa", image: "/projects/house-klaus/entry-walk.jpg", alt: "The entry walk, stone paving set in gravel between a rubble wall and planting", shape: "tall" },
  { title: "House Klaus", location: "Western Cape, South Africa", image: "/projects/house-klaus/approach.jpg", alt: "The approach, the garage cut into the slope below the planted roofs and the sea", shape: "wide" },
  { title: "Casa Pura Vida", location: "Pacific coast, Mexico", image: "/projects/casa-pura-vida/gallery-01.jpg", alt: "Planted walkway running beside full-height glazing under a timber soffit", shape: "tall" },
  { title: "House Klaus", location: "Western Cape, South Africa", image: "/projects/house-klaus/outdoor-living.jpg", alt: "The sheltered outdoor room, its seating turned to the fire and the pool beyond", shape: "wide" },
  { title: "Casa Villa", location: "Residential", image: "/home/portfolio/casa-villa.jpg", alt: "Sunlit double-height living room at Casa Villa", shape: "wide" },
];

const SHAPE_CLASSES: Record<GridItem["shape"], string> = {
  square: "col-span-1 row-span-1",
  wide: "col-span-2 row-span-1",
  tall: "col-span-1 row-span-2",
};

function GridCell({ item }: { item: GridItem }) {
  const content = (
    <>
      <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100 max-[700px]:opacity-100" />
      <div className="absolute inset-0 flex flex-col justify-end p-[20px] opacity-0 transition-opacity duration-400 group-hover:opacity-100 max-[700px]:opacity-100">
        <h3 className="text-[22px] leading-[27px] tracking-[-0.02em] text-white">{item.title}</h3>
        <p className="mt-[4px] font-[family-name:var(--font-geist-mono)] text-[12px] leading-[17px] tracking-[0.08em] text-white/75 uppercase">{item.location}</p>
      </div>
      <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 size-[14px] border-t border-l border-[#FF9152] opacity-0 transition-opacity duration-400 group-hover:opacity-100 max-[700px]:opacity-100" />
      <span aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 size-[14px] border-r border-b border-[#FF9152] opacity-0 transition-opacity duration-400 group-hover:opacity-100 max-[700px]:opacity-100" />
    </>
  );

  const className = `group relative block overflow-hidden border border-white/10 bg-white/5 ${SHAPE_CLASSES[item.shape]} max-[700px]:col-span-1 max-[700px]:row-span-1`;

  return (
    <div className={className}>
      {content}
    </div>
  );
}

export function ProjectGrid() {
  return (
    <section id="project-grid" aria-labelledby="hp-project-grid-heading" className="relative bg-[var(--ink-ground)] px-[40px] font-[family-name:var(--font-geist)] text-white max-[700px]:px-[20px]">
      <GuideRailBlinks />
      <div className="relative border-x border-white/10">
        <div className="relative flex items-center justify-center border-b border-white/10 px-[20px] py-[40px] text-center">
          <GuideRuleBlink className="right-0 bottom-0 left-0 z-[3]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-[660px] -translate-x-1/2 border-x border-white/10 max-[700px]:hidden" />
          <div className="relative z-10 flex max-w-[660px] flex-col items-center">
            <Eyebrow>More from the portfolio</Eyebrow>
            <SplitText tag="h2" id="hp-project-grid-heading" className="mt-[12px] max-w-[578px] text-[48px] leading-[56px] font-normal tracking-[-0.02em] max-[700px]:text-[38px] max-[700px]:leading-[44px] max-[480px]:text-[32px] max-[480px]:leading-[38px]">
              Every build,<br className="max-[480px]:hidden" /> from every angle.
            </SplitText>
          </div>
        </div>

        <div className="grid grid-cols-3 auto-rows-[260px] gap-[24px] p-[24px] max-[900px]:auto-rows-[220px] max-[700px]:grid-cols-1 max-[700px]:auto-rows-[260px] max-[700px]:gap-[16px] max-[700px]:p-[16px]">
          {GRID_ITEMS.map((item, index) => (
            <GridCell key={`${item.image}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
