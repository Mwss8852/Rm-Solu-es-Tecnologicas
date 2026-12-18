import type { PlanVisual } from "../data/plans";

/**
 * Ilustrações vetoriais dos planos (leves, nítidas em qualquer tela).
 * Para usar fotos/imagens próprias, informe `image` em src/data/plans.ts.
 */

const FRAME = "#3a8dff";
const CYAN = "#1fe0ff";
const GOLD = "#f5b53d";

function Defs({ p }: { p: string }) {
  return (
    <defs>
      <linearGradient id={`${p}-screen`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#123a9c" />
        <stop offset="1" stopColor="#06143f" />
      </linearGradient>
      <linearGradient id={`${p}-metal`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3c5aa8" />
        <stop offset="1" stopColor="#14245a" />
      </linearGradient>
      <linearGradient id={`${p}-white`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f2f7ff" />
        <stop offset="1" stopColor="#8fb6f5" />
      </linearGradient>
      <radialGradient id={`${p}-ground`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#1e6bff" stopOpacity="0.65" />
        <stop offset="1" stopColor="#1e6bff" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Burger({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 14c0-12 10-16 22-16s22 4 22 16z" fill={GOLD} />
      <circle cx="12" cy="6" r="1.2" fill="#ffe9b0" />
      <circle cx="22" cy="3" r="1.2" fill="#ffe9b0" />
      <circle cx="32" cy="6" r="1.2" fill="#ffe9b0" />
      <rect x="-2" y="14" width="48" height="4" rx="2" fill="#35c26b" />
      <rect x="0" y="18" width="44" height="6" rx="3" fill="#7a3b1b" />
      <rect x="-1" y="24" width="46" height="3" rx="1.5" fill="#ffd34d" />
      <path d="M0 27h44c0 6-6 9-22 9S0 33 0 27z" fill={GOLD} />
    </g>
  );
}

function DigitalArt() {
  const p = "dg";
  return (
    <svg viewBox="0 0 320 190" role="img" aria-label="Notebook e smartphone exibindo um site moderno">
      <Defs p={p} />
      <ellipse cx="160" cy="176" rx="140" ry="12" fill={`url(#${p}-ground)`} />
      {/* notebook */}
      <rect x="40" y="20" width="190" height="116" rx="9" fill="#0a1a4d" stroke={FRAME} strokeWidth="2" />
      <rect x="47" y="27" width="176" height="102" rx="5" fill={`url(#${p}-screen)`} />
      <rect x="53" y="33" width="164" height="9" rx="3" fill="#1b3f9e" />
      <circle cx="59" cy="37.5" r="2.4" fill={CYAN} />
      <rect x="150" y="35.5" width="14" height="4" rx="2" fill="#5b86e0" />
      <rect x="170" y="35.5" width="14" height="4" rx="2" fill="#5b86e0" />
      <rect x="190" y="35" width="21" height="5" rx="2.5" fill={CYAN} />
      <rect x="55" y="52" width="62" height="7" rx="3" fill="#e9f1ff" />
      <rect x="55" y="64" width="46" height="4" rx="2" fill="#6f95e8" />
      <rect x="55" y="72" width="54" height="4" rx="2" fill="#6f95e8" />
      <rect x="55" y="84" width="30" height="10" rx="5" fill={CYAN} />
      <Burger x={140} y={52} s={1.1} />
      <rect x="55" y="104" width="48" height="20" rx="4" fill="#173a94" />
      <rect x="109" y="104" width="48" height="20" rx="4" fill="#173a94" />
      <rect x="163" y="104" width="48" height="20" rx="4" fill="#173a94" />
      <path d="M22 138h226l-12 12H34z" fill={`url(#${p}-metal)`} stroke={FRAME} strokeWidth="1.2" />
      <rect x="116" y="138" width="42" height="4" rx="2" fill="#0a1a4d" />
      {/* smartphone */}
      <rect x="236" y="48" width="64" height="124" rx="12" fill="#050d2e" stroke={FRAME} strokeWidth="2" />
      <rect x="242" y="58" width="52" height="104" rx="7" fill={`url(#${p}-screen)`} />
      <rect x="258" y="52" width="20" height="3" rx="1.5" fill="#1b3f9e" />
      <rect x="247" y="64" width="42" height="6" rx="3" fill="#1b3f9e" />
      <Burger x={252} y={78} s={0.72} />
      <rect x="247" y="112" width="42" height="5" rx="2.5" fill="#e9f1ff" />
      <rect x="247" y="121" width="30" height="4" rx="2" fill="#6f95e8" />
      <rect x="247" y="132" width="42" height="12" rx="6" fill={CYAN} />
      <rect x="247" y="148" width="42" height="8" rx="4" fill="#173a94" />
    </svg>
  );
}

function ProArt() {
  const p = "pr";
  return (
    <svg viewBox="0 0 320 190" role="img" aria-label="Painel administrativo em computador, tablet e smartphone">
      <Defs p={p} />
      <ellipse cx="160" cy="176" rx="145" ry="12" fill={`url(#${p}-ground)`} />
      {/* tablet */}
      <rect x="14" y="78" width="74" height="92" rx="9" fill="#050d2e" stroke={FRAME} strokeWidth="2" />
      <rect x="20" y="84" width="62" height="80" rx="5" fill={`url(#${p}-screen)`} />
      <rect x="25" y="90" width="26" height="5" rx="2.5" fill={CYAN} />
      <rect x="25" y="101" width="52" height="16" rx="3" fill="#173a94" />
      <path d="M28 114l8-6 8 3 9-7 10 4" fill="none" stroke={CYAN} strokeWidth="1.6" />
      <rect x="25" y="122" width="24" height="16" rx="3" fill="#173a94" />
      <rect x="53" y="122" width="24" height="16" rx="3" fill="#173a94" />
      <rect x="25" y="143" width="52" height="14" rx="3" fill="#123080" />
      {/* monitor */}
      <rect x="82" y="12" width="168" height="118" rx="9" fill="#0a1a4d" stroke={FRAME} strokeWidth="2" />
      <rect x="89" y="19" width="154" height="104" rx="5" fill={`url(#${p}-screen)`} />
      <rect x="89" y="19" width="26" height="104" rx="5" fill="#0c2370" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x="95" y={30 + i * 14} width="14" height="5" rx="2.5" fill={i === 0 ? CYAN : "#4f78d6"} />
      ))}
      <rect x="122" y="26" width="52" height="7" rx="3" fill="#e9f1ff" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={122 + i * 40} y="40" width="36" height="20" rx="4" fill="#173a94" />
          <rect x={127 + i * 40} y="45" width="16" height="4" rx="2" fill={i === 1 ? GOLD : CYAN} />
          <rect x={127 + i * 40} y="52" width="24" height="3" rx="1.5" fill="#6f95e8" />
        </g>
      ))}
      <rect x="122" y="68" width="74" height="48" rx="4" fill="#173a94" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={129 + i * 11} y={106 - [14, 26, 18, 34, 24, 38][i]} width="7" height={[14, 26, 18, 34, 24, 38][i]} rx="2" fill={CYAN} opacity={0.9} />
      ))}
      <rect x="202" y="68" width="34" height="48" rx="4" fill="#173a94" />
      <circle cx="219" cy="90" r="11" fill="none" stroke="#2c58c4" strokeWidth="6" />
      <circle cx="219" cy="90" r="11" fill="none" stroke={GOLD} strokeWidth="6" strokeDasharray="30 70" transform="rotate(-90 219 90)" />
      <rect x="156" y="130" width="20" height="22" fill={`url(#${p}-metal)`} />
      <path d="M126 160c0-6 8-8 40-8s40 2 40 8z" fill={`url(#${p}-metal)`} stroke={FRAME} strokeWidth="1.2" />
      {/* smartphone */}
      <rect x="256" y="68" width="52" height="102" rx="10" fill="#050d2e" stroke={FRAME} strokeWidth="2" />
      <rect x="261" y="76" width="42" height="86" rx="6" fill={`url(#${p}-screen)`} />
      <rect x="266" y="82" width="22" height="5" rx="2.5" fill={CYAN} />
      <rect x="266" y="93" width="32" height="22" rx="3" fill="#173a94" />
      <path d="M269 110l7-6 6 3 8-7 6 3" fill="none" stroke={CYAN} strokeWidth="1.5" />
      <rect x="266" y="120" width="32" height="8" rx="3" fill="#123080" />
      <rect x="266" y="132" width="32" height="8" rx="3" fill="#123080" />
      <rect x="266" y="144" width="32" height="10" rx="5" fill={GOLD} />
    </svg>
  );
}

