# Integrated GEO/SEO pre-production review — phases 1–3

**Recommendation: NO-GO for an unconditional production release.** The ten new pages are technically ready for owner review, but the integrated site still has material claim/parity issues and no verified production bundle. Release may proceed only after the conditions below are satisfied or explicitly accepted where appropriate.

Audit performed across **30 November–1 December 2026 UTC** against the current main-project checkout and local preview. **Nothing published/deployed, no external submissions, no new pages, no business API requests or contact submissions.** No CMS writes, authentication/database changes, analytics configuration changes or blog-scheduling changes. No Search Console/Google News submission, SEO scan trigger, ranking measurement or independent model testing.

## 1. Scope and evidence

Reviewed actual content, rendering, route registration, SEO builders, static entity graph, prerender plugin, sitemap/feed generation, robots, llms, language preference, shared navigation/contact UI and existing phase reports.

Preview matrix: **18 routes × EN/ES × desktop/mobile = 72 states**. Desktop used the browser default **1280×1800**; mobile **390×844**. Additional small-mobile checks used **360×780**. The same content and contact interactions were rerun after fixes.

| Landing | Intended search job | Closest overlap and assessment |
| --- | --- | --- |
| `/blockchain-evidence-api` | Primary iBS product and integration overview | Owns the product intent; timestamping is a capability, not another product. |
| `/digital-trust-infrastructure` | Corporate infrastructure/category explanation | Home is commercial overview; this page explains trust boundaries and ecosystem. |
| `/blockchain-timestamping-api` | Developer integrity/time evaluation | Shares endpoint facts with the product page, but focuses on chronology, versions and time interpretation. |
| `/blockchain-as-a-service` | Enterprise blockchain discovery in Spain | Preserves historical category equity and explains evolution; not generic blockchain hosting. |
| `/digital-evidence-platform` | Business/audit evidence workflow | Focuses on context, ownership and review; explicitly not a newly announced dashboard/CMS. |

| New resource | Distinct editorial job |
| --- | --- |
| `/recursos/certificar-archivos-texto-api-blockchain` | Concrete multipart creation/retrieval tutorial with inert placeholders. |
| `/recursos/sellado-blockchain-vs-cualificado` | Technical versus qualified-status distinction, with official legal guidance. |
| `/recursos/flujos-evidencia-auditoria-asincrona` | Asynchronous milestones, history, reconciliation and review package design. |
| `/recursos/kyc-kyb-vincular-identidad-evidencia` | Signature flows, account restrictions and linked evidence. |
| `/recursos/infraestructura-blockchain-espana-evaluacion` | Neutral procurement/evaluation criteria, rather than another category landing. |

Also exercised home, `/soluciones`, `/empresa`, `/partners`, `/recursos`, `/blog`, and the Madrid City Council and ERP integration blog articles. Reviewed the existing traceability guide and broader resource claims for overlap and legal/product contradictions.

**Cannibalization assessment:** the ten pages have different editorial jobs, unique audited titles/descriptions and contextual cross-links; no duplicate doorway template content was found. The closest pairs are product/timestamping, audit landing/workflow guide and BaaS landing/Spain evaluation guide. Preserve this ownership when editing. This is a source/content judgment, **not** proof about Google-selected ranking URLs, search demand or actual cannibalization. No GSC/GA4 data or keyword research was requested or collected here.

## 2. Low-risk corrections completed

1. **Mobile menu clipping:** constrained the existing menu to the available dynamic viewport height and enabled vertical scrolling. At 360×780 its demo button was previously partially clipped at y=753, height=40; it is now reachable fully inside the viewport after menu scrolling at y=724, height=40. No menu items or layout redesign.
2. **Footer readability:** replaced translucent low-contrast link/copyright colors with existing semantic foreground tokens. The previous links used white at 30% opacity against a very dark background. Shared footer links now pass the exercised automated contrast checks.
3. **Disclosure accessibility:** added expanded/control relationships to navigation disclosures and Escape handling within the navbar; used existing Button variants for the changed disclosure controls. Increased inactive language-control contrast.
4. **Form labels:** associated organization type and Company interest labels with their select triggers. Previously the Company trigger had no accessible name; the shared contact trigger also lacked a label association. No validation, payload, delivery or business behavior changed.
5. **Resource readability:** corrected category, reading-time/date and related-heading contrast in the static resource page/index using existing tokens; no new copy or global theme changes.
6. **Metadata consistency:** removed the prerender-only unconditional `— iCommunity` suffix on resource/blog titles, allowing the existing shared `seoTitle()` policy to run once. All five new resource titles previously differed between static HTML and runtime. The same narrow correction covers the sibling blog path without changing blog content.
7. **Solutions metadata punctuation:** restored the missing comma between document certification and AI music creation in both languages.

