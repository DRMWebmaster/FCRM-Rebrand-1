# FCRM final Sunday QA / Monday handoff — December 27, 2026

**Review URL:** https://drmwebmaster.github.io/FCRM-Rebrand-1/  
**Repository:** https://github.com/DRMWebmaster/FCRM-Rebrand-1 (main only)

## Verified acceptance fixes and commit checkpoint

- Started from Saturday's verified main head `0e4357d4b66be8b973f9c059502a93a55aa4e05a`. 198 tracked blobs; all locally held active website files matched the remote tree before edits. Five prior project notes were absent or stale locally and were left untouched.
- Sunday website commit `da782988315816c707040deae82d1b3194eff9dd` tree `461c72f3e7e8426f8010f0471feb80cd239cc7a1` was verified on main, and all three updated blob hashes matched the uploaded files. GitHub Pages [deployment 52127988276](https://github.com/DRMWebmaster/FCRM-Rebrand-1/actions/runs/52127988276) completed successfully. Public page fresh loads confirmed the new figures and links. Browser cache initially served Saturday HTML on ordinary URLs; a query refresh exposed the updated deployed HTML. Final follow-up adds a versioned legacy redirect and Ways to Give script URL, and aligns static general giving links with the verified FCRM navigation checkout.
- **Monthly giving:** read both exact registry records (read-only): [2026 FCRM Pathways 188363](https://denver-rescue-mission-company.monday.com/boards/18418229064/pulses/12313470009) valid 2026-01-01 to 2026-12-31; [2027 FCRM Pathways 592769](https://denver-rescue-mission-company.monday.com/boards/18418229064/pulses/13549107688) valid 2027-01-01 to 2027-12-31. Both FCNETMCCPOL, checkout fcrm-join-poh. Replaced the wrong 325814 runtime and three old static CRM anchors. All three published CTA hrefs verified with campaignid=188363, FCRM host, correct checkout, campaign/source/medium, hero POHJoin1, bottom POHJoin2, and middle POHJoin3 visibly flagged as inferred. **Rollover to 592769 is required January 1 if this demo remains transactional after the Dec 28 review**. Navigation/overview monthly links take visitors to demo monthly giving page. No live checkout submission.
- **PIT:** independently opened [HUD CO-505 2025 report](https://files.hudexchange.info/reports/published/CoC_PopSub_CoC_CO-505-2025_CO_2025.pdf), pp. 1–2. 2025-01-28, 960 total, 674 sheltered (567 emergency + 107 transitional), 286 unsheltered (29.8%), 271 chronic (28.2%, overlaps shelter categories). Static cards and browser agree. The [NoCO CoC data page](https://nocococ.org/data-reports/) confirms 2026 count occurred but provides no totals there; official search did not establish 2026 totals. Not labeled latest. Excluded mixed 412 days and 75% (2023 system data; [2024 NoCO State of Homelessness p.19](https://static.mywebsites360.com/c635e712f7ea44a29caf045611aef38c/r/a732f86e97bc414e91f32bebf0c98eec/1/2024%20NoCO%20CoC%20State%20of%20Homelessness.pdf)); latter is no prior recorded qualifying local enrollment in 24 months, not first-ever homelessness. Editorial decision visibly flagged. Localized underlying PIT story cards and metadata/heading. 
- Repeated mapped public source retrieval: 31 of 32 distinct FCRM source URLs accessible (fundraise unavailable). Rechecked representative source headings, specific claims, imagery context and official links. Prior Friday per-asset source inventory and Saturday content checklist remain authoritative for detailed placement and mapping. Sunday did not achieve an exhaustive verbatim line-by-line / image-by-image equivalence proof for every section; where sources differ or do not exist, visible red warnings remain.
- 57 public demo routes including aliases exercised in a fresh desktop browser. At 1348 CSS px document viewport: zero horizontal overflow, zero completed visible broken image elements, no missing alt attributes, approved footer present, no visible Denver/Bridge text (approved footer screenshot exception) and no scanned legacy checkout links. 571 visible image occurrences (including repeated shared icons and footer), 219 warning occurrences (including aliases/repeated global notes), not unique images or issues. All local FCRM raster assets decoded (77 including one review graphic), one SVG present; 726 static local references checked, none missing; 298 static image tags all have alt attributes. All four JS files passed Node syntax check. Footer git blob `ad3580873c7d41ea6edb59420265104200c5417c` SHA256 `6924b85d392c50f1bfe1c4c4eea9706fa3edc7f2fe2ac67e89d0a3751be20a88` unchanged. Footer is a screenshot (not interactive).
- Style picker tested by opening panel, choosing Water for Hero Background, seeing 1 customization, resetting to Blueberry and 0 active customizations, then closing. Copy/Download/Import controls present; full cross-device import/export not exercised. No user style saved. Responsive media queries retained; actual mobile viewport could not be set in cloud browser, zoom shortcut did not change width, and installed local Chromium wrapper lacked its executable. Mobile visual regression remains unverified.
- No changes to Denver repo, either WordPress site, registry, or real services. No forms submitted. Review demo, not a production launch: some original baseline static copy is still JS-localized at runtime, and non-JS/hidden material and historical archive are not fully sanitized; do not publish as production without full editorial/technical pass. 
- Remaining red flags include provisional New Life Program naming/intake, exact local referrals, HRC temporary shelter conflicting logistics, volunteer sign-up issue, local strategy-specific content, images with no matching local equivalent, incomplete fundraising source, and program/giving detail or other generated decisions. Some V6 sections were simplified/restored in local styles; exact placement equivalence is not proven. Shared five strategies retained, Bridge excluded from public navigation, PLRS links and Dennis Van Kampen as President/CEO verified, local leadership names checked. No recreated individual blog posts.

## Page-by-page Sunday regression checklist

Shared checks on each route: rendered desktop, no horizontal overflow, completed visible images not broken, alt attributes present, footer present, no visible legacy city/program terms, no scanned old checkout href. Counts include shared elements/redirect destination. Sources are the mapped live local content; see Saturday QA for individual detailed comparisons. 
| Demo route | FCRM source | Warning occurrences | Visible image occurrences | Sunday notes |
|---|---|---:|---:|---|
| `index.html` | https://fortcollinsrescuemission.org/ | 6 | 29 | Desktop regression passed; prior content/image flags retained. |
| `get-help.html` | https://fortcollinsrescuemission.org/get-help/ | 12 | 9 | Conflicting temporary shelter details flagged; official link and waitlist retained. |
| `get-involved/volunteer.html` | https://fortcollinsrescuemission.org/volunteer/ | 8 | 17 | Technical signup issue reverified on current source. |
| `who-we-are/mission-vision.html` | https://fortcollinsrescuemission.org/who-we-are/our-mission/ | 7 | 18 | Desktop regression passed; prior content/image flags retained. |
| `who-we-are/history.html` | https://fortcollinsrescuemission.org/who-we-are/our-history/ | 3 | 7 | Desktop regression passed; prior content/image flags retained. |
| `who-we-are/financial-accountability.html` | https://fortcollinsrescuemission.org/who-we-are/financial-accountability/ | 4 | 7 | Desktop regression passed; prior content/image flags retained. |
| `who-we-are/leadership.html` | https://fortcollinsrescuemission.org/who-we-are/leadership/ | 3 | 19 | CEO and local leadership names visible; source roster compared. |
| `who-we-are/locations.html` | https://fortcollinsrescuemission.org/who-we-are/locations/ | 3 | 10 | Desktop regression passed; prior content/image flags retained. |
| `who-we-are/contact.html` | https://fortcollinsrescuemission.org/who-we-are/contact-us/ | 5 | 7 | Desktop regression passed; prior content/image flags retained. |
| `who-we-are/faq.html` | https://fortcollinsrescuemission.org/who-we-are/faqs-and-facts/ | 3 | 7 | Desktop regression passed; prior content/image flags retained. |
| `what-we-do.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 4 | 16 | Desktop regression passed; prior content/image flags retained. |
| `what-we-do/how-we-help.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 2 | 12 | Desktop regression passed; prior content/image flags retained. |
| `what-we-do/impact.html` | https://fortcollinsrescuemission.org/what-we-do/our-impact/ | 4 | 7 | Desktop regression passed; prior content/image flags retained. |
| `what-we-do/homelessness-in-denver.html` | https://fortcollinsrescuemission.org/what-we-do/homelessness-in-our-city/ | 4 | 7 | Legacy redirect; cached destination initially showed prior figures, added versioned redirect in final commit. |
| `what-we-do/homelessness-in-northern-colorado.html` | https://fortcollinsrescuemission.org/what-we-do/homelessness-in-our-city/ | 3 | 7 | Dated HUD 2025 stats verified in fresh published page; 2026 totals not available. |
| `get-involved.html` | https://fortcollinsrescuemission.org/get-involved/ | 13 | 22 | Desktop regression passed; prior content/image flags retained. |
| `get-involved/events.html` | https://fortcollinsrescuemission.org/category/events/ | 1 | 7 | Desktop regression passed; prior content/image flags retained. |
| `get-involved/careers.html` | https://fortcollinsrescuemission.org/careers/ | 5 | 9 | Desktop regression passed; prior content/image flags retained. |
| `get-involved/church-partnerships.html` | https://fortcollinsrescuemission.org/get-involved/ | 4 | 8 | Desktop regression passed; prior content/image flags retained. |
| `get-involved/corporate-engagement.html` | https://fortcollinsrescuemission.org/get-involved/ | 3 | 8 | Desktop regression passed; prior content/image flags retained. |
| `get-involved/young-professionals.html` | https://fortcollinsrescuemission.org/get-involved/ | 3 | 8 | Desktop regression passed; prior content/image flags retained. |
| `get-involved/internships.html` | https://fortcollinsrescuemission.org/volunteer/ | 2 | 7 | Desktop regression passed; prior content/image flags retained. |
| `stories.html` | https://fortcollinsrescuemission.org/blog/ | 3 | 14 | Desktop regression passed; prior content/image flags retained. |
| `stories-of-changed-lives.html` | https://fortcollinsrescuemission.org/category/stories-of-changed-lives/ | 2 | 7 | Desktop regression passed; prior content/image flags retained. |
| `videos.html` | https://fortcollinsrescuemission.org/blog/ | 3 | 7 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give.html` | https://fortcollinsrescuemission.org/ways-to-give/ | 5 | 16 | Monthly CTAs point to demo monthly page; static one-time Give uses exact verified FCRM destination. |
| `ways-to-give/monthly-giving.html` | https://fortcollinsrescuemission.org/ways-to-give/give-monthly/ | 5 | 15 | Three corrected runtime and static checkout URLs confirmed. |
| `ways-to-give/manage-monthly.html` | https://fortcollinsrescuemission.org/ways-to-give/give-monthly/poh-member-resources/ | 1 | 7 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give/donate-items.html` | https://fortcollinsrescuemission.org/ways-to-give/give-items/ | 5 | 14 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give/vehicles.html` | https://fortcollinsrescuemission.org/ways-to-give/give-a-vehicle/ | 4 | 9 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give/more-than.html` | https://fortcollinsrescuemission.org/morethan/ | 0 | 7 | Jan 9 open house content and location matched official source. |
| `ways-to-give/fundraise.html` | https://fortcollinsrescuemission.org/fundraise/ | 3 | 7 | Live source retrieval failed; flagged placeholder. |
| `ways-to-give/workplace-giving.html` | https://fortcollinsrescuemission.org/ways-to-give/workplace-giving/ | 3 | 9 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give/donate-stock.html` | https://fortcollinsrescuemission.org/ways-to-give/other-ways-to-give/donate-stock/ | 4 | 8 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give/tax-credit-programs.html` | https://fortcollinsrescuemission.org/ways-to-give/homeless-contribution-tax-credit/ | 3 | 8 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give/ira-gifts.html` | https://fortcollinsrescuemission.org/ways-to-give/other-ways-to-give/ira-gifts/ | 4 | 8 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give/legacy-giving.html` | https://fortcollinsrescuemission.org/legacy-giving/ | 4 | 9 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give/donor-advised-funds.html` | https://fortcollinsrescuemission.org/ways-to-give/other-ways-to-give/donor-advised-funds/ | 4 | 7 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give/cryptocurrency.html` | https://fortcollinsrescuemission.org/ways-to-give/cryptocurrency/ | 3 | 9 | Desktop regression passed; prior content/image flags retained. |
| `ways-to-give/other-ways-to-give.html` | https://fortcollinsrescuemission.org/ways-to-give/ | 2 | 7 | Desktop regression passed; prior content/image flags retained. |
| `strategies/prevention.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 3 | 9 | Desktop regression passed; prior content/image flags retained. |
| `strategies/dignity.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 3 | 9 | Desktop regression passed; prior content/image flags retained. |
| `strategies/recovery.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 5 | 16 | Desktop regression passed; prior content/image flags retained. |
| `strategies/readiness.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 5 | 15 | Desktop regression passed; prior content/image flags retained. |
| `strategies/housing.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 4 | 15 | Desktop regression passed; prior content/image flags retained. |
| `programs/prevention.html` | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 2 | 8 | Desktop regression passed; prior content/image flags retained. |
| `programs/shelter-daytime-services.html` | https://fortcollinsrescuemission.org/get-help/ | 1 | 7 | Desktop regression passed; prior content/image flags retained. |
| `programs/new-life-program.html` | https://fortcollinsrescuemission.org/get-help/ | 5 | 9 | Provisional name and PLRS link verified. |
| `programs/plrs-connection.html` | https://fortcollinsrescuemission.org/get-help/ | 4 | 8 | PLRS link verified. |
| `programs/food-pantry-household-items.html` | https://fortcollinsrescuemission.org/get-help/ | 1 | 7 | Desktop regression passed; prior content/image flags retained. |
| `programs/caps.html` | https://fortcollinsrescuemission.org/get-help/ | 4 | 8 | Desktop regression passed; prior content/image flags retained. |
| `programs/bridge-family-shelter.html` | https://fortcollinsrescuemission.org/get-help/ | 12 | 9 | Legacy redirect to Get Help only; Bridge not offered. |
| `programs/daytime-services.html` | https://fortcollinsrescuemission.org/get-help/ | 1 | 7 | Redirect to combined local shell. |
| `programs/overnight-shelter.html` | https://fortcollinsrescuemission.org/get-help/ | 1 | 7 | Redirect to combined local shell. |
| `who-we-are.html` | https://fortcollinsrescuemission.org/who-we-are/our-mission/ | 2 | 7 | Desktop regression passed; prior content/image flags retained. |
| `who-we-are/development-team.html` | https://fortcollinsrescuemission.org/who-we-are/leadership/ | 3 | 7 | Desktop regression passed; prior content/image flags retained. |
| `who-we-are/faqs-and-facts.html` | https://fortcollinsrescuemission.org/who-we-are/faqs-and-facts/ | 3 | 7 | Desktop regression passed; prior content/image flags retained. |

## Final repository checkpoint

Verified `e7c41a7ea151f1c1b9a1d43cdbc3a12d99df2684` as main with 199 blobs and all 3 final follow-up paths matching; reference footer blob unchanged. Additional metadata audit found three old city references in meta descriptions (mission/vision, careers, shelter/daytime services); localized them, preserving visible layouts. Repeated static link/image/JS audits passed. The approved screenshot remains intentionally unchanged. Final commit and deployment are reported in the handoff.
