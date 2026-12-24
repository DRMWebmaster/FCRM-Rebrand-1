# FCRM redesign — project worklog and baseline verification

## Phase 1 — December 23, 2026 (initial copy)

**Status: complete and verified at repository level.** The copied website is intentionally still an unlocalized Denver design reference. Do not treat its content as Fort Collins facts or a finished production website.

- Source (read-only): DRMWebmaster/DRM-Rebrand_01, branch `1.1`, commit `f45d8b30ac86bc9996a6dbbf4622fb331c672127`, tree `740c2cad2b0e71ff4c25b735e8dae1719d9ded58`.
- Destination: DRMWebmaster/FCRM-Rebrand-1, branch `main`.
- Original destination commit: `0aa6bc56e67a58316c995edd9e5d848fd2f960e0`.
- Baseline destination commit: `e9cbb7718510f6687e5d8f6dd5b6351d737fd11a`, tree `e70e4208d82d1f4361cd91f1552970ca567db2cc`. This commit was observed at main after updating the branch.
- Complete non-truncated inventory: 110 source files, 10 directories, 7,132,741 source bytes; 55 HTML files (including one archived HTML page), 6 CSS files, 4 JS files, 39 raster/SVG images, and 6 other text/configuration files. All **110 of 110** copied files were compared against the destination recursive tree: identical blob hashes, modes and sizes; zero missing or mismatched files. The 10 source directories are also present. The destination baseline has 111 files because the original FCRM README was retained, and the source README copied byte-for-byte as `DRM-SOURCE-README.md` rather than replacing it.
- Exact per-file verification manifest: [FCRM-BASELINE-INVENTORY.tsv](FCRM-BASELINE-INVENTORY.tsv). Use its destination paths, hashes, modes and bytes for subsequent copy verification; do not reopen or write to the original source repo.
- Transfer method: direct cross-repository blob references were rejected by GitHub; recovered by reading every source file at the pinned source commit as base64, creating the corresponding destination blob, verifying its SHA, creating a complete tree, and committing to FCRM main. No source writes, branches, PRs, settings changes, or production website edits.
- Read-back checks at the baseline commit: homepage, Get Help, Volunteer, What We Do and Recovery all returned the source-matching HTML hashes and viewport metadata; navigation CSS and JS, color customizer JS and approved footer WebP all returned exact hashes. Shared navigation JS contains the reference-footer and color-customizer injection routines. No browser/layout rendering test has been performed here; validate the deployed site visually during phase 2. No donation forms submitted.
- Pages status at verification: action [pages build and deployment](https://github.com/DRMWebmaster/FCRM-Rebrand-1/actions/runs/51282491182) queued for baseline commit. The preceding README commit's Pages build succeeded. Verify the actual published website at https://drmwebmaster.github.io/FCRM-Rebrand-1/ and do not assume a queued deploy is live.

## Phase 2 — Wednesday evening, December 23, 2026

**Status: repository re-verification complete; desktop preview confirmed. Mobile behavior is not yet visually verified.**

- Re-read FCRM main commit `942a12059389c7c801d27cfedac3e70667590383` (tree `51936ba334a0b71b0286c30cde94e13b9c35d306`), without accessing the original DRM repository. Compared non-truncated recursive tree against all 110 manifest rows: **110/110 exact path-mapped blob SHA, mode and size matches, 0 missing/mismatched files, 7,132,741 source bytes, 10 folders**. 113 total destination files (three FCRM additions: README, inventory and project notes).
- Reconstructed the entire 110-file snapshot locally from FCRM only and independently computed each blob hash. All matched the manifest. No source files or styles changed.
- GitHub Pages [deployment for tested head](https://github.com/DRMWebmaster/FCRM-Rebrand-1/actions/runs/51282749237) completed successfully. Directly opened the public preview at https://drmwebmaster.github.io/FCRM-Rebrand-1/ in a browser. The page rendered with the copied V6 homepage headline highlight, gradient split hero, original layout, logo/header, working utility navigation, support drawer and color customizer. Tested navigation to Get Help, then Volunteer, and back to the homepage; all rendered at the destination's own URL. All three showed the correct shared footer screenshot (loaded image) and a color customizer. At 1363×936 desktop viewport, page scroll width was 1348px (no horizontal overflow on these checks). Get Help and Volunteer retained hero image/text placement after settling. Opened and closed the color customizer; named style controls, palette, reset, download CSS and import style controls were present. No donation (or other live) form submitted. Did not change saved styles.
- Local static audit: parsed **55 HTML files**, all with viewport metadata; 52 use the common navigation script, with one historical archived HTML page and two intentional redirect stubs (`programs/daytime-services.html` and `programs/overnight-shelter.html`, redirecting to `programs/shelter-daytime-services.html`) as the exceptions. Checked 589 relative href/src/poster/srcset/CSS URL occurrences, with five unresolved link references (all inherited from the verified source snapshot); no missing local file references for images, CSS or JS in this static scan. 657 external references were detected and not traversed. All 39 image files independently validated (raster decoder / SVG XML parser). All four JavaScript files passed Node syntax checks. Found 600 responsive `@media` occurrences; this is static evidence, not a visual mobile test.
- Inherited relative-link issues to fix in the later QA/localization phases (locations confirmed in the captured copy): `archive/what-we-do-v1.html` → `/what-we-do/our-programs/` (archive, not in scope); `get-involved/internships.html` → `../careers.html`, `../volunteer.html`; `ways-to-give/other-ways-to-give.html` → `../monthly-giving.html`, `../workplace-giving.html`. The four non-archive destinations have corresponding pages in their own directories; check their FCRM relevance before updating links. No missing baseline assets were detected; not a copy problem.
- Several offscreen/lazy images, including external Denver imagery, were not loaded at the initial desktop measurement; no inference of permanent broken image URLs was made. Replace Denver images and external source links in the assigned phases. This intentionally unlocalized baseline still has live Denver donor/service references and must remain a review prototype, not be promoted as the FCRM service website before localization.
- Mobile viewport rendering and interactive mobile menu test remain pending: the local Chromium executable is unavailable (launcher points to a missing binary), and available published preview browser did not expose a working narrow viewport control. Responsive breakpoints and mobile menu script are present; do not claim actual mobile verification. Resume this test at weekend QA if available. No content/image localization has been started.

- [x] Verify current FCRM main against manifest; compare source path mapping, mode, hash and size.
- [x] Verify published deployment and representative desktop layouts, navigation, relative asset links, color customizer and footer.
- [ ] Complete actual mobile viewport/menu visual test during QA.
- [x] Record missing/inherited links and test limitations; no missing baseline assets to repair.

## Page scope and localization checklist

Thursday text, Friday images, Saturday page-level QA and Sunday final QA are all pending. The checklist below inventories the complete copied HTML paths; determine actual in-scope pages through the FCRM live site/main menu and utility menu. The archived file and design standards are reference material, not required public pages. Remove or de-link the Bridge page in the final FCRM site; convert Denver-specific location/content pages as appropriate. Do not build individual blog posts. Preserve the authorized footer image across all pages. Keep generated or inferred content visibly marked red next to the relevant section, and log its reason.

| Copied page | Baseline | FCRM text | FCRM images | QA |
|---|---|---|---|---|
| `archive/what-we-do-v1.html` | Verified | Pending | Pending | Pending |
| `get-help.html` | Verified | Pending | Pending | Pending |
| `get-involved.html` | Verified | Pending | Pending | Pending |
| `get-involved/careers.html` | Verified | Pending | Pending | Pending |
| `get-involved/church-partnerships.html` | Verified | Pending | Pending | Pending |
| `get-involved/corporate-engagement.html` | Verified | Pending | Pending | Pending |
| `get-involved/internships.html` | Verified | Pending | Pending | Pending |
| `get-involved/volunteer.html` | Verified | Pending | Pending | Pending |
| `get-involved/young-professionals.html` | Verified | Pending | Pending | Pending |
| `index.html` | Verified | Pending | Pending | Pending |
| `programs/bridge-family-shelter.html` | Verified | Pending | Pending | Pending |
| `programs/caps.html` | Verified | Pending | Pending | Pending |
| `programs/daytime-services.html` | Verified | Pending | Pending | Pending |
| `programs/food-pantry-household-items.html` | Verified | Pending | Pending | Pending |
| `programs/new-life-program.html` | Verified | Pending | Pending | Pending |
| `programs/overnight-shelter.html` | Verified | Pending | Pending | Pending |
| `programs/plrs-connection.html` | Verified | Pending | Pending | Pending |
| `programs/prevention.html` | Verified | Pending | Pending | Pending |
| `programs/shelter-daytime-services.html` | Verified | Pending | Pending | Pending |
| `stories-of-changed-lives.html` | Verified | Pending | Pending | Pending |
| `stories.html` | Verified | Pending | Pending | Pending |
| `strategies/dignity.html` | Verified | Pending | Pending | Pending |
| `strategies/housing.html` | Verified | Pending | Pending | Pending |
| `strategies/prevention.html` | Verified | Pending | Pending | Pending |
| `strategies/readiness.html` | Verified | Pending | Pending | Pending |
| `strategies/recovery.html` | Verified | Pending | Pending | Pending |
| `videos.html` | Verified | Pending | Pending | Pending |
| `ways-to-give.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/cryptocurrency.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/donate-items.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/donate-stock.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/donor-advised-funds.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/fundraise.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/ira-gifts.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/legacy-giving.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/monthly-giving.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/other-ways-to-give.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/tax-credit-programs.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/vehicles.html` | Verified | Pending | Pending | Pending |
| `ways-to-give/workplace-giving.html` | Verified | Pending | Pending | Pending |
| `website-design-standards.html` | Verified | Pending | Pending | Pending |
| `what-we-do.html` | Verified | Pending | Pending | Pending |
| `what-we-do/homelessness-in-denver.html` | Verified | Pending | Pending | Pending |
| `what-we-do/how-we-help.html` | Verified | Pending | Pending | Pending |
| `what-we-do/impact.html` | Verified | Pending | Pending | Pending |
| `who-we-are.html` | Verified | Pending | Pending | Pending |
| `who-we-are/contact.html` | Verified | Pending | Pending | Pending |
| `who-we-are/development-team.html` | Verified | Pending | Pending | Pending |
| `who-we-are/faq.html` | Verified | Pending | Pending | Pending |
| `who-we-are/faqs-and-facts.html` | Verified | Pending | Pending | Pending |
| `who-we-are/financial-accountability.html` | Verified | Pending | Pending | Pending |
| `who-we-are/history.html` | Verified | Pending | Pending | Pending |
| `who-we-are/leadership.html` | Verified | Pending | Pending | Pending |
| `who-we-are/locations.html` | Verified | Pending | Pending | Pending |
| `who-we-are/mission-vision.html` | Verified | Pending | Pending | Pending |

## Review requirements

- Keep five strategies: Prevention, Dignity, Recovery, Readiness, Housing. Keep New Life Program provisionally. Retain the PLRS connection. Omit Bridge from FCRM navigation and final public content.
- Localize all relevant page copy, facts, links, contacts, CEO/leadership, programs, local PIT data, WeGive destinations and blog story modules using the current FCRM website. Never invent verified factual details.
- Use FCRM imagery and logo; only the approved source footer screenshot is deliberately retained. Source image/asset gaps should be flagged explicitly.
- Do not modify Denver repo or either live WordPress site. Work on FCRM main only. Do not initiate live transactions.
- Monday handoff: verified demo URL or exact publication blocker, actual commit references, page coverage, flags and QA outcomes.


## Thursday Dec 24 text localization

See `FCRM-TEXT-LOCALIZATION.md` for page-by-page source/status mapping and remaining blockers. Shared DOM localization layer and two additional navigation pages committed; static HTML and full visual/line-by-line verification remain pending. The image phase has not begun.