### Files modified for this request

- `src/components/home/Navbar.tsx`
- `src/components/home/Footer.tsx`
- `src/components/home/ContactModal.tsx`
- `src/pages/Article.tsx`
- `src/pages/Recursos.tsx`
- `src/pages/Empresa.tsx`
- `src/seo/site.ts`
- `scripts/seo-prerender.ts`
- `roadmap.md`
- `GEO_PREPRODUCTION_REVIEW.md`

`public/sitemap.xml` was already reordered when this audit started: the same five Phase 3 resource entries moved earlier in the file. Inspection found **no URL additions/removals or lastmod changes** in that pre-existing diff. This audit did not run the sitemap/feed writer or rewrite the blog/feed snapshot. Robots, llms, index.html, approved content modules, CMS/auth/database/analytics/scheduling remain unchanged by this request.

## 3. Actual validation results

| Check | Actual result and boundary |
| --- | --- |
| Existing tests | **22/22 passed**, four files: Phase 1 policies (5), Phase 2 (5), Phase 3 contract (11), existing example (1). Ran twice with `bunx vitest run --maxWorkers=2`. No new business rule was introduced. |
| Platform diagnostics | Latest observed `/tmp/observability/build-errors.log`: **build OK**, 1 December 2026 00:10:08 UTC. This is the platform's automatic signal, not a separately inspected production artifact. |
| Production bundle | **NOT VERIFIED.** Project instructions prohibit manually running builds/typechecks. No `vite build`, `bun run build`, typecheck, publish or deploy was used to bypass this. No permitted production-artifact validator was exercised. |
| Isolated real prerender plugin | Invoked `seoPrerender()` with a copy of source index.html in `/tmp`, **not a compiled bundle**. Generated **322 route HTML files: 83 canonical pages + 239 redirect stubs**. Generated five supplementary ES resource bodies separately. |
| Generated HTML | Parsed all 322 route files; all JSON-LD parsed. Canonical pages each have one H1/title/description/canonical/og:title/og:description/og:url/twitter:title. After fixes, the ten new pages' static titles match the runtime title policy. |
| Entities | Each canonical generated page retains one static Organization/WebSite/iBS graph with unique stable IDs. iBS points to the dedicated product URL, provider references Organization, version is 2.0.0 and official docs relationship remains. No fabricated offers, ratings or FAQPage added. |
| Sitemap | **83 unique apex URLs**, all backed by generated canonical pages; no private admin or new language aliases. Existing dates preserved; no invented dates on the new evergreen guides. No submission performed. |
| Internal links | All generated fallback internal links resolved to generated pages. Actual preview anchors across the ten new pages plus six main routes produced **39 unique internal targets**, with no missing route targets. |
| Public files in preview | robots.txt and llms.txt HTTP 200/text/plain; sitemap.xml 200/text/xml; logo.png and og-image.png 200/image/png. This is not published-host verification. |
| EN/ES preview | All 72 states had one H1, one checked head-tag set, expected canonical/language and valid JSON-LD. All substantive strings from the shared new-page editorial modules were present in the corresponding rendered language. |
| Navigation | Actual EN→ES switch, tutorial contextual link, reload persistence and ES→EN switch verified. Header Solutions opened by keyboard, Tab reached CertyPass, Escape closed it. Small-mobile menu opened/closed by keyboard. |
| Contact dialogs | Opened and filled a non-submitted QA name on **all 72 states**; organization control addressed by its accessible label. Twelve Tab steps per state stayed within the dialog; Escape closed it. Separate dialog axe check: no violations/incomplete checks. **Zero business-function POST attempts observed.** Delivery/CRM/email was deliberately not tested. |
| New-page accessibility | axe-core WCAG 2 A/AA and 2.1 AA checks, desktop EN, after scrolling to reveal animated sections: **zero reported violations on all five landings and all five new resources**. Solutions, Company and Partners also had none in that pass. This does not establish comprehensive WCAG conformance or manual assistive-technology coverage. |
| Remaining automated accessibility | Home: 22 contrast nodes; resource index: 1 existing ComplianceGuide label; blog index: 27; two sampled blog posts: 5 each. See severity table. Incomplete/complex-background checks are not passing verdicts. |
| No-JavaScript | Browser with JS disabled against intercepted **isolated generated HTML**: 16 routes (ten new + home/solutions/company/partners/resources/blog), fallback visible, spinner hidden. All substantive new-page EN text verified. Tutorial exposes three inert curl blocks and official docs link. |
| Responsive layout | No page-wide horizontal overflow in the ten new pages or any audited mobile state. Home at 1280px had **4px horizontal overflow** in both languages; preserved and reported. Screenshots reviewed for all Spanish mobile routes, desktop navbar, dialog, menu fix, footer fix and no-JS tutorial. |
| Home mobile CTA | Existing `Explore the framework`/`Explorar el framework` fully inside 390×844 in both languages; Spanish 360×780: y=694.375, height=48, bottom=742.375. It scrolls to architecture, not directly to the contact dialog; existing behavior preserved. |
| Runtime | **Zero uncaught JavaScript page errors** across the 72-state rerun. No claim of zero browser console/network warnings: browser-only analytics requests were blocked during the main matrix to avoid external telemetry pollution; app tracking code was unchanged. |
| Diff integrity | `git diff --check` passed after fixes. |

