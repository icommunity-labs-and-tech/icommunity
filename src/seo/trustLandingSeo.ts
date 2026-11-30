import type { TrustLanding, TrustLanguage } from "../content/trustLandings";
import { webPage, breadcrumbs, type JsonLd } from "../lib/structuredData";
import { SITE_URL } from "./site";
import { IBS_DOCS_URL } from "../content/ibsDocumentation";

// The SoftwareApplication itself remains a single static entity in index.html.
export function trustLandingSchemas(page: TrustLanding, lang: TrustLanguage): JsonLd[] {
  const copy = page.copy[lang];
  const schema = webPage({ path: page.path, name: copy.title, description: copy.description, lang });
  if (page.intent === "product") schema.mainEntity = { "@id": `${SITE_URL}/#ibs` };
  else schema.mentions = { "@id": `${SITE_URL}/#ibs` };
  if (page.documentation) schema.relatedLink = IBS_DOCS_URL;
  return [schema, breadcrumbs([
    { name: lang === "es" ? "Inicio" : "Home", path: "/" },
    { name: copy.h1, path: page.path },
  ])];
}