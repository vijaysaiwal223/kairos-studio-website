/** Breathing room between sections: an empty cell framed by the outer guide rails and closed by a rule, so the next section's inner guides start from a line. */
export function SectionDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative z-[2] h-[120px] bg-[var(--ink-ground)] px-[40px] max-[900px]:h-[96px] max-[700px]:h-[72px] max-[700px]:px-[20px]"
    >
      <div className="h-full border-x border-b border-white/10" />
    </div>
  );
}
