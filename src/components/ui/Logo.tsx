import { site } from "../../config/site";

interface LogoProps {
  className?: string;
  height?: number;
}

export function Logo({ className = "logo", height }: LogoProps) {
  return (
    <a href="#inicio" className={className} aria-label={`${site.name} — ir para o início`}>
      <img
        src={site.media.logo}
        alt={site.name}
        width={640}
        height={404}
        style={height ? { height } : undefined}
        decoding="async"
      />
    </a>
  );
}
