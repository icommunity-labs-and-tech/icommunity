# GEO Phase 2 — implementation review

## Status and boundaries

**Implemented for review, not published or deployed. Phase 3 has not started.** Phase 1 remains intact apart from the authorized followups. No database, CMS, authentication, analytics, tracking, function or contact-submission logic changed. Blog content and unrelated routes remain unchanged.

## Phase 1 followups

- Shortened both homepage supporting paragraphs while retaining Digital Trust Infrastructure and the iBS API positioning. Preserved the existing commercial headlines. Tightened only mobile vertical spacing and used the existing Button component for the existing CTA.
- Verified the homepage CTA is fully inside the viewport in EN and ES at 390×844 and 360×780. Desktop behavior remains intact.
- Added an opt-in solid header background on Solutions, using the existing navy theme token. Logo, links and mobile menu icon are now readable; no header links were added and no navigation redesign was performed.
- Identified iCommunity as a Spain-based European provider in shared company copy, metadata, the infrastructure page, Organization description and llms.txt. Registered address is unchanged; no geographic coverage or data-residency guarantee was added.
- Expanded Musicdibs to AI music creation, rights registration and distribution. Shared descriptions flow into homepage/solutions copy, software schema and static summaries; llms.txt and the infrastructure page describe the same scope. Traceable evidence is tied to registration, not a blanket copyright guarantee.

## Five differentiated pages

Each has EN and ES content on one canonical URL, three substantive editorial sections, use cases, a four-stage workflow, limitations, three visible FAQs, existing guides/cases, related-page links and CTAs opening the unchanged contact dialog. Page bodies measured approximately 562–628 words including links and headings. No fabricated API requests, endpoint paths, technical limits, ratings, offers, certifications or regulatory guarantees were added.

| URL | Distinct purpose |
| --- | --- |
| `/blockchain-evidence-api` | Primary iBS product overview: evidence layer, integration boundaries, original-data context and verification. |
| `/digital-trust-infrastructure` | Corporate category: separation of execution/evidence, organizational trust and ecosystem relationships. |
| `/blockchain-timestamping-api` | Developer intent: hashes versus time references, version handling, event boundaries and implementation questions to confirm. |
| `/blockchain-as-a-service` | Enterprise blockchain discovery in Spain: evolution from BaaS to digital trust, evaluation of business needs; explicitly not generic blockchain hosting. |
| `/digital-evidence-platform` | Audit/business intent: evidence ownership, contextual records, review and interpretation; not a new CMS or certification service. |

FAQs are visible and collapsible with answers initially expanded. Only WebPage and BreadcrumbList schemas are added per page; there is no FAQPage markup or promise of FAQ rich results. The product page references the existing iBS SoftwareApplication as its mainEntity. The other pages reference it with mentions rather than inventing five separate products.

## Legacy BaaS conflict and URL equity

The existing `/blockchain-as-a-service/` entry in `scripts/legacy-paths.txt` previously generated a redirect stub to the old news site. It now resolves to the substantive canonical page at `/blockchain-as-a-service`. The prerender's existing canonical-route precedence prevents the old stub from overwriting it.

- `/en/blockchain-as-a-service/` now redirects to the canonical BaaS page using the existing internal redirect mechanism. This is a legacy alias, not a new language landing URL or hreflang alternate.
- `/blockchain-as-a-service/documentos/` still redirects to `/recursos/trazabilidad-documental`.
- `/blockchain-as-a-service/registro-propiedad/` still redirects to `/blog/registro-propiedad`.
- Other child paths such as `/blockchain-as-a-service/cadena-de-valor/` retain their existing news-site destinations.
- The historical long-form BaaS article URLs remain untouched. No blanket prefix redirect swallows their content.

Client-side redirects and generated meta-refresh stubs are still the existing approach; no server-level 301 deployment was performed or claimed.

## Discovery, metadata and static content

- Added all five pages to STATIC_ROUTES, so the existing sitemap and static generation include them.
- Added a duplicate-canonical guard to the sitemap generator. Regeneration produces **78 unique canonical URLs**, five more than Phase 1.
- Added links in Resources and Footer; contextual links connect homepage architecture and Solutions to iBS, and Company to the infrastructure category. Related-page links differentiate adjacent intents without crowding the header.
- Runtime and prerender use the same bilingual editorial data, title formatting and page-schema helpers. Static default content remains English, matching the existing build approach. Runtime language preference remains unchanged; no artificial hreflang or language paths were introduced.
- The iBS entity ID remains `https://icommunity.io/#ibs`; its URL now points to `https://icommunity.io/blockchain-evidence-api`. Organization/WebSite IDs and registered address remain unchanged.
- Updated llms.txt with all five absolute canonical links, distinct purposes, location boundaries and the expanded Musicdibs scope. Preserved existing verified Privaro docs; no iBS docs URL was guessed.
- Existing robots policy remains unchanged from Phase 1, including admin exclusion in every explicit crawler group.

## Actual validation performed

