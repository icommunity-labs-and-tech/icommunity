# Pre-release GEO/SEO remediation — 1 December 2026

**Decision: NO-GO for production release; GO for owner review only.** The scoped accessibility and generic home claim defects are corrected. Partner figures and their EN/ES mismatch, older customer/editorial claims, company identity details, the Spanish-indexing strategy and production-artifact verification remain explicit owner/release gates.

Nothing was published or deployed. No external submissions, CMS writes, authentication/database changes, analytics/tracking changes, blog-scheduling changes, business API calls or contact-form submissions were made.

## 1. Completed low-risk remediation

### Accessibility

- Replaced failing translucent text and badge colors with existing semantic foreground tokens on the home, blog cards, resource-index AI guide and related-blog cards.
- Made the shared horizontally scrollable funding-logo region keyboard-focusable, labeled and visibly outlined on focus.
- Preserved layout, design tokens, content hierarchy, forms, blog behavior and contact flow.
- Confirmed that the resource guide's inputs already have associated labels; no duplicate or missing-label defect was reproduced.

### Technical and legal claim boundaries

- Removed SHA-256/SHA-512 labels and sample hashes from the public home illustrations and the dormant `HowItWorks` illustration. The algorithm is not part of the owner-confirmed contract used for this release.
- Replaced the live-looking current timestamp, sample event ID and `verified` status with an explicitly illustrative panel containing `<EVENT_TYPE>`, `<CERTIFICATION_TIMESTAMP>`, `<CRYPTOGRAPHIC_FINGERPRINT>` and asynchronous-certification wording.
- Replaced generic home claims about External TSA, immutable records, automatic/continuous compliance, GDPR-compliant retention, complete tenant histories, export/deletion guarantees and universal provider compatibility with documented API capabilities or deployment responsibilities.
- Removed the unconfirmed SDK claim from the mounted home copy; the mounted copy now names only the documented API and webhooks.
- Bounded the CertyPass CTA to traceability in the context of ESPR requirements rather than guaranteed ESPR compliance.
- Aligned the isolated static home fallback with the visible cryptographic-fingerprint, retrievable-evidence and audit-support wording.
- Added two regression tests for neutral hash wording and the removed home guarantee categories.

These corrections do not assert that the API lacks a particular hash algorithm, storage feature or service integration. They avoid publishing details that were not in the approved release baseline.

### Deliberately preserved for owner approval

- Partners still shows **+40 active partners**, **3 sectors**, **99.9% Uptime SLA in EN**, and **>25% margin in ES**. These figures were not silently removed or harmonized.
- Registered company name/address, Madrid/Elche context and footer legal-name abbreviation were not changed.
- Customer stories, customer metrics, Musicdibs legal/treaty wording and older regulatory/editorial resources were not rewritten.
- CMS, auth, database, analytics, tracking, scheduling, contact delivery and unrelated routes remain unchanged.

### Files modified

- Accessibility/copy: `src/components/ComplianceGuide.tsx`, `src/components/home/{CaseStudy,Ecosystem,FinalCta,Footer,Hero,HowItWorks,Security,Segments,StructuralProblem,TrustArchitecture,TrustBar,TrustLifecycle,WhyICommunity}.tsx`, `src/pages/{Blog,BlogPostPage}.tsx`.
- Static/claim parity: `src/seo/staticTrustContent.ts`.
- Regression coverage: `src/test/geoPolicies.test.ts`.
- Handoff: `GEO_PREPRODUCTION_REMEDIATION.md`, `GEO_PHASE_4_AUTHORITY_KIT.md`, `roadmap.md`.

No route registry, sitemap, robots, llms, CMS, schema, auth, analytics or tracking file was changed.

## 2. Neutral Partners replacement proposal — approval required

If the figures cannot be substantiated, replace all three statistic cards in both languages with the following non-numeric cards. This is a proposal only; it has **not** been implemented.

| Card | English | Spanish |
| --- | --- | --- |
| API | **API** — Documented iBS v2 integration | **API** — Integración documentada con iBS v2 |
| Collaboration | **B2B** — Technology and institutional collaboration | **B2B** — Colaboración tecnológica e institucional |
| Location | **EU** — Spain-based European provider | **UE** — Proveedor europeo con sede en España |

