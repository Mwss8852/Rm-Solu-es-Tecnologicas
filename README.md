# RM Soluções Tecnológicas — Landing Page

React + Vite + TypeScript + Framer Motion + Lucide.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera /dist pronto para publicar
```

## Onde editar
- `src/config/site.ts` — WhatsApp, Instagram, Facebook, mensagens pré-preenchidas, caminhos de mídia, links de Termos/Privacidade.
- `src/data/plans.ts` — preços (`price`), itens (`features`) e imagem própria (`image`) dos planos. Nada foi inventado: só aparece o que for preenchido.
- `src/data/testimonials.ts` — depoimentos reais (hoje há 3 placeholders marcados "Exemplo"). Fotos em `public/images/clientes/`.
- `public/videos/video pc.mp4` e `public/images/foto principal.jpeg` — arquivos originais.
- `public/images/logo-rm.webp` — logo recortado da imagem de referência; troque pelo arquivo original em alta resolução (mesmo nome, fundo transparente).
- `src/components/Hero.tsx` — dimensões do vídeo (`width`/`height`). Para vídeo horizontal 16:9, use 1920×1080.
- `index.html` — após publicar, troque `og:image` por URL absoluta.
