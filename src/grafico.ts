// grafico.svg gerado pelo próprio código a partir da demo (determinístico).
import { demo } from "./demo.ts";

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function graficoSvg(): string {
  const r = demo();
  const e = r.estatisticas;
  const L = 860;
  const A = 460;
  const maxPal = Math.max(e.palavrasOriginal, 1);
  const barras = [
    { rotulo: "texto original", valor: e.palavrasOriginal, cor: "#5b6472" },
    { rotulo: "resumo (5 frases)", valor: e.palavrasResumo, cor: "#f5b83d" },
  ];
  const partes: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${A}" viewBox="0 0 ${L} ${A}" role="img" aria-label="Compressão do resumo da demonstração">`,
    `<rect width="${L}" height="${A}" fill="#171a20"/>`,
    `<text x="48" y="56" font-family="sans-serif" font-size="27" font-weight="bold" fill="#f3f0e8">Resumos Poderosos — compressão da demo</text>`,
    `<text x="48" y="86" font-family="sans-serif" font-size="16" fill="#a8b0bd">ARA 133 · ${e.frasesOriginal} frases viram ${e.frasesResumo} · leitura ${e.minutosLeituraOriginal} min → ${e.minutosLeituraResumo} min</text>`,
  ];
  barras.forEach((b, i) => {
    const y = 140 + i * 92;
    const w = Math.round((b.valor / maxPal) * 560);
    partes.push(
      `<text x="48" y="${y - 12}" font-family="sans-serif" font-size="16" fill="#e8e2d4">${esc(b.rotulo)}</text>`,
      `<rect x="48" y="${y}" width="560" height="34" rx="17" fill="#262b34"/>`,
      `<rect x="48" y="${y}" width="${w}" height="34" rx="17" fill="${b.cor}"/>`,
      `<text x="${62 + w}" y="${y + 24}" font-family="sans-serif" font-size="19" font-weight="bold" fill="#f3f0e8">${b.valor} palavras</text>`,
    );
  });
  partes.push(
    `<text x="48" y="392" font-family="sans-serif" font-size="44" font-weight="bold" fill="#f5b83d">−${e.compressaoPercentual}%</text>`,
    `<text x="230" y="392" font-family="sans-serif" font-size="16" fill="#a8b0bd">palavras-chave: ${esc(r.palavrasChave.slice(0, 6).map((p) => p.termo).join(" · "))}</text>`,
    `<text x="48" y="430" font-family="sans-serif" font-size="13" fill="#7c8594">Gerado localmente pelo comando grafico · nenhum texto sai da máquina</text>`,
    "</svg>",
    "",
  );
  return partes.join("\n");
}