### Redirect checks

All **239 generated stubs** were parsed: no local redirect cycles and all internal destinations resolve to generated pages. Representative runtime results:

- `/en/blockchain-as-a-service/` → `/blockchain-as-a-service`
- `/blockchain-as-a-service/documentos/` → `/recursos/trazabilidad-documental`
- `/blockchain-as-a-service/registro-propiedad/` → `/blog/registro-propiedad`
- `/sobre-nosotros/` → `/empresa`
- `/en/privacy-policy/` → `/legal`
- `/blockchain-as-a-service/cadena-de-valor/` → the same path on noticias.icommunity.io; external destination intercepted to avoid interacting with the old site. Runtime normalized away the trailing slash before the external navigation.
- `/blockchain-evidence-api/` renders the existing page with canonical `/blockchain-evidence-api`; React Router accepts the slash variant, so no runtime URL redirect was observed or claimed.

The BaaS canonical root wins over its old legacy stub; its distinct children remain independent. These are **client-side redirects and static meta-refresh/JavaScript stubs, not proven HTTP 301s**. Published-host redirect chains, all news-site destinations and query/hash retention were not exhaustively tested. Existing internal legacy Navigate redirects can discard query/hash; no redirect architecture was changed.

One supplementary browser script initially expected the external legacy URL to retain its trailing slash and failed that assertion. It was corrected to wait for navigation and accept the observed existing normalization, then passed. This was a test expectation correction, not an app fix.

## 4. Technical and legal fact review

### Official documentation — read-only verification

`https://api.icommunitylabs.com/v2/docs` returned **HTTP 200**, no redirect, title **“iBS API v2 — Reference”**, via direct unauthenticated GET. Its JS-rendered public documentation was also read through the website reader. No credentials entered and no evidence/signature/event business endpoint invoked.

The current public documentation supports the owner-supplied baseline used in phases 1–3:

- OpenAPI **3.1.0**, API **2.0.0**, server `https://api.icommunitylabs.com/v2`, JWT Bearer.
- Multipart `POST /evidences`, required title, optional files/text/signatures; 201 acceptance with id/link and **asynchronous certification**.
- Evidence retrieval and available hash/network/timestamp/mirrors/checker or explorer links; hashes remain strings.
- Event history, cursor-based lists, signature flows, restricted existing-identity endpoint and the three webhook names remain aligned with the owner-confirmed contract module.
- Tutorial examples are placeholders; no invented real IDs, numeric hashes, bracket-array encoding, polling interval or signature creation payload.

**New documentation detail observed, not propagated as newly approved marketing facts:** the rendered reference now describes server-side **SHA-512 over raw bytes, standard base64**, historical 2022 md5 checksums, 3,000 requests/minute, burst 50, 32 MiB requests, and Idempotency-Key behavior including a 24-hour window and error responses. Its examples mention `polygon`, but a sample is **not a verified supported-network catalog**. These details exceed the previously approved baseline; owner should confirm the reference reflects the current contracted service before expanding the guides. Existing guides say these operating details need confirmation, not that the API lacks them.

**Clear contradiction needing approval:** the home diagram still displays `integrity: sha256:a1b2c3…` alongside SHA-512 labels elsewhere. It also renders an invented current-time receipt/status. It is a UI illustration, not real evidence, but currently has no clear illustrative qualification. Do not treat it as the actual response schema. Confirm/revise the illustration without silently inventing another example.

