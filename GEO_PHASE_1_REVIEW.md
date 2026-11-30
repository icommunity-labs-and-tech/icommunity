# GEO Phase 1 — review

## Status

Implemented in the main project for review only. **No publish, deployment, function deployment or Search Console submission was performed.** No database, authentication, CMS, analytics or tracking changes. No new landing pages. Existing visual styles and commercial homepage headlines in ES and EN are unchanged.

## Audit and changes

- Homepage supporting copy now explicitly defines iCommunity Digital Trust Infrastructure and iBS as its enterprise Blockchain Evidence API: hashing, timestamping, blockchain anchoring, verifiable evidence, integrity, traceability and audit-ready records.
- Replaced “prove compliance” and “legal validity” implications in homepage metadata. Added visible boundaries: evidence supports audits but does not itself establish compliance, and timestamping does not assert qualified eIDAS status.
- Homepage, solutions, company and partners use shared bilingual metadata. Static `index.html` uses the English homepage fallback; prerender and runtime use the same title/description rules. English static fallback is not visitor geolocation; the existing browser-language/manual preference remains unchanged.
- Preserved Organization and WebSite IDs, address, logo and existing identity links. Added one static iBS SoftwareApplication (`https://icommunity.io/#ibs`) with provider pointing to the Organization and URL pointing to the existing architecture section, not an invented product/documentation page.
- Aligned current ecosystem naming: CertyPass, Privaro, Certyfile and Musicdibs. Official product websites returned HTTP 200. Existing solution cards now have complete ES/EN text and localized guide links.
- Replaced ecosystem Product/Offer claims with SoftwareApplication entries and provider references. No fabricated availability, prices, ratings or reviews. This is descriptive software schema, **not a guarantee of Google rich-result eligibility**.
- Expanded the four primary static pages using equivalent public definitions, mission/principles, collaboration models, lifecycle and product descriptions shared with visible pages. Preserved article/blog content and legacy destination logic. Added managed per-page schemas so navigation can replace them without duplicating the static entity graph.
- Expanded `llms.txt` with iBS definition, capabilities, boundaries, product relationships, canonical absolute links, existing resources and blog. Included publicly linked and verified Privaro documentation; explicitly distinguished it from iBS documentation.
- Preserved all existing crawler allowances and added `/admin` exclusion to every explicit crawler group. Robots controls crawler behavior only and does not provide access control.
- Preserved the apex canonical origin, no fake `/en` or `/es` routes or hreflang alternates. English footer terms/refunds now link directly to canonical Spanish-path routes, whose content still follows the language preference.
- Removed automatic “today” lastmod values for static sitemap routes, since build time is not their modification time. Article/blog dates remain. Regenerated the sitemap and feeds through the existing public-read loader.

## Modified files

**Entity definitions and metadata**
- `src/content/digitalTrust.ts` — new dependency-free bilingual public definitions and product relationships.
- `src/seo/site.ts` — shared primary metadata and title formatting.
- `src/seo/staticTrustContent.ts` — new equivalent primary-page static summaries.
- `src/lib/structuredData.ts` — software/provider ecosystem schemas without invented offers.
- `src/components/PageSEO.tsx` — shared canonical/title rules.
- `index.html` — aligned metadata and preserved/extended entity graph.

**Visible pages and ecosystem**
- `src/pages/Index.tsx`
- `src/pages/Solutions.tsx`
- `src/pages/Empresa.tsx`
- `src/pages/Partners.tsx`
- `src/components/home/Hero.tsx`
- `src/components/home/TrustArchitecture.tsx`
- `src/components/home/Ecosystem.tsx`
- `src/components/home/Navbar.tsx`
- `src/components/home/Footer.tsx`

**Crawler/build outputs and verification**
- `scripts/seo-prerender.ts`
- `scripts/generate-sitemap.ts`
- `public/robots.txt`
- `public/llms.txt`
- `public/sitemap.xml`
- `public/rss.xml` and `public/atom.xml` — refreshed by the existing generator; already modified at the start of the audit.
- `src/test/geoPolicies.test.ts` — five persistent policy tests.
- `AGENTS.md`, `roadmap.md`, `GEO_PHASE_1_REVIEW.md` — architecture rules, scope checklist and this review.

