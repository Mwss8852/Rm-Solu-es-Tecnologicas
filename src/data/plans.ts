export type PlanVisual = "digital" | "pro" | "ai";

export interface Plan {
  id: string;
  name: string;
  category: string;
  description: string;
  visual: PlanVisual;
  featured?: boolean;
  /** Imagem própria (ex.: "images/plans/rm-digital.webp"). Se vazio, usa a ilustração padrão. */
  image?: string;
  /** PREENCHER DEPOIS — só é exibido se informado. */
  price?: string;
  /** PREENCHER DEPOIS — só é exibido se informado. */
  features?: string[];
}

export const plans: Plan[] = [
  {
    id: "digital",
    name: "RM Digital",
    category: "Site / Cardápio Digital",
    description: "Sua empresa online de forma simples e eficiente.",
    visual: "digital",
    // price: "R$ 0,00",
    // features: ["Item 1", "Item 2"],
  },
  {
    id: "pro",
    name: "RM Pro",
    category: "Sistema Completo",
    description: "Mais controle e organização para o seu negócio.",
    visual: "pro",
  },
  {
    id: "inteligente",
    name: "RM Inteligente",
    category: "Solução Premium",
    description: "Automação e inteligência para escalar seus resultados.",
    visual: "ai",
    featured: true,
  },
];
