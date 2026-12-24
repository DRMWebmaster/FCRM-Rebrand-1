# FCRM text localization — Thursday, December 24, 2026 (America/Denver)

Parent verified before writes: `91b71f235fd04d1795fc718a24161893ca801bd4` (tree `76dc41242547bc7c6167789b56445239a4a2b15f`). Initial 110/110 baseline file hashes were verified Wednesday. This phase did not access Denver or alter its repo, either live WP site, or GitHub settings.

## Implementation and limitations

- Changed the shared navigation script with a page-aware, DOM-based text/links localization layer, preserving baseline CSS, color customizer, responsive JS, footer screenshot and all binary image assets. This deliberately avoids retransmitting the entire 3.7 MB HTML baseline through the connector. **Rendered copy only**: original source HTML still contains copied text/metadata until static normalization; JS-disabled views are not localized. This is a partial phase, not a finished text migration.
- Mapped live main and utility navigation, with local HRC campaign and events pages added using existing program CSS. The archived prototype and design standards are internal references; two old shelter paths redirect to the combined service page. The retired transitional housing program path redirects to Get Help; links/cards removed in the shared layer.
- For high-risk pages with unresolved giving/service facts, the hero shell is kept and detailed modules are temporarily withheld, replaced by red warning and official link. Exact layout for those modules is not yet filled; QA must restore using verified local material.
- The FCRM one-time checkout was verified in the live menu: https://my.denverrescuemission.org/denver-rescue-mission/checkout/fcrm-donate . The shared host/path is legitimately FCRM; no Denver-specific checkout should remain active. Monthly CTAs use the local monthly page until exact monthly checkout is verified. Forms disabled for demo; no transactions initiated.
- Local published impact page explicitly labels 2025: 3,522 case management hours, 494 counseling hours, 127,146 meals, 67,204 shelter nights, 176 employed, 63 NLP grads, 93% housing success, 185 stable housing, 10,038 volunteer hours. Local homelessness page reports 960, 23%, 412 days, 75%, >30% unsheltered without explicit PIT year: marked for PIT year confirmation at https://www.nocococ.org/data-reports.
- Get Help current notices gave conflicting temporary intake and transit/check-in arrangements. Only common waitlist phone 970-689-2842, weekday Murphy Center and facility closure are retained; official link and red flag. General contact 970-224-4302. Do not republish a conflicting service schedule.
- Leadership local roster verified: Seth Forwood, Paula Ordaz, Mary Vivo; CEO Dennis Van Kampen and FCRM-listed shared executives and board. Existing unrelated leadership removed from rendered page. Image identity to verify Friday.
- HCTC 2026 limit reached Nov 24, official site says qualifying 2027 gifts eligible again; no SSN collection or payment flow.
- Story cards use live FCRM story links for Joe, Eddie, Dan, Wayne, Russ, CEO letter, Paula. Brief descriptions are editorial summaries; image matching pending. Individual posts not migrated.
- All original photo assets including shared approved footer unchanged. Friday must replace or flag photo and logo including remote URLs, background images, hero and story/card slots. Existing imagery temporarily flagged.
- Local JS syntax test: node --check passed. Local Chromium launch failed: /usr/lib/chromium/chromium executable missing. No claimed browser or mobile test of this revision until Pages preview is checked.
- Manual content QA still outstanding: check every rendered page against its source; remove residual copied numerical facts, labels, archive links, replace fallback shells with full verified source copy as feasible, finish static HTML normalization, verify local links and forms, investigate browser-render and responsive issues, then complete Friday photo pass and Saturday/Sunday QA.

## Page-by-page checklist

Status key: **Draft** = page-aware localization or shared text/link cleanup; verify line-by-line. **Fallback** = red flagged official-link shell, requires fuller source copy. **Reference** = not required public page. Images and QA are pending on all pages.