## Tests actually run

- `bunx vitest run src/test/geoPolicies.test.ts --maxWorkers=2`: **5/5 passed**. Covers canonical origin/no artificial locale paths, current product names/URLs, software provider/no offers or ratings, all nine crawler groups excluding admin, and representative legacy redirects.
- `bun scripts/generate-sitemap.ts`: **73 canonical URLs**, 50 entries in each feed, using the existing public blog loader.
- Executed the actual `seoPrerender()` plugin against a copy of `index.html` in an isolated temporary output folder: **313 HTML files generated**. This exercises generation logic but is not a bundled production build.
- Parsed JSON-LD in all 313 files; verified primary-route titles/descriptions against the live local runtime, single canonical/H1, language, stable iBS/provider graph, primary static internal links, sitemap uniqueness/route coverage and llms canonical-link coverage. Representative legacy redirect stubs retain the expected refresh/canonical destinations. **Passed**.
- Playwright: four pages × two languages × desktop (1440×1000) and mobile (390×844): **16 page states checked**, no JavaScript page errors, no horizontal overflow, one description and canonical in each state.
- Used the actual ES/EN buttons; navigated homepage → company → partners through the UI. Confirmed language changes and no duplicate metadata/stale WebPage schema. **Passed**.
- JavaScript-disabled browser with generated solutions HTML: fallback content readable, loading indicator hidden. **Passed**.
- Reviewed desktop/mobile homepage and solutions screenshots, partners and no-JavaScript solutions screenshot.
- `git diff --check`: **passed**. Automatic platform build diagnostics reported **build OK** after the edits.

## Limitations and remaining issues

- **Full production bundle validation remains unverified.** The environment explicitly prohibits manually running this project's build/typecheck because the platform runs its own checks. No `bun run build`/`vite build` command was executed. Automatic “build OK” plus isolated prerender execution is not evidence of a complete production bundle or deployment. Review the next platform production artifact before publishing.
- Existing solutions navigation uses white text/logo on a transparent header above a white page; desktop links and mobile menu icon lack contrast at the top. This predates Phase 1 and was left untouched to preserve design. Screenshots confirm the issue.
- Homepage supporting copy is longer, especially on mobile; it fits without overlap/overflow, but moves the CTA below the first viewport. Styles and headline were not changed.
- Existing partner statistics differ by language: EN shows 99.9% uptime SLA while ES shows >25% margin; +40 partners and 3 sectors also need confirmation before being promoted in metadata/schema. They were not added to the static summaries or entity claims.
- Existing older source/context material includes retired products and broader compliance assertions. CONTEXT.md/FAIOS.md and historical articles were preserved, not treated as current product authority. The legacy document-traceability article discusses qualified timestamps conditionally; it was not rewritten.
- Static fallbacks are English except untranslated blog entries (whose HTML language now follows the selected content). They are summaries, not a full React server rendering; no-JavaScript forms are not interactive. No user-agent-specific content was added.
- Public robots exclusions do not enforce privacy and cannot guarantee crawler compliance. Auth was not changed or tested because it is outside scope.
- Live hosting behavior, every external backlink, every legacy runtime redirect, and Google/AI-engine indexing were not exhaustively tested. No external SEO scan or live URL update was requested or performed.
- Sitemaps and blog prerender continue to refresh only when the existing site generation process runs; scheduling/CMS behavior was not changed.

## Facts needing owner confirmation

1. **Official public iBS documentation URL**: none could be verified from the audited main site/product links. No guessed docs or API endpoint was added; the existing architecture section is used instead.
2. **iBS implementation details**: supported hashing algorithms, timestamp authority/provider, blockchain networks, evidence formats, retention and contractual SLAs. Existing visible SHA-512 and external TSA references were not expanded into new guarantees; the definition remains algorithm/provider-neutral.
3. **Company identity details**: the existing entity graph states the Madrid address, while CONTEXT.md/FAIOS.md describe Elche; confirm registered address versus operating location before changing it. Existing sameAs links were preserved.
4. **Product maturity and relationships**: the requested ecosystem is represented without release-status, ownership-percentage or automatic compliance claims. Confirm any stronger wording separately.

**Stop point:** Phase 1 awaits owner review. Do not publish or deploy as part of this request.