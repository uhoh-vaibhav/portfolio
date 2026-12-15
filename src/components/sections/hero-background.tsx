import { PointerGlow } from "@/components/motion/pointer-glow";

/** CSS-only hero background: emerald glow, masked grid, optional pointer highlight. */
export function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="hero-glow absolute inset-0" />
      <div className="hero-grid absolute inset-0" />
      <PointerGlow />
    </div>
  );
}
