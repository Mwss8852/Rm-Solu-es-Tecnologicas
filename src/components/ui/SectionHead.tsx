import { Reveal } from "./Reveal";

interface SectionHeadProps {
  title: string;
  subtitle?: string;
  id?: string;
}

export function SectionHead({ title, subtitle, id }: SectionHeadProps) {
  return (
    <Reveal className="section-head">
      <h2 id={id}>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
      <span className="gold-dot" aria-hidden="true" />
    </Reveal>
  );
}
