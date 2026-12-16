import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";
import { TEXTO_DEMO } from "../src/demo.ts";

let servidor: Server;
let base = "";

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  if (typeof endereco === "object" && endereco) base = `http://127.0.0.1:${endereco.port}`;
});

after(() => servidor.close());

test("GET /api/health identifica o agente", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara133", porta: 1330 });
});

test("GET / serve a página antes/depois", async () => {
  const r = await fetch(`${base}/`);
  const html = await r.text();
  assert.match(html, /Resumos Poderosos/);
  assert.match(html, /antesdepois/);
});

test("GET /api/demo traz resumo e texto original", async () => {
  const d = (await (await fetch(`${base}/api/demo`)).json()) as {
    resumo: string; textoOriginal: string;
  };
  assert.ok(d.resumo.length > 50);
  assert.equal(d.textoOriginal, TEXTO_DEMO);
});

test("POST /api/resumir resume o texto enviado", async () => {
  const r = await fetch(`${base}/api/resumir`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ texto: TEXTO_DEMO, titulo: "Resumo", frases: 3 }),
  });
  const d = (await r.json()) as { frasesEscolhidas: unknown[] };
  assert.equal(r.status, 200);
  assert.equal(d.frasesEscolhidas.length, 3);
});

test("POST sem texto responde 400 com erro", async () => {
  const r = await fetch(`${base}/api/resumir`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ texto: "  " }),
  });
  assert.equal(r.status, 400);
});

test("rota desconhecida responde 404", async () => {
  const r = await fetch(`${base}/nada`);
  assert.equal(r.status, 404);
});
