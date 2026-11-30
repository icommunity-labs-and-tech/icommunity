# GEO Phase 3 — owner review

Status: implemented locally; **not published or deployed**. Phases 1–2 remain in place. No CMS/database writes, auth, tracking, analytics, backend functions or contact-submission logic changed.

## Content and overlap decisions

Audited all nine existing static guides and the five Phase 2 landings. Added five distinct bilingual evergreen resources through the existing `/recursos/:slug` architecture:

1. `/recursos/certificar-archivos-texto-api-blockchain` — actual iBS v2 tutorial, multipart text/file examples, returned ID and polling, asynchronous certification and webhook flow.
2. `/recursos/sellado-blockchain-vs-cualificado` — technical versus qualified-status distinction, with official European Commission guidance; no legal conclusions or qualified iBS claims.
3. `/recursos/flujos-evidencia-auditoria-asincrona` — source context, creation versus certification, historical events, cursor pagination and review/reconciliation design.
4. `/recursos/kyc-kyb-vincular-identidad-evidencia` — signature flows, linked evidence, verification events and explicit account enablement/403 for existing-identity endpoint.
5. `/recursos/infraestructura-blockchain-espana-evaluacion` — neutral procurement criteria; BaaS category versus evidence infrastructure, governance and integration verification.

The existing document-traceability guide remains the general business explainer, rather than becoming an endpoint tutorial. Added related-guide links and corrected its unsupported storage, universal public-access and qualified-timestamp implications. The old blockchain-use-cases guide remains general; the new Spain resource evaluates proposals, rather than duplicating its list of use cases. The Phase 2 BaaS landing remains the category entry point; the new evaluation guide provides procurement criteria. No existing route or legacy redirect was removed or retargeted.

New resources use visible iCommunity editorial/technical team attribution consistent with existing resource-index copy and the Organization author schema. Publication/review dates are omitted because these are unpublished owner-review drafts; no review date is fabricated. Historical resource dates remain unchanged.

## Confirmed documentation and technical scope

- Primary documentation: `https://api.icommunitylabs.com/v2/docs`, retrieved with HTTP 200 and title “iBS API v2 — Reference”. Its documentation shell was verified; endpoint details are grounded in the owner-supplied contract, not independently reconstructed from its rendered API specification.
- Contract: OpenAPI 3.1.0; API version 2.0.0; server `https://api.icommunitylabs.com/v2`; JWT Bearer authentication.
- Documented evidence creation/retrieval, signature endpoints, 403 account restriction, event retrieval, cursor pagination and the three supplied webhook event names included.
- Curl examples contain only placeholders; no authenticated or business API calls were made. No sample identifiers, numeric hash examples, network lists, guarantees, storage policies or signing schemes were added.
- Text example uses multipart title/text; file example uses a single `files` field. Multiple-file/signature-array serialization is explicitly deferred to the official contract; no bracket notation is invented.
- Official docs linked from both iBS and timestamping landings, new resources, llms and structured data. Stable iBS SoftwareApplication `@id`, product URL and provider relationship preserved; version and `subjectOf` documentation reference added. No duplicate software entity, ratings, offers or FAQ rich-result schema added.
- Scalar `@local` client URLs omitted from public links.

## Legal source verification

Used the European Commission’s official page:
`https://digital-strategy.ec.europa.eu/en/faqs/questions-answers-trust-services-under-european-digital-identity-regulation`

Retrieved HTTP 200 and verified its electronic-timestamp passage and qualified/non-qualified distinctions. Direct EUR-Lex HTML/PDF retrieval returned HTTP 202 with no readable regulation text, so no article-specific legal-effect or presumption claims were introduced. An initial guessed Commission URL returned a “Page not found” body and was not used. This resource is educational, not a legal opinion.

## Modified files

### Content and rendering
- `src/content/ibsDocumentation.ts` — shared confirmed facts and inert examples.
- `src/content/ibsResources.ts` — five bilingual resources.
- `src/content/articles.ts` — existing registry extension, optional source/date/code/link fields, traceability corrections and cross-links.
- `src/content/trustLandings.ts` — documentation availability, grounded iBS/timestamping copy and contextual resource links.
- `src/pages/Article.tsx` — readable scrollable examples, visible sources, related landing links and existing contact dialog CTA through Button.
- `src/pages/Recursos.tsx` — resource metadata aligned, optional dates handled; new entries use existing card/list design.
- `src/pages/TrustLandingPage.tsx` — primary documentation link.