Also translate the visible Spanish badge `Partner Program` to `Programa de partners` when this block is approved. If the owner retains any metrics instead, supply the same meaning in both languages, its measurement period, source and contractual qualification (especially for SLA and margin).

## 3. Actual checks and evidence boundaries

| Check | Actual result |
| --- | --- |
| Automated tests | **24/24 passed** in four files: seven Phase 1/pre-release policies, five Phase 2, eleven Phase 3 and one existing example. |
| Desktop browser audit | Eight EN/ES states across home, blog index, resource index and the Madrid article: zero settled-state axe WCAG 2 A/AA and 2.1 AA violations; no uncaught page errors. The pre-existing 4px home overflow at 1280px remains a P2 layout item. |
| Final mobile browser audit | Eight EN/ES states at 390×844 across the same routes: **zero axe violations, zero horizontal overflow and zero uncaught page errors** after the footer focus fix. |
| Keyboard and interactions | Funding region accepts keyboard focus; EN→ES and ES→EN switches work; mobile contact dialog opens and Escape closes it. **Zero** `send-email` or `compliance-guide` POST requests occurred. |
| Home mobile CTA | Fully visible at 390×844 in both languages. Existing scroll-to-architecture behavior preserved. |
| Isolated real prerender plugin | Generated **322 HTML files: 83 canonical pages + 239 redirect stubs**. All canonical files had one title, description, canonical and H1; all JSON-LD parsed; home fallback contained the neutral wording. |
| Sitemap | Existing sitemap parsed with **83 unique canonical URLs**, matching the isolated canonical output count. No submission performed. |
| Public documentation/product links | Read-only GETs at 08:53 UTC returned HTTP 200 for the official iBS docs, CertyPass, Privaro, Certyfile and Musicdibs homepages. No business endpoint was called. |
| Platform diagnostics | Latest observed post-fix diagnostic: **build OK**. This is a platform signal, not inspection of a compiled production artifact. |
| Production artifact | **NOT VERIFIED.** No manual build/typecheck, publish or deploy was used to bypass project restrictions. No compiled CSS/JS bundle, production hydration, asset compression or live-host redirect behavior was inspected. |
| Diff integrity | `git diff --check` passed during remediation and is rechecked before handoff. |

Axe results are targeted automated evidence, not a full WCAG conformance statement or manual assistive-technology audit. Animated sections were allowed to settle before measurement; an earlier immediate sampling produced transient opacity-related false positives and was not treated as a defect verdict.

## 4. Spanish indexing assessment and migration plan — not implemented

### Current constraint

The site has one canonical URL per page. Stored `ic-lang` preference wins; otherwise a browser language beginning in `es` selects Spanish. Static output is English except for untranslated historical Spanish blog content. Spanish is therefore available to users but does not have a stable, independently crawlable URL. Browser language is not geographic detection, and `inLanguage` metadata does not make both versions indexable.

### Options, rough effort and risk

Effort figures are planning estimates, not quotes or measured delivery commitments. They exclude new translation work and external hosting fees.

| Option | Rough effort | Benefits | Costs and risks |
| --- | ---: | --- | --- |
| **A. Keep current same-URL preference** | 0–1 day to document/accept | No route migration; preserves all current URLs | English-first discovery remains; unreliable separate Spanish indexing/snippets; no technical fix for that limitation |
| **B. Keep existing URLs as default/EN and add real `/es/...` URLs** | **10–18 person-days** including QA | Preserves existing English URL equity; stable ES self-canonicals and reciprocal hreflang; fits current React/static architecture without a backend migration | More routes and static output; language-switch/internal-link migration; ongoing bilingual parity; Spanish URLs need discovery time; legacy untranslated posts need explicit rules |
| **C. Move both languages to `/en/...` and `/es/...`, with root x-default** | 14–22 person-days including redirect QA | Symmetrical language architecture | Highest redirect/canonical/legacy-link risk; potential temporary ranking volatility; more complex sitemap and old-WordPress redirect interactions |
| **D. Locale-aware server response at the same URLs** | 12–20 person-days plus unpriced infrastructure work | Correct first response for each request | Does not create stable Spanish alternates; cache/crawler variation and geo/IP errors; larger platform change; not recommended as the primary indexing solution |

