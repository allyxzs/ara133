// Demonstração determinística e offline (texto fictício fixo).
import { resumir, formatarResumo, type Resumo } from "./resumos.ts";

export const DATA_REFERENCIA = "2026-12-16";

export const TEXTO_DEMO = [
  "A leitura profunda é a habilidade que separa quem apenas passa os olhos de quem realmente aprende com um texto longo. Pesquisadores de aprendizagem mostram que resumir com as próprias palavras fixa o conteúdo muito melhor do que reler o mesmo capítulo várias vezes. O resumo obriga o cérebro a selecionar o essencial, descartar o acessório e reconstruir a lógica do autor.",
  "Um bom resumo extrativo começa pela identificação das frases que carregam a tese central de cada parágrafo. Frases de abertura e de fechamento costumam concentrar as ideias principais, enquanto exemplos e digressões ocupam o meio. Palavras que se repetem ao longo do texto sinalizam os conceitos centrais e ajudam a ranquear as frases mais densas.",
  "A compressão ideal depende do objetivo de quem lê. Para uma revisão rápida antes de uma prova, reduzir o texto a vinte por cento do tamanho original costuma bastar. Para preparar uma apresentação, um resumo de dez por cento, só com as frases-chave, funciona como roteiro. O importante é que a síntese preserve a ordem das ideias e não distorça a conclusão do autor.",
  "Ferramentas locais de resumo têm uma vantagem decisiva: o texto nunca sai da máquina de quem estuda. Artigos, relatórios internos e anotações pessoais podem ser condensados sem enviar nada para servidores de terceiros. A privacidade, nesse caso, não é um recurso extra, mas a condição para usar a ferramenta com material sensível.",
  "Em síntese, resumir bem é aprender duas vezes: uma ao ler e outra ao selecionar o que merece ficar. Quem domina a arte da síntese lê mais, retém mais e decide mais rápido. O resumo poderoso não é o mais curto, e sim o que preserva a espinha dorsal do argumento original.",
].join("\n\n");

export function demo(): Resumo {
  return resumir(TEXTO_DEMO, { titulo: "A arte de resumir para aprender", frases: 5 });
}

export function demoTexto(): string {
  return [
    `ARA 133 Resumos Poderosos — demonstração offline (referência ${DATA_REFERENCIA})`,
    "",
    formatarResumo(demo()),
  ].join("\n");
}
