/**
 * Configuração central do site.
 * Todos os links de contato, mensagens de WhatsApp e arquivos de mídia ficam aqui.
 */

const BASE = import.meta.env.BASE_URL;

export const site = {
  name: "RM Soluções Tecnológicas",
  shortName: "RM",
  tagline: "Inovação hoje. Crescimento sempre!",
  year: 2026,
  founder: {
    name: "Michael Willy Santos da Silva",
    role: "Fundador da RM Soluções Tecnológicas",
  },
  contact: {
    whatsappNumber: "5579988524279",
    whatsappDisplay: "(79) 98852-4279",
    instagramHandle: "@rmsolucoestecnologicas7",
    instagram:
      "https://www.instagram.com/rmsolucoestecnologicas7?evlk=MTlyZ2g3eTRpYTZ3eg==",
    facebook: "https://www.facebook.com/share/1iVDo8X5hG/",
  },
  media: {
    // Arquivos originais fornecidos pelo cliente (pasta /public).
    video: `${BASE}videos/${encodeURIComponent("video pc.mp4")}`,
    videoPoster: `${BASE}images/video-poster.webp`,
    founderPhoto: `${BASE}images/${encodeURIComponent("foto principal.jpeg")}`,
    logo: `${BASE}images/logo-rm.webp`,
  },
  /**
   * Páginas legais. Enquanto o texto oficial não existir, o site mostra um aviso.
   * Para usar páginas próprias, informe a URL aqui.
   */
  legal: {
    termsUrl: "" as string,
    privacyUrl: "" as string,
  },
} as const;

/** Mensagens pré-preenchidas de WhatsApp, de acordo com a origem do clique. */
export const whatsappMessages = {
  general:
    "Olá! Conheci a RM Soluções Tecnológicas pelo site e gostaria de conhecer melhor os serviços.",
  quote: "Olá! Gostaria de solicitar um orçamento com a RM Soluções Tecnológicas.",
  service: (service: string) =>
    `Olá! Tenho interesse em saber mais sobre o serviço "${service}" da RM Soluções Tecnológicas.`,
  plan: (plan: string) => `Olá! Tenho interesse em conhecer melhor o plano ${plan}.`,
} as const;

/** Gera o link oficial do WhatsApp com mensagem pré-preenchida. */
export function whatsappLink(message: string = whatsappMessages.general): string {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const navItems = [
  { id: "inicio", label: "Início" },
  { id: "servicos", label: "Serviços" },
  { id: "planos", label: "Planos" },
  { id: "sobre", label: "Sobre Nós" },
  { id: "contato", label: "Contato" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];

export const externalLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