**Recommended future option: B.** It adds Spanish discovery without moving existing English/default URLs. Do not implement automatic IP-based redirects or publish hreflang until real equivalent pages exist.

### Concrete Option B implementation plan

1. **Inventory and policy (1–2 days):** classify every canonical route as bilingual, English-only or Spanish-only. Keep existing URLs as EN/default only where English content actually exists; Spanish-only legacy posts remain Spanish and receive no artificial EN alternate.
2. **Locale routing (2–4 days):** add `/es` route handling, derive language from the URL, synchronize the preference, and make the language switch navigate between equivalent URLs. Update contextual, navbar, footer and resource links without forcing geo-IP redirects.
3. **Metadata and entities (1–2 days):** generate self-canonicals, localized titles/descriptions and reciprocal `en`, `es` and `x-default` alternates only for equivalent pairs. Keep one Organization and one iBS entity with stable IDs; do not duplicate product entities by language.
4. **Prerender and sitemap (2–3 days):** emit full Spanish HTML for `/es` routes and include only real pages in the sitemap. Preserve legacy redirect stubs and Spanish-only blog handling; do not assume the present 83 URLs will simply double.
5. **CMS/editorial workflow (1–2 days):** use the existing bilingual post fields and translation state; define publication rules for missing translations. No database-schema change is inherently required by this option.
6. **Validation and rollout (3–5 days):** test canonical/hreflang reciprocity, no-JS parity, redirects, internal links, sitemap coverage, EN/ES navigation, mobile/contact flows and the compiled artifact. Monitor Search Console after a separately authorized release; no indexing timeline or ranking gain is guaranteed.

Ongoing cost: every bilingual page needs synchronized copy, metadata, schema, static output and QA. The main technical risk is inconsistent language ownership, especially for historical posts; the main SEO risk is temporary discovery fluctuation, not a guaranteed traffic loss or gain.

## 5. Remaining owner decisions and release checklist

### Completed in this remediation

- [x] Correct the reproduced home/blog/resource-index contrast defects and shared mobile scroll-region keyboard defect.
- [x] Resolve the SHA-256/SHA-512 conflict with neutral, explicitly illustrative wording.
- [x] Bound generic mounted home claims to the documented iBS contract and align the static home summary.
- [x] Preserve partner metrics and legal/company identity facts pending approval.
- [x] Run contract/policy tests, settled bilingual desktop/mobile preview checks and isolated prerender/sitemap validation.
- [x] Prepare the Phase 4 external-authority kit without submissions.

### Required before an unconditional GO

- [ ] **Partner owner:** substantiate the current figures and their contractual meanings, or approve the neutral replacement above; restore EN/ES parity.
- [ ] **Editorial/legal owner:** review customer-story guarantees/metrics and older Musicdibs, copyright, MiCA, AI Act, Digital Omnibus, Verifactu and GDPR statements. The new bounded copy does not cure older claims.
- [ ] **Technical owner:** confirm current networks, timestamp/TSA role, storage/retention/custody, deletion/export, tenant isolation, webhook security/retries/ordering and whether newly rendered documentation details match the contracted service.
- [ ] **Company owner:** confirm registered legal name/address, operating location and Madrid/Elche presentation.
- [ ] **SEO owner:** explicitly accept English-first discovery for this release or approve Option B as a separate locale project. No locale migration is included here.
- [ ] **Release owner:** obtain permitted compiled production-artifact validation, including scripts/styles, hydration, static route HTML, assets and hosting behavior. Do not publish merely to test.
- [ ] **Layout owner:** triage the remaining 4px desktop home overflow and existing performance items against production measurements.
- [ ] Only after separate explicit publish authorization, perform live-host smoke checks and any external submissions.

**GO conditions:** resolve or explicitly approve the public claims and parity, accept the language-discovery decision, and pass production-artifact validation. Until then, the recommendation remains **NO-GO for production; GO for owner review**. No GEO visibility gain, ranking improvement, AI citation or independent model behavior is claimed.
