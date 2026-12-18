"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";

import { FlowingDots } from "@/components/ui/flowing-dots";
import { GuideRailBlinks } from "@/components/ui/guide-blinks";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";

const CORNERS = [
  { src: "/home/founder/corner-top-left.svg", position: "top-0 left-0" },
  { src: "/home/founder/corner-top-right.svg", position: "top-0 right-0" },
  { src: "/home/founder/corner-bottom-left.svg", position: "bottom-0 left-0" },
  { src: "/home/founder/corner-bottom-right.svg", position: "bottom-0 right-0" },
] as const;

/**
 * The founder photos, bottom of the pile first. Each one lands on the last as
 * the section is scrolled, tilted alternately left and right.
 * Each founder's name and role swap in with their photo.
 * TODO: Himanshu Jaswal's photo is still a placeholder.
 */
const FOUNDERS = [
  { name: "Lovenish Jindal", role: "Co-founder & CEO", src: "/images/Lovnish Jindal.png", tilt: -4 },
  { name: "Himanshu Jaswal", role: "Co-founder", src: "/home/founder/portrait.png", tilt: 3.5 },
  { name: "Rishabh Jain", role: "Co-founder", src: "/images/Rishabh Jain.png", tilt: -2.5 },
  { name: "Sanjiv Jindal", role: "Co-founder", src: "/images/Sanjiv Jindal.png", tilt: 2 },
] as const;

/** Figma 131:1601 — founder photos between a short statement and attribution. */
export function Founder() {
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const incoming = gsap.utils.toArray<HTMLElement>("[data-founder-photo]", section).slice(1);
    const names = gsap.utils.toArray<HTMLElement>("[data-founder-name]", section);
    const media = gsap.matchMedia();

    // The caption always names the photo on top of the pile. It is worked out
    // from the timeline's playhead on every update rather than tweened along
    // with it, so it cannot drift from the photos whatever the scroll does.
    const cleanups: (() => void)[] = [];
    let shown = 0;
    const showCaption = (next: number) => {
      if (next === shown) return;
      const direction = next > shown ? 1 : -1;
      gsap.to(names[shown], { autoAlpha: 0, y: -10 * direction, duration: 0.25, ease: "power1.in", overwrite: true });
      gsap.fromTo(
        names[next],
        { autoAlpha: 0, y: 10 * direction },
        { autoAlpha: 1, y: 0, duration: 0.3, delay: 0.1, ease: "power1.out", overwrite: true },
      );
      shown = next;
    };

    // Each photo slides up from below the frame, turning a little further
    // than its resting tilt, and settles on top of the pile.
    const deal = (timeline: gsap.core.Timeline) => {
      incoming.forEach((photo, index) => {
        const tilt = Number(photo.dataset.tilt);
        timeline.fromTo(
          photo,
          { y: () => window.innerHeight * 0.9, rotation: tilt * 3 },
          { y: 0, rotation: tilt, duration: 1, ease: "power2.out" },
          index * 1.15,
        );
      });
      // A photo counts as on top once it is most of the way down. Check on
      // every update and after each refresh: a page that loads already
      // scrolled past jumps the photos into place without an update.
      const sync = () => {
        const time = timeline.time();
        showCaption(incoming.filter((_, index) => time >= index * 1.15 + 0.5).length);
      };
      timeline.eventCallback("onUpdate", sync);
      ScrollTrigger.addEventListener("refresh", sync);
      cleanups.push(() => ScrollTrigger.removeEventListener("refresh", sync));
      return timeline;
    };

    // Hold the section mid-screen while the photos are dealt.
    media.add("(min-width: 1001px) and (prefers-reduced-motion: no-preference)", () => {
      deal(
        gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "center center",
            end: () => `+=${window.innerHeight * 1.6}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }),
      ).to({}, { duration: 0.3 });
    });

    // Narrow screens stack the layout and scroll natively, where pinning
    // stutters: deal the photos as the section passes through instead.
    media.add("(max-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
      deal(
        gsap.timeline({
          scrollTrigger: { trigger: section, start: "top 60%", end: "bottom 70%", scrub: 0.5, invalidateOnRefresh: true },
        }),
      );
    });

    return () => {
      media.revert();
      cleanups.forEach((cleanup) => cleanup());
      gsap.set(names, { clearProps: "all" });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Founder"
      className="relative h-[800px] bg-[var(--ink-ground)] px-[40px] font-sans text-white max-[1000px]:h-auto max-[700px]:px-[20px]"
    >
      <GuideRailBlinks />
      <div className="relative flex h-full items-center justify-around overflow-hidden border-x border-white/10 max-[1000px]:flex-col max-[1000px]:gap-[36px] max-[1000px]:px-[40px] max-[1000px]:py-[64px] max-[700px]:px-[24px]">
        <FlowingDots className="absolute inset-0 h-full w-full" />
        <p className="relative z-[1] m-0 max-w-[399px] min-w-0 flex-[1_1_0] text-[16px] leading-[24px] tracking-[1px] max-[1000px]:order-2 max-[1000px]:w-full max-[1000px]:flex-none max-[1000px]:text-center">
          “Better spaces begin with the right people. We bring them together around one shared vision, then guide every decision with clarity and care.”
        </p>

        <div className="relative z-0 h-[450px] w-[400px] max-w-full shrink-0 max-[1000px]:order-1 max-[700px]:aspect-[400/450] max-[700px]:h-auto">
          {FOUNDERS.map((photo, index) => (
            <div
              key={index}
              data-founder-photo
              data-tilt={photo.tilt}
              style={{ transform: `rotate(${photo.tilt}deg)` }}
              className="absolute inset-0 border border-white/10 bg-[var(--ink-ground)] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)] will-change-transform"
            >
              <div className="absolute inset-x-[15px] inset-y-[16.5px] overflow-hidden">
                <Image
                  src={photo.src}
                  alt={`${photo.name}, ${photo.role.toLowerCase()} of kai.ros Studio`}
                  fill
                  sizes="(max-width: 700px) calc(100vw - 118px), 370px"
                  className="object-cover object-[50%_20%]"
                />
              </div>
              {CORNERS.map((corner) => (
                <Image
                  key={corner.src}
                  src={corner.src}
                  alt=""
                  width={17}
                  height={17}
                  className={`pointer-events-none absolute ${corner.position}`}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Every caption shares one grid cell so the swap never shifts the layout; with reduced motion they list one under another. */}
        <div className="relative z-[1] grid max-w-[400px] min-w-0 flex-[1_1_0] font-mono text-[14px] leading-[24px] tracking-[1px] uppercase motion-safe:[&>p]:[grid-area:1/1] motion-reduce:gap-[8px] max-[1000px]:order-3 max-[1000px]:w-full max-[1000px]:flex-none">
          {FOUNDERS.map((founder, index) => (
            <p
              key={founder.name}
              data-founder-name
              // Only the first caption shows until the scroll brings the others in;
              // hidden here, not only from script, so they never pile up on load.
              className={`m-0 flex items-start gap-[8px] max-[700px]:flex-wrap max-[700px]:justify-center max-[700px]:text-center ${index > 0 ? "motion-safe:invisible motion-safe:opacity-0" : ""}`}
            >
              <span className="shrink-0 text-[#ff9152]">{founder.name}</span>
              <span aria-hidden="true">/</span>
              <span>{founder.role} kai.ros Studio</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
