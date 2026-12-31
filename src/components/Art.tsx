export function ThemeArt({ dark, light, alt, className = "" }: { dark: string; light: string; alt: string; className?: string }) {
  return (
    <span className={`theme-art ${className}`} aria-hidden="true">
      <img src={`/art/${dark}.jpg`} alt="" loading="lazy" className="art-photo-dark" />
      <img src={`/art/${light}.jpg`} alt={alt} loading="lazy" className="art-photo-light" />
    </span>
  );
}
export const skillArt: [string, string][] = [
  ["circuit-dark", "blocks-light"],
  ["neural-orbit-dark", "neural-light"],
  ["shield-dark", "shield-light"],
  ["blocks-metal-dark", "blocks-stone-light"],
  ["wave-dark", "wave-light"],
  ["lens-dark", "lens-light"],
  ["growth-dark", "growth-light"],
  ["chip-dark", "chip-light"],
  ["knot-dark", "knot-light2"],
  ["orbit-dark", "orbit-diagram-light"],
];