### Legal/citation review

The new qualified-timestamping guide cites the European Commission's official trust-services Q&A. Its readable content was retrieved again and contains the qualified/non-qualified distinction and an electronic-time-stamp section explaining unchanged provisions. The guide does **not** attribute qualified status, legal presumptions or automatic regulatory compliance to iBS.

The five new resources link the official iBS reference; the timestamping comparison additionally cites Commission guidance. New Article schemas include citation URLs and the existing Organization author/publisher relationship. No invented publication/review dates, customer endorsements or independent verification claims. The linked Madrid and ERP material is **first-party existing content**, not independent third-party proof.

The integrated site still includes broader older statements requiring legal/editorial review: retention “compliant with GDPR”, External TSA, source ownership/copyright assertions, MiCA applicability, AI Act/Digital Omnibus and Verifactu timelines. Merely adding a disclaimer on a new page does not resolve contradictions elsewhere. This audit did not independently verify every older regulation deadline or rewrite those substantive claims.

## 5. Entity, location and language assessment

**Consistent new positioning:** iCommunity is the Spain-based European infrastructure provider; iBS is its enterprise Blockchain Evidence API, not ICOM. The iBS entity ID remains `https://icommunity.io/#ibs`, with URL `/blockchain-evidence-api`. Ecosystem definitions use CertyPass, Privaro, Certyfile and Musicdibs consistently, with official URLs and the approved Musicdibs AI creation/rights registration/distribution scope.

**Location is not coverage/residency:** new landings, company copy, entity description and llms make no new geographic-coverage, residency or qualified-provider guarantee. Registered Madrid address was preserved. CONTEXT.md/FAIOS.md describe Elche, Alicante; this may be operating location versus registered office, but owner must confirm rather than assuming.

**Language parity:** the ten new pages' sections, limitations, FAQs/resources and contact CTAs were reviewed in EN/ES; no substantive missing translations were found. Existing Partners metrics are materially non-equivalent: EN says **99.9% Uptime SLA**, ES says **>25% margin**. “Partner Program” also remains an English badge in Spanish. Those were preserved, not approved as factual.

### Spanish indexing limitation — no migration implemented

Current architecture uses one canonical URL per page. `ic-lang` preference wins; otherwise `navigator.language` beginning with `es` selects Spanish, all others English. It is **browser language, not geographic location**. Static prerender defaults to English, apart from untranslated historical blog content. Spanish text becomes visible only through JavaScript preference selection; there are no independently crawlable ES alternate URLs or hreflang targets.

This makes English the reliable no-JS discovery surface and **limits reliable separate Spanish indexing/snippets**. Google may render multilingual same-URL content, but button selection/localStorage, locale metadata and a WebSite inLanguage array do not guarantee both versions are indexed. No Spanish visibility failure or gain has been measured.

Options for owner decision, **not implemented**:

1. **Keep the current architecture:** smallest change/cost; accept English-first static discovery and Spanish user access, without guaranteeing Spanish search coverage.
2. **Approve stable language URLs later:** retain existing URL equity, define default/ES/EN ownership, self-canonicals, real reciprocal hreflang and sitemap/prerender parity. Requires a route/redirect/content migration plan; not a low-risk audit patch.
3. **Language-aware server rendering with stable URLs:** supports explicit alternates and correct first response, but has greater platform/architecture impact. Serving different languages at the same URL based only on IP or Accept-Language is not a substitute for discoverable language URLs and needs cache/crawler review.

Do not publish invented hreflang URLs. No locale migration or geographic detection was added.

## 6. Crawler policies — search versus training

Current robots policies were **preserved byte-for-byte**. All nine groups allow public `/` and disallow `/admin`; the sitemap directive points to the apex. Explicit groups have their own admin exclusion, rather than relying on wildcard inheritance.

| Function | Current groups/policy | Interpretation |
| --- | --- | --- |
| General web/search crawling | Wildcard `*` permits public pages | Googlebot/Bingbot fall under this unless a more specific matching policy exists. |
| Search/answer retrieval | OAI-SearchBot, Claude-SearchBot, PerplexityBot permitted | Separate from model-training permission; no citation/ranking guarantee. |
| Training or extended AI-use controls | GPTBot, ClaudeBot, Google-Extended, Applebot-Extended permitted | The policy currently allows these uses; **this is not required proof of search discoverability**. Google-Extended is not Googlebot's ordinary search-crawl switch. |
| User-initiated fetching | ChatGPT-User permitted | On-demand requests are distinct from automated search/training; agent enforcement can differ. |

