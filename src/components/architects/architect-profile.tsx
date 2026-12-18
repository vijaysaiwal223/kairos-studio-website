import Image from "next/image";
import Link from "next/link";

import { Eyebrow } from "@/components/ui/eyebrow";
import { GuideRailBlinks, GuideRuleBlink } from "@/components/ui/guide-blinks";
import { SectionDivider } from "@/components/ui/section-divider";
import { ARCHITECTS } from "@/data/architects";

type Architect = (typeof ARCHITECTS)[number];
type Project = Architect["projects"][number];

const CORNERS = [
  { src: "/home/founder/corner-top-left.svg", className: "top-0 left-0" },
  { src: "/home/founder/corner-top-right.svg", className: "top-0 right-0" },
  { src: "/home/founder/corner-bottom-left.svg", className: "bottom-0 left-0" },
  { src: "/home/founder/corner-bottom-right.svg", className: "bottom-0 right-0" },
] as const;

function CornerMarks() {
  return CORNERS.map((corner) => (
    <Image key={corner.src} src={corner.src} alt="" width={17} height={17} className={`pointer-events-none absolute ${corner.className}`} />
  ));
}

function ProfilePortrait({ architect }: { architect: Architect }) {
  return (
    <div className="relative mx-auto mt-[40px] aspect-video w-[400px] max-w-full border border-white/10 bg-black/10 p-[12px]">
      <CornerMarks />
      <div className="h-full w-full bg-white p-[8px]">
        <div className="relative h-full w-full bg-[#d9d9d9]">
          {architect.portrait ? (
            <Image
              src={architect.portrait}
              alt={`Portrait of ${architect.name}`}
              fill
              priority
              sizes="(max-width: 480px) calc(100vw - 88px), 360px"
              className="object-cover"
              style={{ objectPosition: architect.portraitPosition }}
            />
          ) : (
            <div role="img" aria-label="Portrait image placeholder" className="h-full w-full" />
          )}
        </div>
      </div>
    </div>
  );
}

function ArchitectProject({ project }: { project: Project }) {
  return (
    <article className="min-w-0">
      <div className="relative aspect-[619/400] w-full border border-white/10 p-[16px]">
        <CornerMarks />
        <div className="relative h-full w-full overflow-hidden bg-[#d9d9d9]">
          {project.image && (
            <Image src={project.image} alt={project.alt} fill sizes="(max-width: 700px) calc(100vw - 80px), (max-width: 1100px) 45vw, 30vw" className="object-cover" />
          )}
        </div>
      </div>
      <h3 className="mt-[16px] mb-0 text-[24px] leading-[32px] font-normal tracking-[-0.02em] max-[480px]:text-[21px] max-[480px]:leading-[29px]">
        {project.title}
      </h3>
      {project.tags.length > 0 && (
        <ul className="mt-[12px] flex flex-wrap gap-[12px] p-0 font-[family-name:var(--font-geist-mono)] text-[14px] leading-[20px] tracking-[0.12em] uppercase" aria-label="Project details">
          {project.tags.map((tag) => <li key={tag} className="bg-white/8 px-[8px] py-[6px]">{tag}</li>)}
        </ul>
      )}
    </article>
  );
}

/** Shared profile layout, based on the Ronak Chugh profile design. */
export function ArchitectProfile({ architect }: { architect: Architect }) {
  return (
    <main className="bg-[var(--ink-ground)] font-[family-name:var(--font-geist)] text-white">
      <section aria-labelledby="architect-name" className="relative px-[40px] max-[700px]:px-[20px]">
        <GuideRailBlinks />
        <div className="min-h-[845px] border-x border-white/10 px-[20px] pt-[80px] pb-[80px] text-center max-[700px]:min-h-0 max-[700px]:pt-[72px] max-[700px]:pb-[88px]">
          <nav aria-label="Breadcrumb" className="font-[family-name:var(--font-geist-mono)] text-[14px] leading-[20px] tracking-[0.11em] uppercase">
            <Link href="/architects" className="transition-colors hover:text-white/60 focus-visible:text-white/60">Architects</Link>
            <span className="px-[10px]" aria-hidden="true">/</span>
            <span aria-current="page">{architect.name}</span>
          </nav>

          <ProfilePortrait architect={architect} />

          <div className="mx-auto mt-[40px] max-w-[700px]">
            <h1 id="architect-name" className="m-0 text-[56px] leading-[64px] font-normal tracking-[-0.056em] max-[700px]:text-[clamp(40px,9vw,56px)] max-[700px]:leading-[1.1]">
              {architect.name}
            </h1>
            <div className="mt-[12px] space-y-[12px] text-[16px] leading-[24px] text-white/60">
              {architect.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      <section aria-labelledby="architect-projects-title" className="relative px-[40px] max-[700px]:px-[20px]">
        <GuideRailBlinks />
        <div className="border-x border-white/10">
          <header className="relative flex min-h-[253px] justify-center border-b border-white/10 text-center max-[700px]:min-h-0">
            <GuideRuleBlink className="right-0 bottom-0 left-0 z-[3]" />
            <div className="flex w-[660px] max-w-full flex-col items-center border-x border-white/10 px-[40px] py-[40px] max-[700px]:border-x-0 max-[700px]:px-[20px] max-[700px]:py-[64px]">
              <Eyebrow>Projects</Eyebrow>
              <h2 id="architect-projects-title" className="mt-[12px] mb-0 text-[48px] leading-[64px] font-normal tracking-[-0.02em] max-[700px]:text-[clamp(34px,7vw,48px)] max-[700px]:leading-[1.15]">
                Projects from the architect
              </h2>
              <p className="mt-[12px] mb-0 max-w-[578px] text-[16px] leading-[24px]">
                We listen to what you want to build, bring together the expertise it needs and keep every decision moving in the same direction.
              </p>
            </div>
          </header>

          <div className="min-h-[648px] border-b border-white/10 p-[40px] max-[700px]:p-[20px]">
            <div className="grid grid-cols-3 gap-[40px] max-[1100px]:grid-cols-2 max-[700px]:grid-cols-1 max-[700px]:gap-y-[56px]">
              {architect.projects.map((project) => <ArchitectProject key={project.id} project={project} />)}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />
    </main>
  );
}
