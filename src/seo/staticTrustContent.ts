import { trustCopy, ecosystemProducts, companyPrinciples, partnerModels } from "../content/digitalTrust";
import { articles } from "../content/articles";

import { staticLandingLinks } from "./staticLandingContent";

const escapeHtml = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const paragraph = (text: string) => `<p>${escapeHtml(text)}</p>`;
const products = () => `<section><h2>Solutions built on iCommunity</h2>${ecosystemProducts.map((product) =>
  `<article><h3><a href="${product.url}">${product.name}</a></h3>${paragraph(product.description.en)}${product.guides.map((slug) => {
    const guide = articles.find((article) => article.slug === slug);
    return guide ? `<p><a href="/recursos/${slug}">${escapeHtml(guide.title.en)}</a></p>` : "";
  }).join("")}</article>`).join("")}</section>`;

// Summaries use the same public copy as the interactive page; no crawler-only claims.
export function staticTrustContent(path: string): string | undefined {
  const copy = trustCopy.en;
  if (path === "/") return `<h1>${copy.headline}</h1>${paragraph(copy.support)}
<section id="trust-architecture"><h2>From digital events to audit-ready evidence</h2>${paragraph(copy.architecture)}${paragraph(copy.boundary)}<p><a href="/blockchain-evidence-api">Explore the iBS enterprise API</a></p>
<ol><li>Capture: digital event recorded</li><li>Certification: cryptographic fingerprint and timestamp</li><li>Record: retrievable evidence</li><li>Verification: evidence for audit</li></ol></section>
<section id="segments"><h2>Use cases</h2><p>KYC verifications, supply chain events, AI analysis and decisions.</p></section>${products()}
<section id="cases"><h2>Success stories</h2><p>iCommunity powers document traceability in public procurement processes for the Madrid City Council.</p></section>`;
  if (path === "/soluciones") return `<h1>${copy.solutionHeading}</h1>${paragraph(copy.solutionIntro)}${products()}<section><h2>${copy.evidenceHeading}</h2>${paragraph(copy.evidenceIntro)}<p><a href="/blockchain-evidence-api">Explore the iBS API</a></p>${paragraph(copy.boundary)}<p><a href="/recursos/trazabilidad-documental">Document traceability</a> · <a href="/recursos/verifactu-blockchain">Verifactu invoicing records</a></p></section>`;
  if (path === "/empresa") return `<h1>Independent technology infrastructure for regulated systems</h1>${paragraph(copy.companyIntro)}<section><h2>Our mission</h2>${paragraph(copy.mission)}<p><a href="/digital-trust-infrastructure">Our Digital Trust Infrastructure</a></p></section><section><h2>Our principles</h2>${companyPrinciples.en.map((p) => `<h3>${p.title}</h3>${paragraph(p.text)}`).join("")}</section><section><h2>Commitment to European standards and regulation</h2><p>Aligned with European regulatory frameworks and institutional projects, we develop infrastructure ready for regulated environments and public oversight.</p></section><section><h2>Contact iCommunity</h2><p>Technology integration, regulatory oversight, institutional projects and strategic collaboration.</p></section>`;
  if (path === "/partners") return `<h1>Grow your business with verifiable trust</h1>${paragraph(copy.partnerIntro)}<section id="model"><h2>Collaboration model</h2>${partnerModels.en.map((p) => `<h3>${p.title}</h3>${paragraph(p.text)}`).join("")}</section><section><h2>Partner types</h2><ul><li>SaaS platforms: verifiable evidence integration in digital products.</li><li>Certification bodies: evidentiary infrastructure for certification processes.</li><li>Technology integrators: trust components for enterprise solutions.</li><li>Public administrations: verifiable evidence in regulated and institutional processes.</li><li>European projects: traceability and compliance in R&amp;D&amp;I consortia.</li></ul></section><p>Interoperable infrastructure for regulated systems.</p>`;
  if (path === "/recursos") return `<h1>Resources</h1><p>Practical guides on blockchain, tokenization and digital trust, written by the team that builds the infrastructure.</p>${staticLandingLinks()}<ul>${articles.map((a) => `<li><a href="/recursos/${a.slug}">${escapeHtml(a.title.en)}</a> — ${escapeHtml(a.description.en)}</li>`).join("")}</ul>`;
  return undefined;
}