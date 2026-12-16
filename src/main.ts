#!/usr/bin/env node
// ARA 133 — Resumos Poderosos (CLI).
import { readFileSync, writeFileSync } from "node:fs";
import { resumir, formatarResumo } from "./resumos.ts";
import { demoTexto } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir, PORTA } from "./servidor.ts";

export const VERSAO = "1.0.0";

const AJUDA = `ARA 133 Resumos Poderosos — conteúdo longo vira síntese útil, sem sair da máquina.

Uso: ara133 <comando> [opções]

Comandos:
  demo                          demonstração offline determinística
  resumir ARQUIVO.json          resume {titulo, texto, frases} e imprime a síntese
  resumir-texto ARQUIVO.txt     resume um texto puro [--frases N] [--titulo T]
  grafico [ARQUIVO]             gera o grafico.svg (stdout se nenhum arquivo)
  serve [--porta N]             interface web em 127.0.0.1:${PORTA}
  --version / --help

Resumo extrativo local: frequência de termos + posição + título.
Nenhum texto é enviado para fora; zero dependências.`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [comando, ...resto] = argv;
  try {
    switch (comando) {
      case undefined:
      case "--help":
      case "-h":
      case "ajuda":
        console.log(AJUDA);
        return 0;
      case "--version":
      case "-V":
        console.log(`ara133 ${VERSAO}`);
        return 0;
      case "demo":
        console.log(demoTexto());
        return 0;
      case "grafico": {
        const svg = graficoSvg();
        if (resto[0]) writeFileSync(resto[0], svg);
        else process.stdout.write(svg);
        return 0;
      }
      case "resumir": {
        if (!resto[0]) throw new Error("informe o arquivo JSON de entrada");
        const dados = JSON.parse(readFileSync(resto[0], "utf-8")) as {
          titulo?: string; texto?: string; frases?: number;
        };
        if (!dados.texto) throw new Error("JSON precisa do campo texto");
        console.log(formatarResumo(resumir(dados.texto, {
          titulo: dados.titulo ?? "",
          frases: dados.frases ?? 5,
        })));
        return 0;
      }
      case "resumir-texto": {
        if (!resto[0]) throw new Error("informe o arquivo de texto");
        const texto = readFileSync(resto[0], "utf-8");
        console.log(formatarResumo(resumir(texto, {
          titulo: opcao(resto, "--titulo") ?? "",
          frases: Number(opcao(resto, "--frases") ?? 5),
        })));
        return 0;
      }
      case "serve": {
        servir(Number(opcao(resto, "--porta") ?? PORTA));
        return 0;
      }
      default:
        console.error(`comando desconhecido: ${comando}\n\n${AJUDA}`);
        return 2;
    }
  } catch (erro) {
    console.error(`erro: ${erro instanceof Error ? erro.message : String(erro)}`);
    return 1;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exitCode = main(process.argv.slice(2));
}