| Demo path | Official source | Text status |
|---|---|---|
| `archive/what-we-do-v1.html` | — | Reference — unchanged |
| `get-help.html` | https://fortcollinsrescuemission.org/get-help/ | Draft |
| `get-involved/careers.html` | https://fortcollinsrescuemission.org/careers/ | Fallback |
| `get-involved/church-partnerships.html` | https://fortcollinsrescuemission.org/get-involved/ | Fallback |
| `get-involved/corporate-engagement.html` | https://fortcollinsrescuemission.org/get-involved/ | Fallback |
| `get-involved/events.html` | https://fortcollinsrescuemission.org/category/events/ | New local page — source summary |
| `get-involved/internships.html` | https://fortcollinsrescuemission.org/volunteer/ | Fallback |
| `get-involved/volunteer.html` | https://fortcollinsrescuemission.org/volunteer/ | Draft |
| `get-involved/young-professionals.html` | https://fortcollinsrescuemission.org/get-involved/ | Fallback |
| `get-involved.html` | https://fortcollinsrescuemission.org/get-involved/ | Draft |
| `index.html` | https://fortcollinsrescuemission.org/ | Draft |
| `programs/bridge-family-shelter.html` | https://fortcollinsrescuemission.org/get-help/ | Redirect |
| `programs/caps.html` | https://fortcollinsrescuemission.org/get-help/ | Fallback |
| `programs/daytime-services.html` | — | Redirect |
| `programs/food-pantry-household-items.html` | https://fortcollinsrescuemission.org/get-help/ | Fallback |
| `programs/new-life-program.html` | https://fortcollinsrescuemission.org/get-help/ | Fallback |
| `programs/overnight-shelter.html` | — | Redirect |
| `programs/plrs-connection.html` | https://fortcollinsrescuemission.org/get-help/ | Fallback |
| `programs/prevention.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | Fallback |
| `programs/shelter-daytime-services.html` | https://fortcollinsrescuemission.org/get-help/ | Fallback |
| `stories-of-changed-lives.html` | https://fortcollinsrescuemission.org/category/stories-of-changed-lives/ | Draft |
| `stories.html` | https://fortcollinsrescuemission.org/blog/ | Draft |
| `strategies/dignity.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | Draft |
| `strategies/housing.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | Draft |
| `strategies/prevention.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | Draft |
| `strategies/readiness.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | Draft |
| `strategies/recovery.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | Draft |
| `videos.html` | https://fortcollinsrescuemission.org/blog/ | Fallback |
| `ways-to-give/cryptocurrency.html` | https://fortcollinsrescuemission.org/ways-to-give/cryptocurrency/ | Fallback |
| `ways-to-give/donate-items.html` | https://fortcollinsrescuemission.org/ways-to-give/give-items/ | Fallback |
| `ways-to-give/donate-stock.html` | https://fortcollinsrescuemission.org/ways-to-give/other-ways-to-give/donate-stock/ | Fallback |
| `ways-to-give/donor-advised-funds.html` | https://fortcollinsrescuemission.org/ways-to-give/other-ways-to-give/donor-advised-funds/ | Fallback |
| `ways-to-give/fundraise.html` | https://fortcollinsrescuemission.org/fundraise/ | Fallback |
| `ways-to-give/ira-gifts.html` | https://fortcollinsrescuemission.org/ways-to-give/other-ways-to-give/ira-gifts/ | Fallback |
| `ways-to-give/legacy-giving.html` | https://fortcollinsrescuemission.org/legacy-giving/ | Fallback |
| `ways-to-give/monthly-giving.html` | https://fortcollinsrescuemission.org/ways-to-give/give-monthly/ | Draft |
| `ways-to-give/more-than.html` | https://fortcollinsrescuemission.org/morethan/ | New local page — source summary |
| `ways-to-give/other-ways-to-give.html` | https://fortcollinsrescuemission.org/ways-to-give/ | Draft |
| `ways-to-give/tax-credit-programs.html` | https://fortcollinsrescuemission.org/ways-to-give/homeless-contribution-tax-credit/ | Fallback |
| `ways-to-give/vehicles.html` | https://fortcollinsrescuemission.org/ways-to-give/give-a-vehicle/ | Fallback |
| `ways-to-give/workplace-giving.html` | https://fortcollinsrescuemission.org/ways-to-give/workplace-giving/ | Fallback |
| `ways-to-give.html` | https://fortcollinsrescuemission.org/ways-to-give/ | Draft |
| `website-design-standards.html` | — | Reference — unchanged |
| `what-we-do/homelessness-in-denver.html` | https://fortcollinsrescuemission.org/what-we-do/homelessness-in-our-city/ | Draft |
| `what-we-do/how-we-help.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | Draft |
| `what-we-do/impact.html` | https://fortcollinsrescuemission.org/what-we-do/our-impact/ | Draft |
| `what-we-do.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | Draft |
| `who-we-are/contact.html` | https://fortcollinsrescuemission.org/who-we-are/contact-us/ | Fallback |
| `who-we-are/development-team.html` | https://fortcollinsrescuemission.org/who-we-are/leadership/ | Fallback |
| `who-we-are/faq.html` | https://fortcollinsrescuemission.org/who-we-are/faqs-and-facts/ | Fallback |
| `who-we-are/faqs-and-facts.html` | https://fortcollinsrescuemission.org/who-we-are/faqs-and-facts/ | Fallback |
| `who-we-are/financial-accountability.html` | https://fortcollinsrescuemission.org/who-we-are/financial-accountability/ | Draft |
| `who-we-are/history.html` | https://fortcollinsrescuemission.org/who-we-are/our-history/ | Draft |
| `who-we-are/leadership.html` | https://fortcollinsrescuemission.org/who-we-are/leadership/ | Draft |
| `who-we-are/locations.html` | https://fortcollinsrescuemission.org/who-we-are/locations/ | Draft |
| `who-we-are/mission-vision.html` | https://fortcollinsrescuemission.org/who-we-are/our-mission/ | Draft |
| `who-we-are.html` | https://fortcollinsrescuemission.org/who-we-are/our-mission/ | Draft |