robots is advisory crawler policy, **not access control**, and llms.txt is guidance rather than a security or training opt-out mechanism. Auth remains untouched. If owner prefers disallowing training while retaining search access, review the training/extended groups separately in a later authorized change. No such preference was assumed and no crawler policy was changed.

## 7. Static/no-JS equivalence limits

The ten new pages use the same editorial modules for visible and static text; full substantive content and limitations were verified. Static contact links go to the existing Company page instead of pretending a dialog works without JS. English static content and Spanish runtime preference remain the architecture described above.

Home/solutions/company/partners contain meaningful equivalent **summaries**, not a complete snapshot of every visible section. In particular, home static output omits the detailed Security claims and many carousel cases, and Partners omits its statistics. No crawler-only stronger commercial claim was found in these summaries, but **strict full-content parity is not established**; their omission should not conceal unresolved visible claims. Resource-index static H1 is “Resources”, while the route registry says “Resources and guides”; semantic summary difference, not a missing page.

The prerender loading state intentionally hides fallback content when JS runs and React replaces it on mount. If the bundle fails, a JS-enabled visitor can remain on the spinner; no-JS retains readable content. Production asset/load-failure recovery was not verified. The isolated no-JS screenshot is intentionally unstyled because it uses the source template, **not compiled CSS/assets**. It proves text availability, not production styling or bundle hydration.

## 8. Performance — limited local lab observations

Browser PerformanceObserver measurements captured before scrolling/form interaction in the final matrix, without network or CPU throttling. Values are **development-preview lab samples**, with browser/cache variations; not Lighthouse scores, Core Web Vitals field data, production budgets or real-user metrics. LCP may be provisional; image/video and animated sections complicate attribution.

| Metric | Desktop min / median / max | Mobile min / median / max |
| --- | --- | --- |
| FCP | 448 / 530 / 740 ms | 424 / 464 / 620 ms |
| Observed LCP | 448 / 530 / 1364 ms | 436 / 464 / 864 ms |
| Observed CLS | 0 / 0 / ~0.31 | 0 / 0 / ~0.32 |
| Total observed long-task duration | 0 / 114.5 / 1652 ms | 0 / 0 / 115 ms |

High CLS samples occurred on the existing blog index in both languages/viewports, likely around data replacement/list settling; cause was not fully isolated and scheduling/query logic was not changed. Existing home hero video is approximately **6.5 MB**. Runtime routes are eagerly imported in App.tsx. These suggest production performance work to assess, not proof of poor live performance. No CrUX/RUM/GA4/GSC metrics or production compressed bundle size were obtained.

## 9. Severity and owner approval register

**P0 — immediate critical failures:** none observed within the tested public flows. This is not a security, payment or authenticated CMS audit; those areas were intentionally excluded.

| Priority | Finding | Required action / release impact |
| --- | --- | --- |
| **P1** | Home technical/legal claims exceed the confirmed contract: External TSA, GDPR-compliant retention, complete per-tenant history/export/access/deletion guarantees. SHA-256 sample conflicts with SHA-512 documentation. | Owner/technical/legal review: substantiate or approve bounded replacements and an honest illustrative diagram. A general disclaimer does not validate those guarantees. **Release gate.** |
| **P1** | Partners EN 99.9% Uptime SLA versus ES >25% margin; +40 active partners and 3 sectors unverified. | Confirm actual metrics/contractual meaning and approved bilingual parity, or authorize removal. **Release gate.** |
| **P1** | No inspected production bundle or hosting proof for prerender assets/hydration/routes. | Obtain a permitted platform production-artifact validation without publishing to test; verify compiled static output, scripts/styles and hydration. **Release gate; automatic build OK is insufficient evidence by itself.** |
| **P1** | Existing home/blog contrast violations remain; no complete WCAG verdict. | Approve narrowly scoped remediation of existing content templates, then rerun keyboard/axe/manual complex-background checks. New-page checks passing does not make the whole site conformant. Resolve before any accessibility-conformance claim. |
| **P1, strategic** | English-only static default limits reliable Spanish indexing. | Explicitly accept English-first discovery for this release or approve a separately planned locale architecture. Not silently fixable here. |
| **P1, editorial** | Older linked resources still contain strong ownership/copyright, MiCA and timeline claims without renewed source verification; llms repeats some of them. | Targeted legal/editorial review, including MusicDibs “certify ownership in minutes”/smart-contract royalties and dated regulatory statements. New content is bounded, but discovery links surface the older claims. |
| **P2** | Home horizontal overflow of 4px at 1280px; dense desktop navbar and carousel offscreen content. | Diagnose containment/breakpoint behavior in a focused layout followup; no overflow in new/mobile pages. |
| **P2** | Existing blog index CLS ~0.31–0.32 in local samples; 6.5 MB hero video and eager route imports. | Measure a production artifact and investigate settling/asset delivery before setting budgets; preserve scheduling and tracking. |
| **P2** | Static home/partner summaries omit visible sections/statistics; JS load failure can retain spinner. | Approve fuller equivalent summaries after claim review and test asset-failure recovery on the compiled artifact. No cloaking conclusion is asserted. |
| **P2** | Company location/legal-name presentation needs clarification: Madrid registered address vs Elche context; footer uses abbreviated iCommunity Labs S.L. | Confirm registered legal name/address and operating location; do not rewrite registration facts based on contextual notes. |
| **P2** | Shared social image; long resource titles remain by existing policy; SoftwareApplication lacks offer/review/rating. | Shared image is acceptable but not route-specific. Long titles may truncate. Valid entity markup does **not** guarantee Google's SoftwareApplication rich-result eligibility; do not fabricate fields to silence eligibility warnings. |
| **P2** | Client/meta-refresh redirects are not verified server 301s; slash aliases serve canonical content, query/hash retention differs between paths. | Verify actual host behavior and any important tracking/deep-link requirements in a separate approved release check. |
| **P2** | Contact privacy checkbox names the policy but does not link it; company inline form remains existing flow. | Consider a visible legal-policy link after owner approval; no submissions, consent logic or lead delivery changed here. |

