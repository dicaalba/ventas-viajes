#!/usr/bin/env node
/*
 * Genera, para cada producto DISPONIBLE:
 *   - p/<slug>/index.html        página con la vista previa (Open Graph) propia del producto.
 *                                Al abrirla, redirige a la tienda y baja hasta ese producto.
 *   - fotos/compartir/<slug>.jpg imagen de vista previa (1200x630) con foto, precio y ahorro.
 *
 * WhatsApp lee estas etiquetas al compartir el enlace, así cada producto muestra su propia miniatura.
 *
 * Uso (desde la carpeta del proyecto, cada vez que cambies productos.js):
 *   node scripts/generar-compartir.js
 *
 * Requiere Google Chrome (macOS) y la herramienta "sips" de macOS.
 * Opcional: CHROME=/ruta/a/chrome node scripts/generar-compartir.js
 */
const fs = require("fs");
const os = require("os");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const RAIZ = path.resolve(__dirname, "..");
const CHROME = process.env.CHROME || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const DIR_PAGINAS = path.join(RAIZ, "p");
const DIR_IMAGENES = path.join(RAIZ, "fotos", "compartir");

// ---- Leer productos.js ----
const ctx = vm.createContext({});
const datos = vm.runInContext(
  fs.readFileSync(path.join(RAIZ, "productos.js"), "utf8") +
    "\n;({ PRODUCTOS, SITIO, MONEDA, TITULO })",
  ctx
);
const { PRODUCTOS, SITIO, MONEDA } = datos;

// Debe coincidir con la función "slug" de index.html
const slug = (t) =>
  t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const esc = (t) => String(t).replace(/[&<>"']/g,
  (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---- Packs: mismos cálculos que index.html ----
const porNombre = Object.fromEntries(PRODUCTOS.map((p) => [p.nombre, p]));
PRODUCTOS.filter((p) => p.incluye).forEach((pack) => {
  const items = pack.incluye.map((n) => porNombre[n]);
  if (items.some((x) => !x)) { pack.vendido = true; return; }
  pack.precioRegular = items.reduce((s, x) => s + (x.precioRegular || x.precio), 0);
  pack.vendido = items.some((x) => x.vendido);
});

// ---- Limpiar solo las carpetas que este script genera ----
for (const dir of [DIR_PAGINAS, DIR_IMAGENES]) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

// ---- Imagen de vista previa de un producto ----
function htmlImagen(p) {
  const ahorroSoles = p.precioRegular > p.precio ? p.precioRegular - p.precio : 0;
  const ahorro = ahorroSoles ? Math.round((ahorroSoles / p.precioRegular) * 100) : 0;
  const foto = p.imagen ? `file://${path.join(RAIZ, p.imagen)}` : "";
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;600;700&family=Fraunces:opsz,wght@9..144,600&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#fff;font-family:"DM Sans",sans-serif;color:#1c2733;display:flex;align-items:center;gap:48px;padding:48px 64px;overflow:hidden}
.f{flex:none;width:${p.incluye ? "560px" : "460px"};height:${p.incluye ? "280px" : "460px"};background:#fff;border-radius:28px;box-shadow:0 0 0 2px rgba(28,39,51,.08),0 8px 24px rgba(28,39,51,.08);display:grid;place-items:center;padding:20px;overflow:hidden}
.f img{width:100%;height:100%;object-fit:contain}
.t{flex:1;min-width:0;display:flex;flex-direction:column;gap:18px}
.e{display:flex;align-items:center;gap:14px;font-size:24px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#8a4f00}
.b{background:#f5b82e;color:#2b1d00;border-radius:999px;padding:6px 16px;font-size:26px;letter-spacing:0}
h1{font-family:"Fraunces",Georgia,serif;font-size:${p.nombre.length > 40 ? "42px" : "52px"};line-height:1.08;letter-spacing:-.02em;font-weight:600;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.p{font-family:"Fraunces",Georgia,serif;font-size:96px;line-height:1;font-weight:600;letter-spacing:-.01em}
.c{background:#fbf3e3;border-radius:18px;padding:16px 22px;font-size:28px;color:#4b5662;line-height:1.4}
.c s{text-decoration-thickness:2px}.c strong{display:block;color:#8a4f00;font-size:30px}
.d{font-size:24px;font-weight:600;color:#17724a}
</style></head><body>
<div class="f">${foto ? `<img src="${foto}">` : ""}</div>
<div class="t">
  <div class="e"><span>${p.incluye ? "Precio pack" : "Precio oferta"}</span>${ahorro ? `<span class="b">-${ahorro}%</span>` : ""}</div>
  <h1>${esc(p.nombre)}</h1>
  <div class="p">${esc(MONEDA)} ${esc(p.precio)}</div>
  ${ahorroSoles ? `<div class="c">Otras tiendas <s>${esc(MONEDA)} ${esc(p.precioRegular)}</s><strong>Ahorras ${esc(MONEDA)} ${esc(ahorroSoles)}</strong></div>` : ""}
  <div class="d">${esc(new URL(SITIO).host)}</div>
</div></body></html>`;
}

function generarImagen(p, id) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "compartir-"));
  const html = path.join(tmp, "tarjeta.html");
  const png = path.join(tmp, "tarjeta.png");
  fs.writeFileSync(html, htmlImagen(p));
  execFileSync(CHROME, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--window-size=1200,630",
    "--virtual-time-budget=8000", `--screenshot=${png}`, `file://${html}`,
  ], { stdio: "ignore", timeout: 60000 });
  execFileSync("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "85", png,
    "--out", path.join(DIR_IMAGENES, `${id}.jpg`)], { stdio: "ignore" });
  fs.rmSync(tmp, { recursive: true, force: true });
}

// ---- Página con la vista previa (Open Graph) del producto ----
function htmlPagina(p, id) {
  const ahorroSoles = p.precioRegular > p.precio ? p.precioRegular - p.precio : 0;
  const titulo = `${p.nombre} - ${MONEDA} ${p.precio}`;
  const descripcion = ahorroSoles
    ? `${p.descripcion} Otras tiendas ${MONEDA} ${p.precioRegular}. Ahorras ${MONEDA} ${ahorroSoles}.`
    : p.descripcion;
  const destino = `${SITIO}#${id}`;
  const url = `${SITIO}p/${id}/`;
  const imagen = `${SITIO}fotos/compartir/${id}.jpg`;
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(titulo)}</title>
  <meta name="description" content="${esc(descripcion)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_PE">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:title" content="${esc(titulo)}">
  <meta property="og:description" content="${esc(descripcion)}">
  <meta property="og:image" content="${esc(imagen)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(p.nombre)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta http-equiv="refresh" content="0;url=${esc(destino)}">
  <script>location.replace(${JSON.stringify(destino)});</script>
</head>
<body>
  <p><a href="${esc(destino)}">Ver ${esc(p.nombre)}</a></p>
</body>
</html>
`;
}

// ---- Generar para los productos disponibles ----
const disponibles = PRODUCTOS.filter((p) => !p.vendido);
const usados = new Set();
for (const p of disponibles) {
  const id = slug(p.nombre);
  if (usados.has(id)) { console.warn(`Aviso: nombre repetido, se omite: ${p.nombre}`); continue; }
  usados.add(id);
  generarImagen(p, id);
  fs.mkdirSync(path.join(DIR_PAGINAS, id), { recursive: true });
  fs.writeFileSync(path.join(DIR_PAGINAS, id, "index.html"), htmlPagina(p, id));
  console.log(`OK  ${id}`);
}
console.log(`\nListo: ${usados.size} productos.`);
