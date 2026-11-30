import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { canonicalUrl, SITE_URL, STATIC_ROUTES, LEGACY_INTERNAL_REDIRECTS } from "../seo/site";
import { ecosystemProducts } from "../content/digitalTrust";
import { productList, ORG_ID } from "../lib/structuredData";

describe("GEO Phase 1 entity and crawler rules", () => {
  it("uses the apex canonical origin with no artificial language routes", () => {
    expect(SITE_URL).toBe("https://icommunity.io");
    expect(canonicalUrl("/")).toBe("https://icommunity.io/");
    expect(canonicalUrl("/soluciones/")).toBe("https://icommunity.io/soluciones");
    expect(STATIC_ROUTES.some((r) => /^\/(en|es)(\/|$)/.test(r.path))).toBe(false);
  });

  it("retains verified current ecosystem URLs", () => {
    expect(ecosystemProducts.map((p) => [p.name, p.url])).toEqual([
      ["CertyPass", "https://certypass.com/"],
      ["Privaro", "https://privaro.ai/"],
      ["Musicdibs", "https://musicdibs.com/"],
      ["Certyfile", "https://certyfile.com/"],
    ]);
  });

  it("describes software with a provider, without invented offers or ratings", () => {
    const schema = productList(ecosystemProducts.map((p) => ({ ...p, description: p.description.en })));
    const entries = schema.itemListElement as { item: Record<string, unknown> }[];
    expect(entries).toHaveLength(4);
    for (const { item } of entries) {
      expect(item["@type"]).toBe("SoftwareApplication");
      expect(item.provider).toEqual({ "@id": ORG_ID });
      expect(item).not.toHaveProperty("offers");
      expect(item).not.toHaveProperty("review");
      expect(item).not.toHaveProperty("aggregateRating");
    }
  });

  it("excludes admin in the wildcard and every explicit crawler policy", () => {
    const robots = readFileSync("public/robots.txt", "utf8");
    const groups = robots.split(/User-agent:/i).slice(1);
    expect(groups).toHaveLength(9);
    for (const group of groups) {
      expect(group).toMatch(/Allow: \/\s/);
      expect(group).toMatch(/Disallow: \/admin(?:\s|$)/);
    }
    expect(robots).toContain("Sitemap: https://icommunity.io/sitemap.xml");
  });

  it("preserves representative legacy redirect destinations", () => {
    expect(LEGACY_INTERNAL_REDIRECTS["/en/real-estate-tokenization/"]).toBe("/recursos/tokenizacion-inmobiliaria");
    expect(LEGACY_INTERNAL_REDIRECTS["/sobre-nosotros/"]).toBe("/empresa");
    expect(LEGACY_INTERNAL_REDIRECTS["/en/privacy-policy/"]).toBe("/legal");
  });
});