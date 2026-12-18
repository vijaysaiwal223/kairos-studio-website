"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitText } from "@/components/ui/split-text";
import { SERVICE_OFFERINGS } from "@/data/home";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";

/** The cards ring the centred heading like the points of a pentagon, in data order. */
const CARD_POSITIONS = [
  "min-[1301px]:left-[5%] min-[1301px]:top-[15%]",
  "min-[1301px]:left-[79%] min-[1301px]:top-[25%]",
  "min-[1301px]:left-[17%] min-[1301px]:top-[67%]",
  "min-[1301px]:left-[42%] min-[1301px]:top-[4%]",
  "min-[1301px]:left-[67%] min-[1301px]:top-[64%]",
] as const;

export function ServiceOfferings() {
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const cards = gsap.utils.toArray<HTMLElement>(section.querySelectorAll("[data-offering-card]"));
    const media = gsap.matchMedia();

    media.add("(min-width: 1301px) and (prefers-reduced-motion: no-preference)", () => {
      // Bring the cards in from the top of the layout down, not in list order,
      // so the highest card on screen is the first to arrive.
      const byHeight = [...cards].sort((a, b) => a.offsetTop - b.offsetTop);
      gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          end: "top 10%",
          scrub: 0.65,
        },
      }).fromTo(byHeight,
        { y: (index: number) => 260 + index * 70, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1, stagger: 0.18, ease: "none" },
      );
    });

    media.add("(max-width: 1300px) and (prefers-reduced-motion: no-preference)", () => {
      cards.forEach((card) => {
        gsap.fromTo(card,
          { y: 120, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              end: "top 55%",
              scrub: 0.5,
            },
          },
        );
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="service-offerings-title"
      className="relative z-[1] bg-[var(--ink-ground)] px-[40px] font-sans text-white max-[700px]:px-[20px]"
    >
      <div className="border-x border-b border-white/10">
        <div className="relative mx-auto min-h-[901px] max-w-[1360px] overflow-hidden max-[1300px]:min-h-0 max-[1300px]:px-[32px] max-[1300px]:py-[100px] max-[700px]:px-[20px] max-[700px]:py-[72px]">
          <header className="absolute top-1/2 left-1/2 z-[1] flex w-[440px] max-w-[36%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center max-[1300px]:relative max-[1300px]:top-auto max-[1300px]:left-auto max-[1300px]:mx-auto max-[1300px]:mb-[72px] max-[1300px]:max-w-[540px] max-[1300px]:translate-none max-[700px]:mb-[48px] max-[700px]:w-full">
            <Eyebrow>Our expertise</Eyebrow>
            <SplitText
              tag="h2"
              id="service-offerings-title"
              className="mt-[12px] mb-0 text-[64px] leading-[1.13] font-normal tracking-[-0.055em] text-balance max-[1300px]:text-[clamp(44px,5vw,64px)] max-[700px]:text-[clamp(38px,9vw,52px)]"
            >
              Expert guidance and solutions
            </SplitText>
          </header>

          <ul className="m-0 list-none p-0 max-[1300px]:grid max-[1300px]:grid-cols-3 max-[1300px]:gap-[20px] max-[700px]:grid-cols-1 max-[700px]:gap-[24px]">
            {SERVICE_OFFERINGS.map((offering, index) => (
              <li
                key={offering.title}
                data-offering-card
                className={`absolute w-[220px] max-[1300px]:relative max-[1300px]:w-full ${CARD_POSITIONS[index]}`}
              >
                <div className="bg-white/8 p-[10px] text-white">
                  <div className="relative aspect-[10/11] w-full overflow-hidden bg-white">
                    <Image
                      src={offering.image}
                      alt={offering.imageAlt}
                      fill
                      sizes="(max-width: 700px) calc(100vw - 100px), (max-width: 1300px) 30vw, 200px"
                      className="object-cover"
                    />
                  </div>
                  <p className="m-0 mt-[12px] text-[16px] leading-[24px] tracking-[-0.02em]">{offering.title}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
