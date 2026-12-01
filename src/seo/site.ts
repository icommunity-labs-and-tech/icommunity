// Single source of truth for the canonical origin and static SEO metadata.
// Used by PageSEO/structuredData (runtime), scripts/generate-sitemap.ts and the
// build-time prerender plugin (scripts/seo-prerender.ts). Keep it dependency-free.

// Canonical host is the apex domain: www.icommunity.io redirects here and
// Search Console traffic is recorded on https://icommunity.io/.
import { trustLandings } from "../content/trustLandings";
import { BLOG_LEGACY_REDIRECTS } from "../content/blogLegacyRedirects";

export const SITE_URL = "https://icommunity.io";

export const TRUST_METADATA = {
  "/": {
    en: { title: "iCommunity Digital Trust Infrastructure | iBS API", description: "iCommunity Digital Trust Infrastructure: iBS enterprise Blockchain Evidence API for verifiable evidence, hashing, timestamping, data integrity and audit-ready records." },
    es: { title: "iCommunity Digital Trust Infrastructure | API iBS", description: "iCommunity Digital Trust Infrastructure: API empresarial iBS de evidencia blockchain, hashing, sellado de tiempo, integridad de datos y trazabilidad para auditorías." },
  },
  "/soluciones": {
    en: { title: "Solutions: CertyPass, Privaro, Certyfile, Musicdibs", description: "CertyPass, Privaro, Certyfile and Musicdibs: product traceability, AI data governance, document certification, AI music creation, rights registration and distribution on iCommunity infrastructure." },
    es: { title: "Soluciones: CertyPass, Privaro, Certyfile, Musicdibs", description: "CertyPass, Privaro, Certyfile y Musicdibs: trazabilidad de productos, gobernanza de datos para IA, certificación documental, creación musical con IA, registro y distribución con iCommunity." },
  },
  "/empresa": {
    en: { title: "About iCommunity | Digital Trust Infrastructure", description: "Meet iCommunity, a Spain-based European provider of Digital Trust Infrastructure and the iBS enterprise Blockchain Evidence API for integrity and traceability." },
    es: { title: "Empresa | iCommunity Digital Trust Infrastructure", description: "Conoce iCommunity, proveedor europeo con sede en España de Digital Trust Infrastructure y de la API empresarial iBS para evidencia verificable y trazabilidad." },
  },
  "/partners": {
    en: { title: "Partner Program for Integrators — iCommunity", description: "Join the iCommunity partner ecosystem: technology integrators, certification bodies, SaaS platforms and public administrations." },
    es: { title: "Programa de partners e integradores — iCommunity", description: "Únete al ecosistema de partners de iCommunity: integradores tecnológicos, entidades certificadoras, plataformas SaaS y administraciones públicas." },
  },
};

export const seoTitle = (title: string) =>
  title.includes("iCommunity") || title.length + " — iCommunity".length > 60 ? title : `${title} — iCommunity`;

export const NEWS_BLOG = "https://noticias.icommunity.io";

export interface StaticRoute {
  path: string;
  title: string;
  description: string;
  h1: string;
  changefreq: "weekly" | "monthly";
  priority: string;
}

// English metadata: crawlers render with an English locale, so the prerendered
// HTML matches what Googlebot sees after hydration.
export const STATIC_ROUTES: StaticRoute[] = [
  ...trustLandings.map((page): StaticRoute => ({ path: page.path, title: page.copy.en.title, description: page.copy.en.description, h1: page.copy.en.h1, changefreq: "monthly", priority: page.intent === "product" ? "0.9" : "0.7" })),
  {
    path: "/",
    ...TRUST_METADATA["/"].en,
    h1: "Turn digital processes into auditable evidence",
    changefreq: "weekly",
    priority: "1.0",
  },
  {
    path: "/soluciones",
    ...TRUST_METADATA["/soluciones"].en,
    h1: "Solutions on iCommunity infrastructure",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/partners",
    ...TRUST_METADATA["/partners"].en,
    h1: "Grow your business with verifiable trust",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/empresa",
    ...TRUST_METADATA["/empresa"].en,
    h1: "Independent technology infrastructure for regulated systems",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/recursos",
    title: "Blockchain Resources & Guides — iCommunity",
    description:
      "iBS API tutorials and practical guides to blockchain evidence, timestamping, audit workflows, KYC/KYB and enterprise digital trust from iCommunity.",
    h1: "Resources and guides",
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    path: "/blog",
    title: "Blog: Blockchain, Evidence and Company News — iCommunity",
    description:
      "Articles on blockchain, IPFS, copyright and GDPR, success stories and iCommunity company news since 2019.",
    h1: "Blog and news",
    changefreq: "weekly",
    priority: "0.7",
  },
  {
    path: "/financiacion",
    title: "EU and CDTI Co-funded Projects — iCommunity",
    description:
      "European and national funded projects: PRTR 2025, DATIA, Cervera, NEOTEC and youth employment programs.",
    h1: "EU and CDTI co-funded projects",
    changefreq: "monthly",
    priority: "0.4",
  },
  {
    path: "/legal",
    title: "Legal Notice, Privacy & Cookies — iCommunity",
    description:
      "Legal notice, GDPR-compliant privacy policy and cookie policy of iCommunity Labs & Tech S.L. (Madrid, Spain).",
    h1: "Legal notice, privacy and cookies",
    changefreq: "monthly",
    priority: "0.3",
  },
  {
    path: "/terminos",
    title: "Terms of Service — iCommunity",
    description: "Service conditions of iCommunity Labs & Tech S.L. based on EU regulation (Directive 2011/83/EU, GDPR, DSA).",
    h1: "Terms of service",
    changefreq: "monthly",
    priority: "0.3",
  },
  {
    path: "/reembolsos",
    title: "Refund Policy — iCommunity",
    description: "Refund and withdrawal policy of iCommunity Labs & Tech S.L., compliant with EU consumer law.",
    h1: "Refund policy",
    changefreq: "monthly",
    priority: "0.3",
  },
];