1. `bunx vitest run src/test/geoPolicies.test.ts src/test/geoPhase2.test.ts --maxWorkers=2`: **10 tests passed**, including all five Phase 1 tests. Phase 2 tests cover exact route registration, the BaaS conflict/child redirects, one iBS entity with dedicated URL and unchanged address, language/canonical/schema relationships and approved related routes.
2. `bun scripts/generate-sitemap.ts`: **78 URLs**, 50 items in each existing feed. Feed output did not change; no blog writes occurred.
3. Executed the actual `seoPrerender()` plugin against an isolated copy of index.html under `/tmp/browser/geo-phase2/static`: **317 HTML files generated**. This count includes canonical pages, resources, blog posts and legacy stubs; the old BaaS root stub is replaced by a page.
4. Parsed JSON-LD in all 317 generated files. For all five new pages, checked metadata/canonical against runtime, one H1/description/canonical, language, absence of refresh redirects, stable iBS URL, no FAQPage schema, and internal links. Compared every static main paragraph with its visible runtime counterpart, normalizing whitespace/case for visually uppercase labels. **Passed**.
5. Verified all 78 sitemap URLs are unique, apex canonical, public and backed by generated HTML; all main-site llms links resolve to generated pages. Verified four representative generated redirect destinations, including an unchanged old-news child. **Passed**.
6. Playwright checked **30 new-page states**: five pages × EN/ES × desktop 1440×1000, mobile 390×844, small mobile 360×780. One description/canonical/H1, expected language, three expanded FAQs, loaded existing background image, no horizontal overflow and no JavaScript page errors. **Passed**.
7. In every state, opened the existing contact dialog from the page CTA and entered a non-submitted test name. **No form submission was made**, so email/CRM delivery was not tested or changed.
8. Used actual ES/EN buttons and a related footer link to navigate from the iBS page to timestamping. Verified BaaS root, old English alias and two existing child redirects through the local runtime. Checked both linked Madrid/ERP blog articles render. **Passed**.
9. Checked Solutions solid navbar on desktop/mobile and reviewed screenshots. Reviewed homepage Spanish mobile CTA, all five page intents across desktop/mobile screenshots, visible mobile FAQs and clean Solutions header.
10. JavaScript-disabled browser with generated iBS HTML: static content readable and loading indicator hidden. **Passed**.
11. `git diff --check`: **passed**. Automatic platform diagnostics reported **build OK** following edits.

## Production-build limitation

**A full production bundle has not been manually run or independently verified.** The environment prohibits manually running this project's build/typecheck and provides automatic build diagnostics instead. The isolated prerender test proves generation logic and HTML output, not production bundling, asset deployment or hosting behavior. No `vite build`, `bun run build`, deploy or publish command was executed. Review the next platform production artifact before publishing.

The live site remains at its previously published version. Search engines and AI crawlers will not see these changes there until a later, separately authorized publish.

## Remaining issues and facts requiring owner confirmation

- Official public **iBS documentation URL**, actual endpoint/request schemas, authentication and integration contract remain unverified. The pages explicitly direct technical enquiries to the existing contact flow rather than supplying guessed examples.
- Supported hashing algorithms, networks, timestamp providers, qualified-service status, delivery semantics, throughput, latency, retention and contractual SLAs need owner confirmation. Existing Phase 1 homepage technical labels were preserved, not expanded into new specs.
- Existing partner statistics (+40, 3 sectors, EN uptime versus ES margin) remain untouched and unverified. None were added to new pages or schemas.
- Registered Madrid address was preserved. Confirm registered address versus operating location separately if changes are needed; Spain-based positioning does not invent a new address.
- No external SEO/GEO scan, ranking measurement, Search Console submission or claim of indexing/rich-result eligibility was made. The five topics were user-specified; no new keyword-demand evidence is asserted.
- No live production routing/assets check or exhaustive external-link/legacy redirect audit was run. Representative cases and generated destinations were checked locally.
- The existing contact flow was exercised to open/fill only, not send. Public no-JavaScript output links to the existing Company page instead of pretending an interactive modal can run without JavaScript.

## Modified files

**New:**
- `src/content/trustLandings.ts`
- `src/pages/TrustLandingPage.tsx`
- `src/seo/trustLandingSeo.ts`
- `src/seo/staticLandingContent.ts`
- `src/test/geoPhase2.test.ts`
- `GEO_PHASE_2_REVIEW.md`

**Updated:**
- `src/content/digitalTrust.ts`
- `src/seo/site.ts`
- `src/seo/staticTrustContent.ts`
- `src/App.tsx`
- `src/pages/Recursos.tsx`, `src/pages/Solutions.tsx`, `src/pages/Empresa.tsx`
- `src/components/home/Hero.tsx`, `Navbar.tsx`, `Footer.tsx`, `Ecosystem.tsx`, `TrustArchitecture.tsx`
- `scripts/seo-prerender.ts`, `scripts/generate-sitemap.ts`
- `index.html`, `public/llms.txt`, `public/sitemap.xml`
- `AGENTS.md`, `roadmap.md`

**Stop point:** Phase 2 awaits owner review. No publish/deploy; no Phase 3 work.