### Follow-up — cache-safe page references

Initial localization commit `a771d962469acc6b55abf7476d31d2096168de9b` verified on main (116 blobs; Pages workflow succeeded, run 51615097670). Browser confirmed new HRC page published but cached original shared JS was still serving Denver navigation. Versioned script URL in 52+ page templates; statically replaced copied checkout link URLs and relevant document titles/metadata, corrected story labels/dates and local CTA mapping. The local JS syntax check passed again. Full page text remains runtime-based, not static; the visible page revision requires a fresh browser verification. All file blob SHA checks passed. No binary photo changed.


### Published representative smoke test and corrections

Verified content commit `68d15fd705858328f0a9eff68c7a07cfc0d29010` on main; all 55 uploaded template/script blobs matched the expected Git SHA, total repo blobs 116. Pages run [51615645196](https://github.com/DRMWebmaster/FCRM-Rebrand-1/actions/runs/51615645196) succeeded. In actual Pages browser: homepage rendered seven local story cards and correct FCRM checkout; Get Help shelter choice opened local waitlist panel and visible red conflict warning; newsletter subscribe disabled. Leadership displayed Dennis, local directors and local board; impact cards showed the 2025 values; homelessness cards showed 960/23%/412/75%. Volunteer page rendered local link routing and warning. Browser also exposed residual 2026 eyebrow, an unrelated PIT source URL, and five copied nonlocal location cards. Follow-up strips those cards directly from template, corrects PIT link/labels, statically corrects impact and homelessness numbers, and improves shared runtime contact and volunteer copy. No photo files changed. The final follow-up requires fresh published verification. Page-level QA is not complete.


### Thursday final checkpoint

Content commit `c8116446754754c2e4f2c9f6632d94681711fc87` verified on main; all 9 changed-path SHAs matched; Pages run [51616146018](https://github.com/DRMWebmaster/FCRM-Rebrand-1/actions/runs/51616146018) succeeded. Browser rechecked Locations: only Jefferson Street (closed), Harvest Farm and Homeless Resolution Center were rendered, with local addresses and red temporary-service warning. Impact showed 2025 in title and eyebrow, correct nine figures, and source warning. Homelessness rendered local numbers and the correct Northern Colorado CoC link; awkward sentence in old caption corrected statically in this follow-up, explicitly recording the >30% unsheltered statistic and unknown survey period. No full QA claim. Prior image references (including alt, CSS source paths and remote image embeds) and old homelessness filename remain for Friday/weekend cleanup. All image files unchanged; only footer is specifically authorized to remain final. Do not reopen Denver repo. For next run, read latest FCRM main and notes; proceed with imagery phase, preserving localization and then correct outstanding text during QA. Remaining limitations: browser JS localization relies on shared nav script, source HTML not fully rewritten; fallback modules and unverified current facts need review; no responsive or accessibility QA yet. No user input or live submissions required.
