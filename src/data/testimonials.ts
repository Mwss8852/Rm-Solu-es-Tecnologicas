export interface Testimonial {
  id: string;
  name: string;
  company: string;
  text: string;
  rating: number; // 1 a 5
  /** URL da foto do cliente (ex.: "images/clientes/maria.webp"). */
  photo?: string;
  /** Remova esta flag (ou deixe false) ao colocar um depoimento real. */
  placeholder?: boolean;
}

/**
 * ATENÇÃO: não há depoimentos reais cadastrados.
 * Os itens abaixo são PLACEHOLDERS identificados na tela com a etiqueta "Exemplo".
 * Substitua por depoimentos reais (e remova `placeholder: true`).
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "[Nome do cliente]",
    company: "[Empresa do cliente]",
    text: "[Espaço reservado para o depoimento real de um cliente. Substitua este texto pelo relato autorizado.]",
    rating: 5,
    placeholder: true,
  },
  {
    id: "t2",
    name: "[Nome do cliente]",
    company: "[Empresa do cliente]",
    text: "[Espaço reservado para o depoimento real de um cliente. Substitua este texto pelo relato autorizado.]",
    rating: 5,
    placeholder: true,
  },
  {
    id: "t3",
    name: "[Nome do cliente]",
    company: "[Empresa do cliente]",
    text: "[Espaço reservado para o depoimento real de um cliente. Substitua este texto pelo relato autorizado.]",
    rating: 5,
    placeholder: true,
  },
];
