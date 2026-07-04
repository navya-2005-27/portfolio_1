import { usePremiumCursor } from "@/hooks/usePremiumCursor";

export default function PremiumCursor() {
  const { shellRef, dotRef, ringRef, glowRef, isEnabled } = usePremiumCursor();

  if (!isEnabled) {
    return null;
  }

  return (
    <div ref={shellRef} aria-hidden="true" className="premium-cursor-shell">
      <div ref={glowRef} className="premium-cursor-glow" />
      <div ref={ringRef} className="premium-cursor-ring" />
      <div ref={dotRef} className="premium-cursor-dot" />
    </div>
  );
}