### SEO/discoverability
- `index.html` — existing static iBS entity extended with version and official documentation relationship; Organization/WebSite untouched.
- `src/lib/structuredData.ts` — Article citations and omission of unasserted dates.
- `src/seo/site.ts` — resource-index metadata aligned with visible copy.
- `src/seo/trustLandingSeo.ts` — related documentation link.
- `src/seo/staticLandingContent.ts` — equivalent primary documentation link.
- `src/seo/staticArticleContent.ts` — shared static body/schema helpers, bilingual text, examples and source links.
- `scripts/seo-prerender.ts` — resource rendering/schema helper integration, keeping blog/legacy generation.
- `scripts/generate-sitemap.ts` — optional resource dates; no fabricated lastmod.
- `public/sitemap.xml` — five new URLs only; existing blog snapshot retained without regeneration of feeds.
- `public/llms.txt` — official contract reference and five resource links; existing structure and policies retained.

### Tests and project records
- `src/test/geoPhase3.test.ts` — 11 contract/scope tests.
- `src/test/geoPhase2.test.ts` — previous no-documentation assumption replaced by confirmed official documentation relationship assertion.
- `AGENTS.md`, `roadmap.md`, this report — architecture rules, completion checklist and review record.

## Checks actually run

- Vitest: **21 tests passed** across Phase 1, Phase 2 and Phase 3 test files (`--maxWorkers=2`).
- Called the actual prerender plugin against a temporary HTML template, without running a Vite production build: **322 generated route/redirect HTML files**. Also generated and checked **10 bilingual resource bodies**.
- Parsed all 322 files: JSON-LD valid; one title/description/canonical/og:title per non-redirect page; **83 unique canonical routes**; all generated internal links resolved. Existing redirects remained generated and Phase 2 redirect-policy tests passed.
- Parsed public sitemap: **83 unique URLs**, five additions, existing entries retained. New evergreen entries have no invented lastmod.
- Playwright: all five resources in both languages on desktop (1280×1800 default) and mobile (390×844): **20 combinations**, valid rendered schema/canonicals and no horizontal page overflow or uncaught JS errors.
- Actual language buttons tested on both viewport sizes; mobile menu opened for language controls and fully closed before final screenshot. The first script failed because it attempted to click the hidden mobile language button without opening Menu; corrected the test, not the app.
- End-to-end contextual navigation: iBS landing → actual tutorial → Spanish switch, verified through visible headings.
- Existing article CTA opened the contact dialog on desktop/mobile. No form submission was made to avoid creating test leads; downstream delivery was not retested or changed.
- Verified documentation/tutorial links on both relevant landings and all five guide links in the resource index.
- No-JavaScript browser check of generated tutorial: full text, three curl blocks and official docs visible.
- Screenshots reviewed: desktop/mobile guide content, mobile scrollable code, fully closed mobile menu and contact form.
- `git diff --check` passed; latest automatic diagnostic at validation time: **build OK**.

## Limitations and unresolved facts

- **No full production bundle was manually built**: project execution rules prohibit manual builds/typechecks. Automatic preview diagnostics and isolated actual prerender-plugin generation are verified; they are not a full production build or deployed-site verification.
- No authenticated API requests, evidence creation, KYC sessions or webhook deliveries were executed; examples remain inert as requested.
- Full OpenAPI source was not attached in this request; account-specific payloads, multi-value multipart encoding and precise event-correlation fields must follow the official docs before implementation.
- Still unconfirmed: supported networks, precision/latency, limits/quotas, retention/storage/residency, webhook receiver configuration/security/signing, retry/ordering/idempotency behavior, identity-source availability and qualified trust-service status. None is invented.
- No claim is made that these changes already affect live SEO, rankings or AI citations. Publishing remains explicitly withheld for owner review.