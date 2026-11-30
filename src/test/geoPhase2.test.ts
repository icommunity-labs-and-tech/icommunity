import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { trustLandings, findTrustLanding } from "../content/trustLandings";
import { STATIC_ROUTES, LEGACY_INTERNAL_REDIRECTS, canonicalUrl } from "../seo/site";
import { trustLandingSchemas } from "../seo/trustLandingSeo";

const paths = ["/blockchain-evidence-api", "/digital-trust-infrastructure", "/blockchain-timestamping-api", "/blockchain-as-a-service", "/digital-evidence-platform"];

describe("GEO Phase 2 routes and entity boundaries", () => {
  it("registers exactly the five approved landing paths once for static generation", () => {
    expect(trustLandings.map((page) => page.path)).toEqual(paths);
    for (const path of paths) expect(STATIC_ROUTES.filter((route) => route.path === path)).toHaveLength(1);
    expect(new Set(STATIC_ROUTES.map((route) => route.path)).size).toBe(STATIC_ROUTES.length);
  });

  it("gives the legacy BaaS root a page without redirecting its child content", () => {
    expect(findTrustLanding("/blockchain-as-a-service/")?.path).toBe("/blockchain-as-a-service");
    expect(LEGACY_INTERNAL_REDIRECTS["/blockchain-as-a-service/"]).toBeUndefined();
    expect(LEGACY_INTERNAL_REDIRECTS["/en/blockchain-as-a-service/"]).toBe("/blockchain-as-a-service");
    expect(LEGACY_INTERNAL_REDIRECTS["/blockchain-as-a-service/documentos/"]).toBe("/recursos/trazabilidad-documental");
    expect(LEGACY_INTERNAL_REDIRECTS["/blockchain-as-a-service/registro-propiedad/"]).toBe("/blog/registro-propiedad");
  });

  it("keeps one iBS entity with the dedicated product URL and original provider relationship", () => {
    const match = readFileSync("index.html", "utf8").match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(match).not.toBeNull();
    if (!match) throw new Error("Missing static entity graph");
    const graph = (JSON.parse(match[1]) as { "@graph": Record<string, unknown>[] })["@graph"];
    const ibs = graph.filter((entry) => entry["@id"] === "https://icommunity.io/#ibs");
    expect(ibs).toHaveLength(1);
    expect(ibs[0].url).toBe("https://icommunity.io/blockchain-evidence-api");
    expect(ibs[0].provider).toEqual({ "@id": "https://icommunity.io/#organization" });
    expect(ibs[0]).not.toHaveProperty("offers");
    expect(ibs[0]).not.toHaveProperty("aggregateRating");
    expect(ibs[0].subjectOf).toEqual({ "@type": "TechArticle", name: "Official iBS v2 API documentation", url: "https://api.icommunitylabs.com/v2/docs" });
    expect(graph.find((entry) => entry["@type"] === "Organization")?.address).toEqual({
      "@type": "PostalAddress", streetAddress: "Calle Colmenares, 3 – Bajo Dcha", addressLocality: "Madrid", postalCode: "28014", addressCountry: "ES",
    });
  });

  it("links both language versions to the same canonical and does not duplicate the software or add FAQ schema", () => {
    for (const page of trustLandings) {
      for (const lang of ["en", "es"] as const) {
        const schemas = trustLandingSchemas(page, lang);
        expect(schemas.map((schema) => schema["@type"])).toEqual(["WebPage", "BreadcrumbList"]);
        expect(schemas[0].url).toBe(canonicalUrl(page.path));
        expect(schemas[0].inLanguage).toBe(lang === "es" ? "es-ES" : "en");
        if (page.intent === "product") expect(schemas[0].mainEntity).toEqual({ "@id": "https://icommunity.io/#ibs" });
        else expect(schemas[0].mentions).toEqual({ "@id": "https://icommunity.io/#ibs" });
      }
    }
  });

  it("only links related landing pages to approved routes, not fabricated documentation paths", () => {
    for (const page of trustLandings) {
      for (const path of page.related) expect(paths).toContain(path);
      for (const link of page.links) expect(link.path.startsWith("/blog/") || link.path.startsWith("/recursos/")).toBe(true);
    }
  });
});