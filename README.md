<p align="center"><img src="assets/demo.gif" alt="ARA 133 Resumos Poderosos em ação: texto longo comprimido em síntese" width="820"></p>

<p align="center"><img src="assets/logo.svg" alt="Logo do ARA 133" width="96"></p>

<h1 align="center">ARA 133 — Resumos Poderosos</h1>

<p align="center"><b>Conteúdo longo vira síntese útil — sem o texto sair da sua máquina.</b></p>

<p align="center">Família ARA 1xx · Fundamentos &amp; Aprendizado · TypeScript (Node 22+, zero dependências) · 127.0.0.1:1330</p>

## O que faz

Cole um artigo, relatório ou capítulo e receba um **resumo extrativo** com as
frases mais densas do próprio texto, na ordem original. A pontuação de cada
frase combina três sinais clássicos de sumarização:

- **Frequência de termos** — palavras que se repetem (sem stopwords do
  português) sinalizam os conceitos centrais;
- **Posição** — frases de abertura e de fechamento costumam carregar a tese;
- **Título** — frases com palavras do título ganham bônus de assunto.

Junto com a síntese vêm o **ranking das frases-chave** com a pontuação de
cada uma, as **palavras-chave** com ocorrências, a **compressão percentual**,
a contagem de palavras/frases/parágrafos e o **tempo de leitura** antes e
depois. Como é extrativo, o resumo nunca inventa frases: tudo o que aparece
estava no texto original.

## Demonstração (saída real, conferida)

```text
$ ./bin/ara133 demo
ARA 133 Resumos Poderosos — demonstração offline (referência 2026-12-16)

# A arte de resumir para aprender

A leitura profunda é a habilidade que separa quem apenas passa os olhos de quem realmente aprende com um texto longo. Pesquisadores de aprendizagem mostram que resumir com as próprias palavras fixa o conteúdo muito melhor do que reler o mesmo capítulo várias vezes. Em síntese, resumir bem é aprender duas vezes: uma ao ler e outra ao selecionar o que merece ficar. Quem domina a arte da síntese lê mais, retém mais e decide mais rápido. O resumo poderoso não é o mais curto, e sim o que preserva a espinha dorsal do argumento original.

Compressão: 66.3% (285 → 96 palavras, 16 → 5 frases)
Leitura: 1.4 min → 0.5 min · 5 parágrafo(s)
Palavras-chave: resumo (5), texto (4), frases (3), sintese (3), autor (2), cento (2), ideias (2), longo (2), original (2), palavras (2)
```

<p align="center"><img src="assets/print.png" alt="Interface antes/depois do ARA 133: grafite, vidro e neon âmbar" width="820"></p>

<p align="center"><img src="assets/grafico.svg" alt="Gráfico de compressão gerado pelo próprio código" width="820"></p>

## Como rodar

Requer Node 22.18+ (type stripping nativo). Sem `npm install`: zero
dependências, só biblioteca padrão.

```sh
./bin/ara133 demo                                   # demonstração offline
./bin/ara133 resumir exemplo/texto-exemplo.json     # resume {titulo, texto, frases}
./bin/ara133 resumir-texto meu-artigo.txt --frases 7 --titulo "Meu artigo"
./bin/ara133 grafico > assets/grafico.svg           # gráfico determinístico
./bin/ara133 serve                                  # http://127.0.0.1:1330
make check                                          # testes + diff do gráfico + demo + exemplo
```

Na interface web (grafite escuro, vidro fosco, neon âmbar), o herói é o
**antes/depois**: texto longo à esquerda, síntese à direita, compressão em
número grande no meio, cartões de estatísticas e ranking de frases-chave.

## API local

| Rota | Descrição |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara133","porta":1330}` |
| `GET /api/demo` | resumo da demonstração + texto original |
| `POST /api/resumir` | corpo `{"texto":"…","titulo":"…","frases":5}` → resumo, frases-chave, palavras-chave e estatísticas |

## Testes

```sh
node --test tests/*.test.ts   # ou: make test
```

Cobrem normalização, divisão de frases, frequências, bônus de posição e de
título, ordem e estatísticas do resumo, demo/gráfico determinísticos e o
servidor (health, página, demo, POST e erros).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1:1330`, não
há CDN, telemetria nem chamadas externas, e o texto colado é processado em
memória, sem ser gravado em disco. Dá para resumir relatório interno e
anotação pessoal sem enviar nada para terceiros.

## Estrutura

```text
src/resumos.ts    núcleo extrativo (pontuação, seleção, estatísticas)
src/demo.ts       texto fictício fixo + demonstração determinística
src/grafico.ts    grafico.svg gerado pelo próprio código
src/pagina.ts     interface antes/depois (grafite/vidro/âmbar)
src/servidor.ts   HTTP local 127.0.0.1:1330
src/main.ts       CLI
exemplo/          texto-exemplo.json (fotossíntese)
tools/            make_assets.py (logo, print e demo.gif com PIL)
```

## Licença

MIT © 2026 allyxzs — veja [LICENSE](LICENSE).
