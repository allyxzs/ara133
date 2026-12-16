// UI: grafite escuro, vidro fosco, neon âmbar. Herói = antes/depois:
// texto longo à esquerda, síntese à direita, compressão em número grande.
export const PAGINA = `<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 133 — Resumos Poderosos</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;
background:radial-gradient(900px 500px at 85% -10%,#3a2c10 0,transparent 55%),
radial-gradient(700px 420px at -10% 110%,#232833 0,transparent 55%),#14171d;color:#f0ece2;min-height:100vh}
header{max-width:1180px;margin:0 auto;padding:30px 22px 6px;display:flex;flex-wrap:wrap;gap:14px;align-items:end;justify-content:space-between}
h1{margin:0;font-size:34px;letter-spacing:-.5px}h1 .n{color:#f5b83d}
.sub{color:#a8b0bd;margin:6px 0 0;max-width:560px;line-height:1.45}
.pilulas{display:flex;gap:8px;flex-wrap:wrap}
.pilula{border:1px solid #ffffff2a;background:#ffffff10;backdrop-filter:blur(8px);
border-radius:999px;padding:7px 14px;font-size:13px;color:#d8dce4}
.pilula b{color:#f5b83d}
main{max-width:1180px;margin:0 auto;padding:18px 22px 40px}
.antesdepois{display:grid;grid-template-columns:1fr 92px 1fr;gap:0;align-items:stretch}
@media(max-width:860px){.antesdepois{grid-template-columns:1fr}.seta{transform:rotate(90deg);margin:10px auto}}
.vidro{background:linear-gradient(160deg,#ffffff14,#ffffff06);border:1px solid #ffffff22;
border-radius:22px;padding:20px;backdrop-filter:blur(12px);box-shadow:0 18px 40px #0008}
.vidro h2{margin:0 0 4px;font-size:15px;text-transform:uppercase;letter-spacing:2px;color:#a8b0bd}
.vidro h2 .tag{color:#f5b83d}
textarea{width:100%;min-height:300px;resize:vertical;background:#10131899;border:1px solid #ffffff1f;
border-radius:14px;color:#f0ece2;padding:14px;font:15px/1.55 inherit}
textarea:focus,input:focus{outline:2px solid #f5b83d88}
input[type=text]{width:100%;background:#10131899;border:1px solid #ffffff1f;border-radius:12px;
color:#f0ece2;padding:10px 12px;font:15px inherit;margin-bottom:10px}
.controles{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px}
button{background:linear-gradient(135deg,#f5b83d,#e07f2e);border:0;border-radius:999px;
color:#241703;font:700 15px inherit;padding:11px 22px;cursor:pointer;box-shadow:0 6px 20px #f5b83d44}
button:hover{filter:brightness(1.08)}button.sec{background:#ffffff14;color:#f0ece2;box-shadow:none;border:1px solid #ffffff2a}
select{background:#1d2129;color:#f0ece2;border:1px solid #ffffff2a;border-radius:999px;padding:9px 12px;font:inherit}
.seta{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
.seta .pct{font-size:30px;font-weight:800;color:#f5b83d;text-shadow:0 0 24px #f5b83d66}
.seta .rot{font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:#a8b0bd}
.seta .glifo{font-size:34px;color:#f5b83d}
#resumo{font-size:17px;line-height:1.65;min-height:300px}
#resumo .vazio{color:#7c8594}
.grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-top:16px}
.num{font-size:42px;font-weight:800;line-height:1}.num small{font-size:16px;color:#a8b0bd}
.rotulo{color:#a8b0bd;font-size:13px;text-transform:uppercase;letter-spacing:1.5px;margin-top:6px}
.chave{display:inline-block;border:1px solid #f5b83d55;background:#f5b83d14;color:#ffd98a;
border-radius:999px;padding:5px 12px;margin:0 6px 8px 0;font-size:14px}
.frase{border-left:3px solid #f5b83d;padding:6px 0 6px 12px;margin:0 0 12px;color:#e4e0d4;line-height:1.5}
.frase .pts{color:#f5b83d;font-weight:700;font-size:13px}
footer{max-width:1180px;margin:0 auto;padding:0 22px 34px;color:#7c8594;font-size:13px}
</style></head><body>
<header>
<div><h1><span class="n">133</span> Resumos Poderosos</h1>
<p class="sub">Cole um texto longo e receba a síntese: frases-chave escolhidas por
frequência, posição e título — tudo calculado aqui, sem sair da máquina.</p></div>
<nav class="pilulas"><span class="pilula"><b>local</b> 127.0.0.1:1330</span>
<span class="pilula">extrativo</span><span class="pilula">sem nuvem</span></nav>
</header>
<main>
<section class="antesdepois">
<div class="vidro"><h2>Antes <span class="tag">· texto longo</span></h2>
<input type="text" id="titulo" placeholder="Título (opcional — ajuda a pontuar)" aria-label="Título">
<textarea id="texto" placeholder="Cole aqui o artigo, relatório ou capítulo…" aria-label="Texto para resumir"></textarea>
<div class="controles">
<label>Frases no resumo <select id="frases">
<option>3</option><option selected>5</option><option>7</option><option>10</option></select></label>
<button id="resumir">Resumir</button>
<button class="sec" id="exemplo">Usar texto de exemplo</button>
</div></div>
<div class="seta" aria-hidden="true"><div class="pct" id="pct">–%</div>
<div class="rot">compressão</div><div class="glifo">⟶</div></div>
<div class="vidro"><h2>Depois <span class="tag">· síntese útil</span></h2>
<div id="resumo"><p class="vazio">O resumo aparece aqui, com as frases na ordem
original do texto.</p></div>
<div class="controles"><button class="sec" id="copiar">Copiar resumo</button></div>
</div>
</section>
<section class="grade">
<div class="vidro"><div class="num" id="n-palavras">–</div><div class="rotulo">palavras: antes → depois</div></div>
<div class="vidro"><div class="num" id="n-leitura">–</div><div class="rotulo">minutos de leitura</div></div>
<div class="vidro"><div class="num" id="n-frases">–</div><div class="rotulo">frases: antes → depois</div></div>
<div class="vidro"><h2>Palavras-chave</h2><div id="chaves" style="margin-top:12px"></div></div>
</section>
<section class="vidro" style="margin-top:16px"><h2>Frases-chave <span class="tag">· ranking</span></h2>
<div id="ranking" style="margin-top:14px"><p class="vazio" style="color:#7c8594">As cinco frases mais densas do texto, com a pontuação de cada uma.</p></div>
</section>
</main>
<footer>ARA 133 · resumo extrativo local (frequência + posição + título) · nenhum texto é enviado para fora · 127.0.0.1:1330</footer>
<script>
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){
return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var ultimoResumo="";
function mostrar(d){
  ultimoResumo=d.resumo;
  document.getElementById("resumo").innerHTML="<p>"+esc(d.resumo)+"</p>";
  var e=d.estatisticas;
  document.getElementById("pct").textContent="-"+e.compressaoPercentual+"%";
  document.getElementById("n-palavras").innerHTML=e.palavrasOriginal+" <small>→</small> "+e.palavrasResumo;
  document.getElementById("n-leitura").innerHTML=e.minutosLeituraOriginal+" <small>→</small> "+e.minutosLeituraResumo;
  document.getElementById("n-frases").innerHTML=e.frasesOriginal+" <small>→</small> "+e.frasesResumo;
  document.getElementById("chaves").innerHTML=d.palavrasChave.map(function(p){
    return '<span class="chave">'+esc(p.termo)+" · "+p.ocorrencias+"</span>"}).join("");
  document.getElementById("ranking").innerHTML=d.frasesChave.map(function(f){
    return '<p class="frase"><span class="pts">'+f.pontos.toFixed(2)+" pts</span> "+esc(f.texto)+"</p>"}).join("");
}
function resumir(){
  var texto=document.getElementById("texto").value;
  fetch("/api/resumir",{method:"POST",headers:{"content-type":"application/json"},
    body:JSON.stringify({texto:texto,titulo:document.getElementById("titulo").value,
      frases:Number(document.getElementById("frases").value)})})
  .then(function(r){return r.json()}).then(function(d){
    if(d.erro){document.getElementById("resumo").innerHTML='<p class="vazio">'+esc(d.erro)+"</p>";return}
    mostrar(d)});
}
document.getElementById("resumir").onclick=resumir;
document.getElementById("exemplo").onclick=function(){
  fetch("/api/demo").then(function(r){return r.json()}).then(function(d){
    document.getElementById("texto").value=d.textoOriginal;
    document.getElementById("titulo").value=d.titulo;mostrar(d)})};
document.getElementById("copiar").onclick=function(){
  if(ultimoResumo&&navigator.clipboard)navigator.clipboard.writeText(ultimoResumo)};
fetch("/api/demo").then(function(r){return r.json()}).then(function(d){
  document.getElementById("texto").value=d.textoOriginal;
  document.getElementById("titulo").value=d.titulo;mostrar(d)});
</script></body></html>
`;
