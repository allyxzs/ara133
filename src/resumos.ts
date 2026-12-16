// ARA 133 — Resumos Poderosos: núcleo extrativo local.
// Pontua frases por frequência de termos (sem stopwords), posição no
// texto e presença de palavras do título; escolhe as melhores mantendo
// a ordem original. Nenhum texto sai da máquina.

export interface FrasePontuada {
  indice: number;
  texto: string;
  pontos: number;
  palavras: number;
}

export interface Resumo {
  titulo: string;
  resumo: string;
  frasesEscolhidas: FrasePontuada[];
  frasesChave: FrasePontuada[];
  palavrasChave: { termo: string; ocorrencias: number }[];
  estatisticas: {
    caracteresOriginal: number;
    caracteresResumo: number;
    palavrasOriginal: number;
    palavrasResumo: number;
    frasesOriginal: number;
    frasesResumo: number;
    compressaoPercentual: number;
    minutosLeituraOriginal: number;
    minutosLeituraResumo: number;
    paragrafos: number;
  };
}

const STOPWORDS = new Set([
  "a", "ao", "aos", "as", "ate", "com", "como", "da", "das", "de", "do",
  "dos", "e", "e", "ela", "ele", "eles", "elas", "em", "entre", "era",
  "essa", "esse", "esta", "este", "eu", "foi", "foram", "ha", "isso",
  "ja", "lhe", "mais", "mas", "me", "mesmo", "meu", "minha", "muito",
  "na", "nao", "nas", "no", "nos", "nos", "o", "os", "ou", "para",
  "pela", "pelo", "por", "que", "quem", "se", "sem", "ser", "seu",
  "sua", "sao", "tambem", "tem", "tem", "ter", "um", "uma", "uns",
  "umas", "voce", "quando", "onde", "sobre", "apos", "antes", "durante",
  "entao", "assim", "ainda", "apenas", "cada", "todo", "toda", "todos",
  "todas", "outro", "outra", "pode", "podem", "deve", "devem", "sendo",
  "seja", "sejam", "lhes", "dele", "dela", "deles", "delas", "nesse",
  "nessa", "neste", "nesta", "a", "as", "num", "numa", "lhe", "te",
]);

export function normalizar(palavra: string): string {
  return palavra
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

export function palavrasDe(texto: string): string[] {
  return texto.split(/\s+/).filter((p) => p.length > 0);
}

export function dividirFrases(texto: string): string[] {
  const limpo = texto.replace(/\s+/g, " ").trim();
  if (!limpo) return [];
  const partes = limpo.match(/[^.!?…]+[.!?…]+["')\]]?|[^.!?…]+$/g) ?? [];
  return partes.map((f) => f.trim()).filter((f) => f.length >= 12);
}

export function frequencias(texto: string): Map<string, number> {
  const freq = new Map<string, number>();
  for (const bruta of palavrasDe(texto)) {
    const p = normalizar(bruta);
    if (p.length < 3 || STOPWORDS.has(p) || /^\d+$/.test(p)) continue;
    freq.set(p, (freq.get(p) ?? 0) + 1);
  }
  return freq;
}

export function pontuarFrases(
  frases: string[],
  freq: Map<string, number>,
  titulo: string,
): FrasePontuada[] {
  const termosTitulo = new Set(
    palavrasDe(titulo).map(normalizar).filter((p) => p.length >= 3),
  );
  const maxFreq = Math.max(1, ...freq.values());
  return frases.map((texto, indice) => {
    const termos = palavrasDe(texto).map(normalizar).filter((p) => p.length >= 3);
    const uteis = termos.filter((p) => !STOPWORDS.has(p));
    let soma = 0;
    for (const t of uteis) soma += (freq.get(t) ?? 0) / maxFreq;
    let pontos = uteis.length ? soma / Math.sqrt(uteis.length) : 0;
    // Frases de abertura e de fechamento costumam carregar a tese.
    if (indice === 0) pontos *= 1.35;
    else if (indice === 1) pontos *= 1.15;
    if (indice === frases.length - 1 && frases.length > 2) pontos *= 1.2;
    // Palavras do título indicam o assunto central.
    let bonusTitulo = 0;
    for (const t of new Set(uteis)) if (termosTitulo.has(t)) bonusTitulo += 0.6;
    pontos += bonusTitulo;
    // Frases curtíssimas ou gigantes demais resumem mal.
    if (termos.length < 5) pontos *= 0.55;
    if (termos.length > 45) pontos *= 0.8;
    return {
      indice,
      texto,
      pontos: Math.round(pontos * 1000) / 1000,
      palavras: palavrasDe(texto).length,
    };
  });
}

export function resumir(
  texto: string,
  opcoes: { titulo?: string; frases?: number } = {},
): Resumo {
  const titulo = (opcoes.titulo ?? "").trim();
  const frases = dividirFrases(texto);
  if (frases.length === 0) {
    throw new Error("texto vazio ou sem frases aproveitáveis (mínimo ~12 caracteres por frase)");
  }
  const alvo = Math.max(1, Math.min(opcoes.frases ?? 5, frases.length));
  const freq = frequencias(texto);
  const pontuadas = pontuarFrases(frases, freq, titulo);
  const ranking = [...pontuadas].sort(
    (a, b) => b.pontos - a.pontos || a.indice - b.indice,
  );
  const escolhidas = ranking
    .slice(0, alvo)
    .sort((a, b) => a.indice - b.indice);
  const resumo = escolhidas.map((f) => f.texto).join(" ");
  const palavrasOriginal = palavrasDe(texto).length;
  const palavrasResumo = palavrasDe(resumo).length;
  const palavrasChave = [...freq.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 10)
    .map(([termo, ocorrencias]) => ({ termo, ocorrencias }));
  const paragrafos = texto.split(/\n\s*\n/).filter((p) => p.trim()).length;
  return {
    titulo,
    resumo,
    frasesEscolhidas: escolhidas,
    frasesChave: ranking.slice(0, Math.min(5, ranking.length)),
    palavrasChave,
    estatisticas: {
      caracteresOriginal: texto.trim().length,
      caracteresResumo: resumo.length,
      palavrasOriginal,
      palavrasResumo,
      frasesOriginal: frases.length,
      frasesResumo: escolhidas.length,
      compressaoPercentual:
        palavrasOriginal === 0
          ? 0
          : Math.round((1 - palavrasResumo / palavrasOriginal) * 1000) / 10,
      minutosLeituraOriginal: Math.round((palavrasOriginal / 200) * 10) / 10,
      minutosLeituraResumo: Math.round((palavrasResumo / 200) * 10) / 10,
      paragrafos: Math.max(1, paragrafos),
    },
  };
}

export function formatarResumo(r: Resumo): string {
  const e = r.estatisticas;
  const linhas: string[] = [];
  if (r.titulo) linhas.push(`# ${r.titulo}`, "");
  linhas.push(r.resumo, "");
  linhas.push(
    `Compressão: ${e.compressaoPercentual}% (${e.palavrasOriginal} → ${e.palavrasResumo} palavras, ` +
      `${e.frasesOriginal} → ${e.frasesResumo} frases)`,
  );
  linhas.push(
    `Leitura: ${e.minutosLeituraOriginal} min → ${e.minutosLeituraResumo} min · ${e.paragrafos} parágrafo(s)`,
  );
  linhas.push(
    `Palavras-chave: ${r.palavrasChave.map((p) => `${p.termo} (${p.ocorrencias})`).join(", ")}`,
  );
  return linhas.join("\n");
}
