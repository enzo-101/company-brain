#!/usr/bin/env node
// Confere a estrutura de um Company Brain. Sem dependências.
// Uso: node conferir.mjs [pasta-do-brain] [--dias 14]
// Sai com código 1 se houver erro. Nunca imprime o conteúdo de um possível segredo.
import fs from "fs";
import path from "path";

const args = process.argv.slice(2);
const iDias = args.indexOf("--dias");
const dias = iDias >= 0 ? Number(args[iDias + 1]) : 14;
const raiz = path.resolve(args.find((a, i) => !a.startsWith("--") && (iDias < 0 || i !== iDias + 1)) || ".");

const PULAR = new Set([".git", ".obsidian", "node_modules"]);
const NAO_CANONICO = new Set(["fontes", "meetings", "legado", "prova", "operacao", ".brain", "distribuicao"]);
const ESTRUTURA = new Set(["MAPA.md", "AGENTS.md", "README.md", "CLAUDE.md", "INDEX.md"]);
const STATUS = new Set(["vigente", "substituido", "rascunho"]);
const TEXTO = new Set([".md", ".txt", ".json", ".jsonl", ".yml", ".yaml", ".toml", ".sh", ".py", ".mjs", ".js", ".env", ".csv"]);
const SEGREDOS = [
  /sk-[A-Za-z0-9_-]{20,}/,
  /gh[pousr]_[A-Za-z0-9]{20,}/,
  /xox[baprs]-[A-Za-z0-9-]{10,}/,
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /Bearer\s+[A-Za-z0-9._-]{24,}/,
];

const erros = [], avisos = [];
const rel = p => path.relative(raiz, p).split(path.sep).join("/");
const semExt = p => p.replace(/\.md$/i, "");

function andar(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (PULAR.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) andar(p, out); else out.push(p);
  }
  return out;
}
function frontmatter(texto) {
  const t = texto.replace(/\r\n?/g, "\n").replace(/^﻿/, "");
  if (!t.startsWith("---")) return null;
  const fim = t.indexOf("\n---", 3);
  if (fim < 0) return null;
  const campos = {};
  for (const linha of t.slice(3, fim).split(/\r?\n/)) {
    const m = linha.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (m) campos[m[1]] = m[2].trim().replace(/^["']|["']$/g, "");
  }
  return campos;
}
function links(texto) {
  const out = [];
  for (const m of texto.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|[^\]]*)?\]\]/g)) {
    const alvo = m[1].trim();
    if (alvo && !alvo.includes("{{") && !alvo.includes("…")) out.push(alvo);
  }
  return out;
}

if (!fs.existsSync(raiz)) { console.error("Pasta não encontrada: " + raiz); process.exit(1); }
for (const f of ["MAPA.md", "AGENTS.md", ".brain/estado.md"])
  if (!fs.existsSync(path.join(raiz, f))) erros.push(`Falta o arquivo ${f}`);

const todos = andar(raiz).map(rel);
const md = todos.filter(f => f.toLowerCase().endsWith(".md"));
const porCaminho = new Set(md.map(f => semExt(f).toLowerCase()));
const porNome = new Set(md.map(f => semExt(path.posix.basename(f)).toLowerCase()));
const existe = (alvo, de) => {
  const a = semExt(alvo).toLowerCase();
  const relativo = path.posix.normalize(path.posix.join(path.posix.dirname(de), a));
  return porCaminho.has(a) || porCaminho.has(relativo) || porNome.has(path.posix.basename(a));
};

const canonicas = md.filter(f => {
  const partes = f.split("/"), nome = partes.at(-1);
  return !NAO_CANONICO.has(partes[0]) && !ESTRUTURA.has(nome) && !nome.startsWith("_");
});
const indices = md.filter(f => /(^|\/)(MAPA|INDEX)\.md$/.test(f));
const mesAtual = new Date().toISOString().slice(0, 7);

for (const f of canonicas) {
  const fm = frontmatter(fs.readFileSync(path.join(raiz, f), "utf8"));
  if (!fm) { erros.push(`${f}: sem cabeçalho (dono, atualizado, status)`); continue; }
  for (const campo of ["dono", "atualizado", "status"])
    if (!fm[campo]) erros.push(`${f}: falta "${campo}"`);
  if (fm.status && !STATUS.has(fm.status)) erros.push(`${f}: status "${fm.status}" não é vigente, substituido nem rascunho`);
  if (fm.atualizado && !/^\d{4}-\d{2}-\d{2}$/.test(fm.atualizado)) erros.push(`${f}: "atualizado" deve ser AAAA-MM-DD`);
  if (fm.revisar_em && !/^\d{4}-\d{2}/.test(fm.revisar_em)) erros.push(`${f}: "revisar_em" deve ser AAAA-MM`);
  else if (fm.status === "vigente" && fm.revisar_em && fm.revisar_em.slice(0, 7) < mesAtual) avisos.push(`${f}: revisão vencida (${fm.revisar_em})`);
  if (fm.status === "vigente" && !fm.revisar_em) avisos.push(`${f}: sem "revisar_em"`);
  if (fm.status === "rascunho") avisos.push(`${f}: ainda é rascunho`);
}

const ligadas = new Set();
for (const f of [...indices, ...canonicas]) {
  const ehIndice = indices.includes(f);
  for (const alvo of links(fs.readFileSync(path.join(raiz, f), "utf8"))) {
    if (!existe(alvo, f)) (ehIndice ? erros : avisos).push(`${f}: link quebrado [[${alvo}]]`);
    else if (ehIndice) { ligadas.add(semExt(alvo).toLowerCase()); ligadas.add(path.posix.basename(semExt(alvo)).toLowerCase()); }
  }
}
for (const f of canonicas) {
  const a = semExt(f).toLowerCase();
  if (!ligadas.has(a) && !ligadas.has(path.posix.basename(a))) avisos.push(`${f}: fora do MAPA e de qualquer INDEX`);
}

for (const f of todos) {
  if (!TEXTO.has(path.extname(f).toLowerCase()) && !path.posix.basename(f).startsWith(".env")) continue;
  const p = path.join(raiz, f);
  if (fs.statSync(p).size > 2_000_000) continue;
  const t = fs.readFileSync(p, "utf8");
  if (SEGREDOS.some(r => r.test(t))) erros.push(`${f}: parece conter uma chave ou senha. Tire do repositório e troque a chave`);
}

const hoje = Date.now();
const grupos = {};
for (const f of todos) {
  const partes = f.split("/");
  const grupo = partes[0] === "meetings" ? "meetings" : partes[0] === "fontes" && partes.length > 2 ? `fontes/${partes[1]}` : null;
  const m = grupo && partes.at(-1).match(/^(\d{4}-\d{2}-\d{2})/);
  if (m && (!grupos[grupo] || m[1] > grupos[grupo])) grupos[grupo] = m[1];
}
for (const [grupo, data] of Object.entries(grupos)) {
  const idade = Math.floor((hoje - Date.parse(data)) / 864e5);
  if (idade > dias) avisos.push(`${grupo}: último arquivo é de ${data}, há ${idade} dias`);
}

console.log(`Company Brain em ${raiz}`);
console.log(`${canonicas.length} páginas com dono, ${md.length} arquivos Markdown, ${Object.keys(grupos).length} fontes com data`);
console.log(`\nErros: ${erros.length}`); erros.forEach(e => console.log("  ✗ " + e));
console.log(`\nAvisos: ${avisos.length}`); avisos.forEach(a => console.log("  ! " + a));
if (!erros.length && !avisos.length) console.log("\nNada a corrigir na estrutura.");
process.exit(erros.length ? 1 : 0);
