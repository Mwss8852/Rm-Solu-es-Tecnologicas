import {
  Bot,
  Cog,
  Globe,
  Headphones,
  Store,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  headline: string;
  description: string;
}

export const services: Service[] = [
  {
    id: "sites",
    icon: Globe,
    title: "Sites e Landing Pages",
    headline: "Tenha uma presença online profissional.",
    description:
      "Sites modernos, rápidos e responsivos para destacar sua empresa na internet.",
  },
  {
    id: "lojas",
    icon: Store,
    title: "Lojas Virtuais",
    headline: "Venda online de forma simples e eficiente.",
    description:
      "Apresente seus produtos e conquiste novos clientes com uma loja virtual profissional.",
  },
  {
    id: "ia",
    icon: Bot,
    title: "Agentes de Inteligência Artificial",
    headline: "Automatize atendimentos e venda mais.",
    description:
      "Assistentes inteligentes para melhorar o atendimento e otimizar processos.",
  },
  {
    id: "sistemas",
    icon: Cog,
    title: "Automações e Sistemas",
    headline: "Otimize processos e ganhe tempo.",
    description:
      "Sistemas personalizados para organizar e facilitar a operação da sua empresa.",
  },
  {
    id: "cardapio",
    icon: UtensilsCrossed,
    title: "Cardápio Digital",
    headline: "Modernize seu restaurante e aumente suas vendas.",
    description: "Soluções digitais para restaurantes e estabelecimentos alimentícios.",
  },
  {
    id: "suporte",
    icon: Headphones,
    title: "Suporte Especializado",
    headline: "Conte com um time sempre ao seu lado.",
    description:
      "Atendimento e suporte tecnológico para manter sua empresa funcionando.",
  },
];
