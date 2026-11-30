import type { Article, Lang } from "../content/articles";
import { articleSchema, breadcrumbs } from "../lib/structuredData";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function staticArticleContent(article: Article, lang: Lang = "en"): string {
  return `<article><h1>${esc(article.title[lang])}</h1>` +
    (article.sources ? `<p>${lang === "es" ? "Por iCommunity · Equipo editorial y técnico" : "By iCommunity · Editorial and technical team"}</p>` : "") +
    article.intro[lang].map((text) => `<p>${esc(text)}</p>`).join("") +
    article.sections[lang].map((section) => `<section><h2>${esc(section.heading)}</h2>` +
      section.paragraphs.map((text) => `<p>${esc(text)}</p>`).join("") +
      (section.code ? `<pre tabindex="0"><code>${esc(section.code)}</code></pre>` : "") +
      (section.bullets ? `<ul>${section.bullets.map((text) => `<li>${esc(text)}</li>`).join("")}</ul>` : "") + `</section>`).join("") +
    (article.sources ? `<section><h2>${lang === "es" ? "Fuentes y documentación" : "Sources and documentation"}</h2><ul>${article.sources.map((source) => `<li><a href="${esc(source.url)}">${esc(source.label[lang])}</a></li>`).join("")}</ul></section>` : "") +
    (article.links ? `<nav><h2>${lang === "es" ? "Infraestructura relacionada" : "Related infrastructure"}</h2><ul>${article.links.map((link) => `<li><a href="${esc(link.url)}">${esc(link.label[lang])}</a></li>`).join("")}</ul></nav>` : "") +
    `<p>${esc(article.cta[lang].text)}</p><a href="/empresa">${esc(article.cta[lang].button)}</a></article>`;
}

export function resourceSchemas(article: Article, lang: Lang = "en") {
  const path = `/recursos/${article.slug}`;
  return [articleSchema({ path, headline: article.title[lang], description: article.description[lang], date: article.date, lang, section: article.category[lang], sources: article.sources?.map((source) => source.url) }), breadcrumbs([
    { name: lang === "es" ? "Inicio" : "Home", path: "/" },
    { name: lang === "es" ? "Recursos" : "Resources", path: "/recursos" },
    { name: article.title[lang], path },
  ])];
}