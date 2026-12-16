import { test } from "node:test";
import assert from "node:assert/strict";
import {
  dividirFrases, frequencias, normalizar, pontuarFrases, resumir,
} from "../src/resumos.ts";
import { TEXTO_DEMO } from "../src/demo.ts";

test("normalizar tira acentos e pontuação", () => {
  assert.equal(normalizar("Síntese,"), "sintese");
  assert.equal(normalizar("AÇÃO!"), "acao");
});

test("dividirFrases separa por pontuação final", () => {
  const f = dividirFrases("Primeira frase longa o bastante. Segunda frase também longa! Terceira?");
  assert.equal(f.length, 2); // "Terceira?" é curta demais (<12)
  assert.match(f[0], /Primeira/);
});

test("frequencias ignora stopwords e números", () => {
  const freq = frequencias("o gato e o gato de 2026 dormem");
  assert.equal(freq.get("gato"), 2);
  assert.equal(freq.has("o"), false);
  assert.equal(freq.has("2026"), false);
});

test("frase de abertura ganha bônus de posição", () => {
  const frases = [
    "Aprender exige prática constante e revisão espaçada sempre.",
    "Aprender exige prática constante e revisão espaçada sempre.",
    "Outro assunto completamente diferente aparece aqui no meio.",
  ];
  const p = pontuarFrases(frases, frequencias(frases.join(" ")), "");
  assert.ok(p[0].pontos > p[1].pontos);
});

test("palavras do título aumentam a pontuação", () => {
  const frases = [
    "O resumo condensa o argumento central do texto inteiro.",
    "O clima da cidade mudou bastante durante a semana passada.",
  ];
  const sem = pontuarFrases(frases, frequencias(frases.join(" ")), "");
  const com = pontuarFrases(frases, frequencias(frases.join(" ")), "Resumo do argumento");
  assert.ok(com[0].pontos > sem[0].pontos);
});

test("resumir escolhe o nº de frases pedido, na ordem original", () => {
  const r = resumir(TEXTO_DEMO, { titulo: "A arte de resumir", frases: 3 });
  assert.equal(r.frasesEscolhidas.length, 3);
  const indices = r.frasesEscolhidas.map((f) => f.indice);
  assert.deepEqual(indices, [...indices].sort((a, b) => a - b));
  for (const f of r.frasesEscolhidas) assert.ok(TEXTO_DEMO.includes(f.texto));
});

test("estatísticas de compressão são coerentes", () => {
  const r = resumir(TEXTO_DEMO, { frases: 5 });
  const e = r.estatisticas;
  assert.ok(e.palavrasResumo < e.palavrasOriginal);
  assert.ok(e.compressaoPercentual > 40 && e.compressaoPercentual < 95);
  assert.equal(e.frasesResumo, 5);
  assert.ok(e.minutosLeituraResumo < e.minutosLeituraOriginal);
  assert.equal(e.paragrafos, 5);
});

test("palavras-chave vêm ordenadas por ocorrência", () => {
  const r = resumir(TEXTO_DEMO, { frases: 5 });
  assert.ok(r.palavrasChave.length >= 5);
  for (let i = 1; i < r.palavrasChave.length; i++) {
    assert.ok(r.palavrasChave[i - 1].ocorrencias >= r.palavrasChave[i].ocorrencias);
  }
});

test("texto vazio ou curto demais gera erro claro", () => {
  assert.throws(() => resumir(""), /texto vazio/);
  assert.throws(() => resumir("Oi."), /texto vazio/);
});

test("pedir frases além do texto limita ao disponível", () => {
  const r = resumir("Uma frase longa o bastante para contar. Outra frase longa o bastante também.", { frases: 99 });
  assert.equal(r.frasesEscolhidas.length, 2);
});
