import Image from "next/image";

import { Eyebrow } from "@/components/ui/eyebrow";
import { GuideRailBlinks, GuideRuleBlink } from "@/components/ui/guide-blinks";
import { SiteCta } from "@/components/ui/site-cta";
import { SplitText } from "@/components/ui/split-text";

const CORNERS = [
  { position: "top-0 left-0", src: "/home/expertise/thumbnail-corner-top-left.svg" },
  { position: "top-0 right-0", src: "/home/expertise/thumbnail-corner-top-right.svg" },
  { position: "bottom-0 left-0", src: "/home/expertise/thumbnail-corner-bottom-left.svg" },
  { position: "bottom-0 right-0", src: "/home/expertise/thumbnail-corner-bottom-right.svg" },
] as const;

/** The dotted world map of the kai.ros network, framed in the homepage's guide grid. */
export function GlobalNetwork() {
  return (
    <section
      id="global-network"
      aria-labelledby="global-network-heading"
      className="relative z-[2] bg-[var(--ink-ground)] px-[40px] font-[family-name:var(--font-geist)] text-white max-[700px]:px-[20px]"
    >
      <GuideRailBlinks />
      <div className="border-x border-white/10">
        <header className="relative flex items-center justify-center border-b border-white/10">
          <GuideRuleBlink className="right-0 bottom-0 left-0 z-[3]" />
          <div className="flex w-[660px] max-w-full flex-col items-center justify-center border-x border-white/10 px-[40px] py-[40px] text-center max-[700px]:border-x-0 max-[700px]:px-[20px]">
            <Eyebrow>Our network</Eyebrow>
            <SplitText tag="h2" id="global-network-heading" className="mt-[12px] max-w-[578px] text-[48px] leading-[56px] font-normal tracking-[-0.02em] text-balance max-[700px]:text-[38px] max-[700px]:leading-[44px] max-[480px]:text-[32px] max-[480px]:leading-[38px]">
              Local insight, wherever you build.
            </SplitText>
            <p className="mt-[12px] max-w-[578px] text-[16px] leading-[24px] max-[480px]:text-[14px] max-[480px]:leading-[21px]">
              kai.ros works with architects and specialists across regions, so every project is shaped by people who know the place and the craft.
            </p>
          </div>
        </header>

        <div className="relative overflow-hidden border-b border-white/10 px-[40px] py-[64px] max-[700px]:px-[12px] max-[700px]:py-[32px]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 max-[700px]:hidden">
            <span className="absolute inset-y-0 left-[calc(50%-330px)] w-px bg-white/10" />
            <span className="absolute inset-y-0 right-[calc(50%-330px)] w-px bg-white/10" />
            <span className="absolute top-1/2 right-0 left-0 h-px bg-white/[0.06]" />
          </div>

          <div className="relative mx-auto w-full max-w-[1200px] border border-white/10 bg-[var(--ink-ground)] p-[24px] max-[700px]:p-[12px]">
            <Image
              src="/home/global-network-map.svg"
              alt="Dotted world map marking the cities where the kai.ros network works"
              width={1440}
              height={822}
              unoptimized
              className="block h-auto w-full"
            />
            {CORNERS.map((corner) => (
              <Image key={corner.src} src={corner.src} alt="" width={17} height={17} className={`pointer-events-none absolute ${corner.position}`} />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between gap-[24px] px-[40px] py-[24px] max-[700px]:flex-col max-[700px]:items-start max-[700px]:px-[20px]">
          <p className="m-0 flex items-center gap-[12px] font-[family-name:var(--font-geist-mono)] text-[14px] leading-[20px] tracking-[1.68px] text-[#a8a8a8] uppercase">
            <span aria-hidden="true" className="size-[8px] shrink-0 bg-[#FF9152]" />
            Network partner
          </p>
          <SiteCta href="/architects">Architects</SiteCta>
        </div>
      </div>
    </section>
  );
}
