import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { GuideRailBlinks, GuideRuleBlink } from "@/components/ui/guide-blinks";
import { SectionDivider } from "@/components/ui/section-divider";
import { ARCHITECTS } from "@/data/architects";

export const metadata: Metadata = {
  title: "Architects | kai.ros Studio",
  description: "Meet the architects and creative collaborators in the kai.ros Studio network.",
};

export default function ArchitectsPage() {
  return (
    <main className="bg-[var(--ink-ground)] font-[family-name:var(--font-geist)] text-white">
      <section aria-labelledby="architects-title" className="relative px-[40px] max-[700px]:px-[20px]">
        <GuideRailBlinks />
        <div className="border-x border-white/10">
          <header className="relative border-b border-white/10 px-[40px] pt-[80px] pb-[72px] max-[700px]:px-[20px] max-[700px]:pt-[72px] max-[700px]:pb-[56px]">
            <GuideRuleBlink className="right-0 bottom-0 left-0" />
            <p className="font-[family-name:var(--font-geist-mono)] text-[14px] leading-[20px] tracking-[0.11em] uppercase text-white/60">Our architect network</p>
            <h1 id="architects-title" className="mt-[16px] max-w-[900px] text-[clamp(48px,6vw,88px)] leading-[1.05] font-normal tracking-[-0.05em]">
              Architects
            </h1>
            <p className="mt-[24px] max-w-[640px] text-[18px] leading-[28px] text-white/65 max-[700px]:text-[16px] max-[700px]:leading-[24px]">
              Meet the people and practices in our network. Explore their work and find the point of view that fits your project.
            </p>
          </header>

          <div className="grid grid-cols-3 gap-[40px] border-b border-white/10 p-[40px] max-[1100px]:grid-cols-2 max-[700px]:grid-cols-1 max-[700px]:p-[20px]">
            {ARCHITECTS.map((architect) => (
              <Link
                key={architect.slug}
                href={`/architects/${architect.slug}`}
                className="group block min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF9152]"
                aria-label={`View ${architect.name}'s profile`}
              >
                <div className="relative aspect-[4/3] overflow-hidden border border-white/10 p-[16px] transition-colors duration-300 group-hover:border-[#FF9152]/70 group-focus-visible:border-[#FF9152]">
                  <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-10 size-[17px] border-t border-l border-[#FF9152]" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 z-10 size-[17px] border-t border-r border-[#FF9152]" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 z-10 size-[17px] border-b border-l border-[#FF9152]" />
                  <span aria-hidden="true" className="pointer-events-none absolute right-0 bottom-0 z-10 size-[17px] border-r border-b border-[#FF9152]" />
                  <div className="relative h-full w-full overflow-hidden bg-[#d9d9d9]">
                    {architect.portrait && (
                      <Image
                        src={architect.portrait}
                        alt={`Portrait of ${architect.name}`}
                        fill
                        sizes="(max-width: 700px) calc(100vw - 80px), (max-width: 1100px) 45vw, 30vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none"
                        style={{ objectPosition: architect.portraitPosition }}
                      />
                    )}
                  </div>
                </div>
                <div className="mt-[20px] flex items-start justify-between gap-[20px]">
                  <h2 className="text-[clamp(24px,2vw,32px)] leading-[1.2] font-normal tracking-[-0.03em]">{architect.name}</h2>
                  <span aria-hidden="true" className="pt-[3px] font-[family-name:var(--font-geist-mono)] text-[24px] leading-none text-[#FF9152] transition-transform duration-300 group-hover:translate-x-[5px] motion-reduce:transform-none">↗</span>
                </div>
                <p className="mt-[12px] max-w-[440px] text-[16px] leading-[24px] text-white/60">{architect.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <SectionDivider />
    </main>
  );
}