// Legacy WordPress URLs whose topic now lives on the main site: redirect here
// (keeps authority on icommunity.io) instead of sending them to the news blog.
export const LEGACY_INTERNAL_REDIRECTS: Record<string, string> = {
  // Imported posts (/blog) and retired product pages (iPass → CertyPass, CertyFile → /soluciones)
  ...BLOG_LEGACY_REDIRECTS,
  // The former BaaS root is now a canonical page; preserve the old EN alias.
  // Do not redirect all BaaS children: their existing destinations stay intact.
  "/en/blockchain-as-a-service/": "/blockchain-as-a-service",
  "/tokenizacion-de-pagos/": "/recursos/tokenizacion-de-pagos",
  "/tokenizacion-de-pagos-mediante-blockchain/": "/recursos/tokenizacion-de-pagos",
  "/en/tokenization-of-payments/": "/recursos/tokenizacion-de-pagos",
  "/en/blockchain-payment-tokenization/": "/recursos/tokenizacion-de-pagos",
  "/tokenizacion-inmobiliaria/": "/recursos/tokenizacion-inmobiliaria",
  "/en/real-estate-tokenization/": "/recursos/tokenizacion-inmobiliaria",
  "/8-casos-de-uso-de-blockchain-con-mayor-potencial/": "/recursos/casos-de-uso-blockchain",
  "/en/8-blockchain-use-cases-with-the-most-potential/": "/recursos/casos-de-uso-blockchain",
  "/sobre-nosotros/": "/empresa",
  "/en/about-us/": "/empresa",
  "/contacto/": "/empresa",
  "/en/contact/": "/empresa",
  "/politica-de-privacidad/": "/legal",
  "/en/privacy-policy/": "/legal",
  "/en/partners/": "/partners",
  // Digital Product Passport (CertyPass)
  "/el-pasaporte-digital-de-productos-dpp-de-la-ue-clave-para-la-transparencia-y-sostenibilidad/": "/recursos/pasaporte-digital-de-producto-dpp",
  "/en/the-eu-digital-product-passport-dpp-key-to-transparency-and-sustainability/": "/recursos/pasaporte-digital-de-producto-dpp",
  "/category/pasaporte-digital-de-productos/": "/recursos/pasaporte-digital-de-producto-dpp",
  "/en/category/digital-product-passport/": "/recursos/pasaporte-digital-de-producto-dpp",
  "/desafios-tecnicos-y-de-implementacion-del-dpp-costes-infraestructura-aceptacion/": "/recursos/desafios-implementacion-dpp",
  "/en/technical-and-implementation-challenges-of-the-dpp-costs-infrastructure-acceptance/": "/recursos/desafios-implementacion-dpp",
  "/impacto-ambiental-del-dpp-reduccion-de-residuos-y-mejores-practicas-de-reciclaje/": "/recursos/impacto-ambiental-dpp",
  "/en/environmental-impact-of-the-dpp-waste-reduction-and-improved-recycling-practices/": "/recursos/impacto-ambiental-dpp",
  // Verifactu
  "/blockchain-para-adaptar-cualquier-solucion-de-facturacion-a-verifactu/": "/recursos/verifactu-blockchain",
  "/en/blockchain-to-adapt-any-billing-solution-to-verifactu/": "/recursos/verifactu-blockchain",
  // Document traceability / verifiable evidence
  "/la-importancia-de-la-trazabilidad-de-documentos-en-la-era-digital/": "/recursos/trazabilidad-documental",
  "/en/the-importance-of-document-traceability-in-the-digital-age/": "/recursos/trazabilidad-documental",
  "/certificacion-de-documentos/": "/recursos/trazabilidad-documental",
  "/blockchain-as-a-service/documentos/": "/recursos/trazabilidad-documental",
  "/en/blockchain-as-a-service/documentos/": "/recursos/trazabilidad-documental",
  "/certificacion-de-archivos-criticos-con-blockchain/": "/recursos/trazabilidad-documental",
  "/en/certification-of-critical-files-with-blockchain/": "/recursos/trazabilidad-documental",
  // AI + data protection (Privaro)
  "/como-se-complementan-la-ia-y-blockchain/": "/recursos/ai-act-datos-personales-llm",
  "/en/how-ai-and-blockchain-complement-each-other/": "/recursos/ai-act-datos-personales-llm",
  "/en/how-can-chatgpt-benefit-from-the-use-of-blockchain/": "/recursos/ai-act-datos-personales-llm",
};

export const canonicalUrl = (path: string) =>
  path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path.replace(/\/+$/, "")}`;
