import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { ibsContract, IBS_DOCS_URL, evidenceTextExample, evidencePollingExample } from "../content/ibsDocumentation";
import { ibsResources } from "../content/ibsResources";
import { articles } from "../content/articles";
import { LEGACY_INTERNAL_REDIRECTS, STATIC_ROUTES } from "../seo/site";
import { resourceSchemas } from "../seo/staticArticleContent";

describe("Owner-confirmed iBS contract and Phase 3 boundaries", () => {
  it("uses the confirmed documentation, OpenAPI, API version, server and authentication", () => {
    expect(IBS_DOCS_URL).toBe("https://api.icommunitylabs.com/v2/docs");
    expect([ibsContract.openapi, ibsContract.version, ibsContract.server, ibsContract.authentication]).toEqual(["3.1.0", "2.0.0", "https://api.icommunitylabs.com/v2", "JWT Bearer"]);
  });
  it("creates multipart evidence with only title required and documented optional inputs", () => {
    expect(ibsContract.evidence.create).toBe("POST /evidences");
    expect(ibsContract.evidence.contentType).toBe("multipart/form-data");
    expect(ibsContract.evidence.required).toEqual(["title"]);
    expect(ibsContract.evidence.optional).toEqual(["files", "text", "signatures"]);
  });
  it("does not interpret a 201 creation response as synchronous certification", () => {
    expect(ibsContract.evidence.responseStatus).toBe(201);
    expect(ibsContract.evidence.responseFields).toEqual(["id", "link"]);
    expect(ibsContract.evidence.asynchronous).toBe(true);
  });
  it("retains documented evidence, event and linked-evidence GET paths", () => {
    expect(ibsContract.retrieval).toEqual(["GET /evidences", "GET /evidences/{id}", "GET /events", "GET /events/{id}", "GET /signatures/{id}/evidences"]);
  });
  it("retains cursor pagination and string hashes rather than numeric examples", () => {
    expect(ibsContract.pagination).toBe("cursor");
    expect(ibsContract.hashType).toBe("string");
  });
  it("creates signature flows with the confirmed response fields", () => {
    expect(ibsContract.signature.create).toBe("POST /signatures");
    expect(ibsContract.signature.responseFields).toEqual(["signature_id", "URL"]);
  });
  it("restricts existing identity to specifically enabled accounts, with 403 otherwise", () => {
    expect(ibsContract.signature.identity).toBe("POST /signatures/identity");
    expect(ibsContract.signature.requiresEnabledAccount).toBe(true);
    expect(ibsContract.signature.otherwiseStatus).toBe(403);
  });
  it("lists exactly the three documented webhook events", () => {
    expect(ibsContract.webhooks).toEqual(["evidence.certified", "signature.verification.success", "signature.verification.failed"]);
  });
  it("uses inert placeholder credentials and the returned evidence ID in examples", () => {
    expect(evidenceTextExample).toContain("Bearer <JWT_BEARER_TOKEN>");
    expect(evidenceTextExample).toContain("--form 'title=<EVIDENCE_TITLE>'");
    expect(evidenceTextExample).toContain("--form 'text=<TEXT_TO_CERTIFY>'");
    expect(evidencePollingExample).toContain("/evidences/<RETURNED_EVIDENCE_ID>");
  });
  it("adds five unique evergreen resources without overriding existing routes or inventing dates", () => {
    expect(ibsResources).toHaveLength(5);
    const paths = [...STATIC_ROUTES.map((route) => route.path), ...articles.map((article) => `/recursos/${article.slug}`)];
    expect(new Set(paths).size).toBe(paths.length);
    for (const article of ibsResources) {
      const path = `/recursos/${article.slug}`;
      expect(Object.keys(LEGACY_INTERNAL_REDIRECTS)).not.toContain(`${path}/`);
      for (const lang of ["en", "es"] as const) {
        const schema = resourceSchemas(article, lang)[0];
        expect(schema.mainEntityOfPage).toBe(`https://icommunity.io${path}`);
        expect(schema).not.toHaveProperty("datePublished");
        expect(schema).not.toHaveProperty("dateModified");
        expect(schema.citation).toContain(IBS_DOCS_URL);
        expect(schema.author).toEqual({ "@id": "https://icommunity.io/#organization", "@type": "Organization", name: "iCommunity" });
      }
    }
  });
  it("keeps local Scalar clients out of public crawl instructions", () => {
    expect(readFileSync("public/llms.txt", "utf8")).not.toMatch(/\]\([^)]*@local[^)]*\)/);
  });
});