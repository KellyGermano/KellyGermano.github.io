// Genera las páginas HTML, el sitemap y los tres PDF del CV.
//   node _build/build.mjs            HTML y PDF (necesita Playwright)
//   node _build/build.mjs --no-pdf   solo HTML
import { mkdirSync, mkdtempSync, writeFileSync, copyFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { site, langs, legal, redirects } from "./content.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const save = (path, html) => {
  const file = join(root, path, path.endsWith("/") ? "index.html" : "");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
};

const link = ([text, href]) => `<a href="${href}">${esc(text)}</a>`;
const contact = [[site.email, `mailto:${site.email}`], ["LinkedIn", `https://www.${site.linkedin}/`], ["GitHub", `https://${site.github}`]];

/** paths: { es, en, pt } con la misma página en cada idioma. */
function page({ lang, paths, title, description, body, extraHead = "", bodyClass = "" }) {
  const t = langs[lang];
  const alternates = Object.entries(paths).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${site.url}${p}">`).join("\n  ");
  const switcher = Object.keys(langs).map((l) =>
    `<a href="${paths[l]}" hreflang="${l}" lang="${l}"${l === lang ? ' aria-current="true"' : ""}>${l.toUpperCase()}</a>`).join("");
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${site.url}${paths[lang]}">
  ${alternates}
  <link rel="alternate" hreflang="x-default" href="${site.url}${paths.es}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${site.url}${paths[lang]}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${site.url}/images/profile_2.jpeg">
  <link rel="stylesheet" href="/style.css">${extraHead}
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ""}>
<a class="skip" href="#contenido">${t.ui.skip}</a>
<header class="bar">
  <nav aria-label="${site.name}">${[[t.ui.projects, `${t.home}#proyectos`], [t.ui.experience, `${t.home}#experiencia`], ["CV", t.cv], [t.ui.contact, `${t.home}#contacto`]].map(link).join("")}</nav>
  <nav class="langs" aria-label="${t.ui.lang}">${switcher}</nav>
</header>
${body}
<footer class="bar">${t.legal.map(link).join("")}</footer>
</body>
</html>
`;
}

const pathsOf = (key) => Object.fromEntries(Object.entries(langs).map(([l, t]) => [l, t[key]]));
const points = (list) => (list ? `<ul>${list.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : "");
const entry = (e) => `<article class="entry"><div class="entry-head"><h3>${esc(e.title)}</h3><p class="dates">${esc(e.dates)}</p></div><p class="muted">${esc(e.place)}</p>${points(e.points)}</article>`;
const toolList = (t) => `<dl class="pairs">${t.tools.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
const section = (id, title, html) => `<section id="${id}"><h2>${title}</h2><div>${html}</div></section>`;

function home(lang) {
  const t = langs[lang];
  const project = (p) => `<article class="entry"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><p class="muted">${esc(p.tech)}</p>${
    p.links ? `<p class="links">${p.links.map(link).join("")}</p>` : `<p class="muted">${esc(p.note)}</p>`}</article>`;
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: site.name, alternateName: "Kelly Germano",
    url: site.url + "/", jobTitle: t.role, image: `${site.url}/images/profile_2.jpeg`,
    address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
    sameAs: [`https://www.${site.linkedin}/`, `https://${site.github}`],
  };
  return page({
    lang, paths: pathsOf("home"), title: `${site.name} | ${t.role}`, description: t.intro,
    extraHead: `\n  <script type="application/ld+json">${JSON.stringify(person)}</script>`,
    body: `<main id="contenido">
<div class="intro">
  <div>
    <h1>${site.name}</h1>
    <p class="role">${esc(t.role)}</p>
  </div>
  <img src="/images/kelly-santos.jpg" alt="${t.ui.photo}" width="120" height="120">
  <div class="intro-text">
    <p>${esc(t.intro)}</p>
    <dl class="pairs">${t.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <p class="actions"><a class="button" href="${t.pdf}">${t.ui.download}</a>${contact.map(link).join("")}</p>
  </div>
</div>
${section("proyectos", t.ui.projects, t.projects.map(project).join("\n"))}
${section("experiencia", t.ui.experience, t.experience.map(entry).join("\n"))}
${section("formacion", t.ui.education, t.education.map(entry).join("\n"))}
${section("herramientas", t.ui.tools, toolList(t))}
${section("contacto", t.ui.contact, `<p class="links">${contact.map(link).join("")}</p>`)}
</main>`,
  });
}