### Unresolved facts to confirm

- Registered legal **name/address**, operating location and whether Madrid/Elche should be distinguished publicly.
- **Partner counts, sectors, margin, uptime SLA**, measurement period and supporting evidence.
- Supported **networks**, main/mirror roles, timestamp mechanism/provider and any External TSA/qualified status.
- **Storage/retention/custody**, data residency, public/private access, deletion, export formats and tenant-isolation guarantees.
- **Webhook receiver configuration/security/signing**, correlation fields, retries, ordering and reconciliation behavior. Newly public Idempotency-Key request behavior is not a webhook delivery guarantee.
- Account/plan operating limits and whether newly rendered docs match the contracted service; source hashing behavior versus the current UI receipt example.
- Identity sources/enablement and applicable assurance levels; no automatic KYC/AML result inferred.
- Older legal timelines/product ownership/royalty statements, and evidence for broader commercial trust claims.

## 10. Release checklist and conditions

- [x] Audit all ten new pages plus main public discovery routes in source and preview.
- [x] Preserve phases 1–3, canonical apex, CMS/auth/database/tracking/scheduling and unrelated routes.
- [x] Run existing tests; validate isolated generated HTML/entities/sitemap/links/redirect cycles.
- [x] Verify official docs availability with read-only GET and compare the approved contract baseline.
- [x] Verify bilingual new-page content, contact dialogs without submission, mobile CTA/menu and keyboard interactions.
- [x] Record remaining accessibility, parity, legal/technical and performance issues honestly.
- [ ] Owner resolves/substantiates home guarantee claims and SHA-256 illustration conflict.
- [ ] Owner resolves Partners metric inconsistency and unverified statistics.
- [ ] Legal/editorial owner approves older linked resources and llms claims or authorizes bounded corrections.
- [ ] Owner accepts English-first static discovery or approves a separate locale plan.
- [ ] Obtain permitted full production-artifact validation: bundle, CSS/assets, hydration, static content/schema, sitemap and redirect outputs. **Do not publish to test.**
- [ ] Approve remaining shared accessibility remediation; rerun relevant checks before any conformance statement.
- [ ] Recheck freshly generated blog/sitemap/feed snapshots through existing read-only publication pipeline before a later release; no CMS writes needed for the audit.
- [ ] Only after separate explicit publish authorization: perform live-host smoke checks and consider any external submissions. Neither is authorized by this audit.

**GO condition:** approved/substantiated public facts and parity, accepted language-discovery tradeoff, and a successful permitted production-artifact check. Performance/accessibility followups must have explicit owners and acceptance criteria; do not advertise unverified conformance.

**Current decision: NO-GO pending those conditions; GO for owner review only.** The bounded fixes and new-page checks are complete, but this report is not authorization to release. No GEO visibility gains, Google indexing gains, AI citations, rich-result awards or independently tested model recommendations are claimed.