import { findTrustLanding, trustLandings, type TrustLanding } from "../content/trustLandings";
import { IBS_DOCS_URL } from "../content/ibsDocumentation";

const esc = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const p = (text: string) => `<p>${esc(text)}</p>`;
const list = (items: string[]) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
export function staticLandingContent(page: TrustLanding): string {
  const copy = page.copy.en;
  return `<header>${p(copy.eyebrow)}<h1>${esc(copy.h1)}</h1>${p(copy.intro)}<a href="/empresa">${esc(copy.cta)}</a>${page.documentation ? `<p><a href="${IBS_DOCS_URL}">Official iBS v2 documentation</a></p>` : ""}</header>` +
    copy.sections.map((section) => `<section><h2>${esc(section.title)}</h2>${section.paragraphs.map(p).join("")}${section.bullets ? list(section.bullets) : ""}</section>`).join("") +
    `<section><h2>How it works</h2><ol>${copy.steps.map((step) => `<li><h3>${esc(step.title)}</h3>${p(step.text)}</li>`).join("")}</ol></section>` +
    `<section><h2>Scope and limitations</h2>${list(copy.limitations)}</section>` +
    `<section><h2>Frequently asked questions</h2>${copy.faqs.map((faq) => `<h3>${esc(faq.question)}</h3>${p(faq.answer)}`).join("")}</section>` +
    `<section><h2>Guides and documented cases</h2><ul>${page.links.map((link) => `<li><a href="${link.path}">${esc(link.label.en)}</a></li>`).join("")}</ul></section>` +
    `<section><h2>Related infrastructure</h2><ul>${page.related.map((path) => {
      const related = findTrustLanding(path);
      return related ? `<li><a href="${path}">${esc(related.copy.en.h1)}</a></li>` : "";
    }).join("")}</ul></section><a href="/empresa">${esc(copy.cta)}</a>`;
}

export const staticLandingLinks = () => `<section><h2>Digital trust and evidence infrastructure</h2><ul>${trustLandings.map((page) => `<li><a href="${page.path}">${esc(page.copy.en.h1)}</a> — ${esc(page.copy.en.intro)}</li>`).join("")}</ul></section>`;