function AiArt() {
  const p = "ai";
  return (
    <svg viewBox="0 0 320 190" role="img" aria-label="Robô de inteligência artificial com interfaces digitais">
      <Defs p={p} />
      <ellipse cx="160" cy="176" rx="140" ry="12" fill={`url(#${p}-ground)`} />
      {/* circuitos */}
      <g fill="none" stroke={CYAN} strokeWidth="1.4" strokeDasharray="3 4" opacity="0.8">
        <path d="M96 66h22l10 14" />
        <path d="M224 58h-20l-8 18" />
        <path d="M92 128h26l12-12" />
        <path d="M228 120h-26l-10-8" />
      </g>
      {/* painel esquerdo */}
      <rect x="26" y="38" width="72" height="56" rx="8" fill="#0a1a4d" stroke={FRAME} strokeWidth="1.6" />
      <rect x="32" y="44" width="60" height="44" rx="4" fill={`url(#${p}-screen)`} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={38 + i * 13} y={80 - [12, 22, 16, 28][i]} width="8" height={[12, 22, 16, 28][i]} rx="2" fill={CYAN} />
      ))}
      <path d="M36 56l12-4 12 5 14-8 12 4" fill="none" stroke={GOLD} strokeWidth="1.6" />
      {/* painel direito */}
      <rect x="222" y="30" width="72" height="56" rx="8" fill="#0a1a4d" stroke={FRAME} strokeWidth="1.6" />
      <rect x="228" y="36" width="60" height="44" rx="4" fill={`url(#${p}-screen)`} />
      <circle cx="258" cy="58" r="9" fill="none" stroke={CYAN} strokeWidth="4" strokeDasharray="4 3" />
      <circle cx="258" cy="58" r="3" fill={CYAN} />
      <rect x="234" y="44" width="14" height="3" rx="1.5" fill="#6f95e8" />
      <rect x="234" y="70" width="20" height="3" rx="1.5" fill="#6f95e8" />
      {/* balões de chat */}
      <rect x="36" y="108" width="62" height="26" rx="10" fill="#123080" stroke={FRAME} strokeWidth="1.4" />
      <path d="M52 134l-4 9 12-9z" fill="#123080" stroke={FRAME} strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="54" cy="121" r="2.6" fill={CYAN} />
      <circle cx="67" cy="121" r="2.6" fill={CYAN} />
      <circle cx="80" cy="121" r="2.6" fill={CYAN} />
      <rect x="226" y="104" width="62" height="26" rx="10" fill="#123080" stroke={FRAME} strokeWidth="1.4" />
      <path d="M270 130l4 9-12-9z" fill="#123080" stroke={FRAME} strokeWidth="1.4" strokeLinejoin="round" />
      <rect x="234" y="112" width="34" height="4" rx="2" fill="#e9f1ff" />
      <rect x="234" y="120" width="22" height="4" rx="2" fill="#6f95e8" />
      {/* robô */}
      <line x1="160" y1="26" x2="160" y2="40" stroke="#8fb6f5" strokeWidth="3" />
      <circle cx="160" cy="23" r="5" fill={GOLD} />
      <circle cx="160" cy="23" r="9" fill={GOLD} opacity="0.25" />
      <circle cx="119" cy="72" r="9" fill="#3a8dff" />
      <circle cx="201" cy="72" r="9" fill="#3a8dff" />
      <rect x="124" y="38" width="72" height="62" rx="24" fill={`url(#${p}-white)`} stroke="#fff" strokeWidth="1" />
      <rect x="132" y="50" width="56" height="36" rx="16" fill="#06133a" />
      <circle cx="148" cy="68" r="6" fill={CYAN} />
      <circle cx="172" cy="68" r="6" fill={CYAN} />
      <circle cx="148" cy="68" r="11" fill={CYAN} opacity="0.18" />
      <circle cx="172" cy="68" r="11" fill={CYAN} opacity="0.18" />
      <path d="M152 79q8 5 16 0" fill="none" stroke={CYAN} strokeWidth="2" strokeLinecap="round" />
      <rect x="150" y="100" width="20" height="8" fill="#6f95e8" />
      <rect x="130" y="106" width="60" height="52" rx="20" fill={`url(#${p}-white)`} stroke="#fff" strokeWidth="1" />
      <rect x="144" y="118" width="32" height="22" rx="8" fill="#06133a" />
      <text x="160" y="134" textAnchor="middle" fontFamily="Outfit Variable, Outfit, sans-serif" fontWeight="700" fontSize="14" fill={CYAN}>
        IA
      </text>
      <path d="M130 116c-14 2-20 12-18 24" fill="none" stroke="#9ec3ff" strokeWidth="9" strokeLinecap="round" />
      <path d="M190 116c14 2 20 12 18 24" fill="none" stroke="#9ec3ff" strokeWidth="9" strokeLinecap="round" />
    </svg>
  );
}

export function PlanArt({ visual }: { visual: PlanVisual }) {
  if (visual === "digital") return <DigitalArt />;
  if (visual === "pro") return <ProArt />;
  return <AiArt />;
}
