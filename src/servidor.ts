// Servidor local: só 127.0.0.1:1330, só biblioteca padrão do Node.
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http";
import { resumir } from "./resumos.ts";
import { demo, TEXTO_DEMO } from "./demo.ts";
import { PAGINA } from "./pagina.ts";

export const PORTA = 1330;

function json(res: ServerResponse, status: number, corpo: unknown): void {
  const dados = JSON.stringify(corpo);
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(dados);
}

async function lerCorpo(req: IncomingMessage): Promise<string> {
  const partes: Buffer[] = [];
  let total = 0;
  for await (const parte of req) {
    total += (parte as Buffer).length;
    if (total > 2_000_000) throw new Error("corpo grande demais (limite 2 MB)");
    partes.push(parte as Buffer);
  }
  return Buffer.concat(partes).toString("utf-8");
}

export function criarServidor(): Server {
  return createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    try {
      if (req.method === "GET" && url.pathname === "/") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        res.end(PAGINA);
      } else if (req.method === "GET" && url.pathname === "/api/health") {
        json(res, 200, { ok: true, agente: "ara133", porta: PORTA });
      } else if (req.method === "GET" && url.pathname === "/api/demo") {
        json(res, 200, { ...demo(), textoOriginal: TEXTO_DEMO });
      } else if (req.method === "POST" && url.pathname === "/api/resumir") {
        const corpo = JSON.parse(await lerCorpo(req)) as {
          texto?: unknown; titulo?: unknown; frases?: unknown;
        };
        if (typeof corpo.texto !== "string" || !corpo.texto.trim()) {
          json(res, 400, { erro: "informe o campo texto" });
          return;
        }
        const frases = typeof corpo.frases === "number" ? corpo.frases : 5;
        json(res, 200, resumir(corpo.texto, {
          titulo: typeof corpo.titulo === "string" ? corpo.titulo : "",
          frases,
        }));
      } else {
        json(res, 404, { erro: "rota não encontrada" });
      }
    } catch (erro) {
      json(res, 400, { erro: erro instanceof Error ? erro.message : String(erro) });
    }
  });
}

export function servir(porta: number = PORTA): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 133 Resumos Poderosos em http://127.0.0.1:${porta}`);
  });
  return servidor;
}
