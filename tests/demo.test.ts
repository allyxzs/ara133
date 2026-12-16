import { test } from "node:test";
import assert from "node:assert/strict";
import { demo, demoTexto } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo é determinística", () => {
  assert.deepEqual(demo(), demo());
  assert.equal(demoTexto(), demoTexto());
});

test("demo resume em 5 frases com compressão forte", () => {
  const r = demo();
  assert.equal(r.frasesEscolhidas.length, 5);
  assert.ok(r.estatisticas.compressaoPercentual > 50);
  assert.match(demoTexto(), /Compressão:/);
});

test("grafico é SVG determinístico com os números da demo", () => {
  const svg = graficoSvg();
  assert.equal(svg, graficoSvg());
  assert.match(svg, /^<svg /);
  assert.match(svg, /compressão da demo/);
  assert.ok(svg.includes(`${demo().estatisticas.palavrasOriginal} palavras`));
});