/** El CV: una hoja A4. `print` añade el teléfono, que no se publica en el HTML. */
function cv(lang, { print = false } = {}) {
  const t = langs[lang];
  const bare = site.url.replace("https://", "");
  const items = [
    esc(t.facts[0][1]), ...(print ? [site.phone] : []),
    link([site.email, `mailto:${site.email}`]), link([bare, site.url + "/"]),
    link([site.linkedin, `https://www.${site.linkedin}/`]), link([site.github, `https://${site.github}`]),
  ];
  const absolute = (href) => (href.startsWith("/") ? site.url + href : href);
  const project = (p) => `<article class="entry"><div class="entry-head"><h3>${esc(p.title)}</h3><p class="dates">${esc(p.tech)}</p></div><p>${esc(p.text)}</p>${
    p.links ? `<p>${p.links.map(([, h]) => link([absolute(h).replace("https://", "").replace(/\/$/, ""), absolute(h)])).join(", ")}</p>` : ""}</article>`;
  const sheet = `<main id="contenido" class="sheet">
<h1>${site.name}</h1>
<p class="role">${esc(t.role)}</p>
<ul class="contact">${items.map((i) => `<li>${i}</li>`).join("")}</ul>
${section("perfil", t.ui.profile, `<p>${esc(t.intro)}</p>`)}
${section("experiencia", t.ui.experience, t.experience.map(entry).join("\n"))}
${section("proyectos", t.ui.projects, t.projects.map(project).join("\n"))}
${section("formacion", t.ui.education, t.education.map(entry).join("\n"))}
${section("herramientas", t.ui.tools, toolList(t))}
${section("idiomas", t.ui.languages, `<p>${esc(t.facts[1][1])}</p>`)}
</main>`;
  return page({
    lang, paths: pathsOf("cv"), title: `CV | ${site.name}`, description: `CV: ${site.name}. ${t.role}.`, bodyClass: "cv",
    body: `<p class="bar cv-actions"><a class="button" href="${t.pdf}">${t.ui.download}</a></p>\n${sheet}`,
  });
}

const sitemap = [];
for (const lang of Object.keys(langs)) {
  save(langs[lang].home, home(lang));
  save(langs[lang].cv, cv(lang));
  sitemap.push(langs[lang].home, langs[lang].cv);
}
for (const byLang of Object.values(legal)) {
  const paths = Object.fromEntries(Object.entries(byLang).map(([l, [p]]) => [l, p]));
  for (const [lang, [path, title, paragraphs]] of Object.entries(byLang)) {
    save(path, page({
      lang, paths, title: `${title} | ${site.name}`, description: `${title}. ${site.name}.`,
      body: `<main id="contenido" class="plain"><h1>${title}</h1>${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</main>`,
    }));
    sitemap.push(path);
  }
}
for (const [from, to] of Object.entries(redirects)) {
  save(from, `<!doctype html>
<meta charset="utf-8">
<title>${site.name}</title>
<link rel="canonical" href="${site.url}${to.split("#")[0]}">
<meta http-equiv="refresh" content="0; url=${to}">
<a href="${to}">${site.url}${to}</a>
`);
}
sitemap.push("/demand-forecasting/");
save("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((p) => `  <url><loc>${site.url}${p}</loc></url>`).join("\n")}
</urlset>
`);

if (!process.argv.includes("--no-pdf")) {
  // createRequire también encuentra un Playwright instalado de forma global (NODE_PATH).
  const { chromium } = createRequire(import.meta.url)("playwright");
  const browser = await chromium.launch();
  const tmpDir = mkdtempSync(join(tmpdir(), "cv-"));
  for (const lang of Object.keys(langs)) {
    const tab = await browser.newPage();
    // La hoja se carga desde disco: la CSP y las rutas absolutas se sustituyen por el CSS local.
    const css = pathToFileURL(join(root, "style.css")).href;
    const tmp = join(tmpDir, `${lang}.html`);
    writeFileSync(tmp, cv(lang, { print: true }).replace(/\s*<meta http-equiv="Content-Security-Policy"[^>]*>/, "").replace('href="/style.css"', `href="${css}"`));
    await tab.goto(pathToFileURL(tmp).href);
    await tab.pdf({ path: join(root, langs[lang].pdf), format: "A4", preferCSSPageSize: true, tagged: true });
    await tab.close();
  }
  await browser.close();
  copyFileSync(join(root, langs.es.pdf), join(root, "cv/Kelly_Germano_CV.pdf")); // enlace antiguo
}
