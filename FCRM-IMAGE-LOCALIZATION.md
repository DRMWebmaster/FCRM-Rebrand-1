# FCRM image localization — Friday, December 25, 2026 (Mountain time)

## Worklog / verification checkpoint

- Target only: DRMWebmaster/FCRM-Rebrand-1, main. Parent commit verified before work: `ad5d65bdc8d9fb1e92124595eae7b8fd66585fa3`. Parent tree: `2df4d2731fa60453a327c01b292c85aa46bd6f92`. No access to the Denver repo during this phase; no writes to either live site.
- 38 FCRM public source pages/blog articles requested, 37 retrieved; fundraise source not retrievable. Extracted 1,021 image occurrences (duplicates included); 961 FCRM-hosted references and 57 Denver-hosted references. Only FCRM-hosted source imagery was downloaded; no external Denver image or story requests added.
- 76 real FCRM assets (75 raster photos/graphics and one original logo SVG) downloaded, decoded, and stored in assets/fcrm-images; raster images converted to WebP at quality 82, constrained to 1,800 px maximum dimension preserving aspect ratio. One clearly labeled generated red review graphic is included. Some are intentionally retained as candidate assets for QA.
- 280 static image-reference replacements across templates and CSS; 119 explicitly unavailable equivalents use the red review image; another 72 context-based placements are flagged for review (191 combined). Counts include hidden legacy template sections and removed sponsor/role entries, not unique visible slots. Runtime story portrait matching and shared header logo also updated. Original static source assets are retained for baseline traceability, but in-scope page image references were replaced.
- The shared header logo uses the official FCRM SVG, and seven story portraits use FCRM story sources with corresponding localized titles. Removed three legacy scripts fetching Denver WordPress photographs. Farm location clone receives the actual Harvest Farm photo. Added verified local leadership portraits and HRC hero imagery. Event hero uses a prior event photo with a visible review flag. No new individual blog pages.
- Same CSS layout, sizing, object-fit and style-picker controls remain. Only image URLs, related alt text, review warnings and a few previously empty hero/photo slots changed. The shared five-strategy and core-value icons remain design components. The footer screenshot was not changed: Git blob `ad3580873c7d41ea6edb59420265104200c5417c`, SHA-256 `6924b85d392c50f1bfe1c4c4eea9706fa3edc7f2fe2ac67e89d0a3751be20a88` matches the parent tree. Same path used sitewide.
- Checks before commit: Node syntax checks for both updated JS files passed; all 280 static local image paths exist; scan found no Denver-hosted image URLs or placehold.co image URLs in the active HTML/CSS templates, and no Denver WP image-fetch scripts in the updated carousel files. Local Chromium smoke test unavailable: installed wrapper points to missing executable. Published browser QA and mobile review are still required.
- This is an image-pass checkpoint, not a claim that the complete redesign or content QA is finished. Thursday localization is JS-dependent and still has text/links requiring QA. The weekend should inspect rendered visible photo slots, confirm inferred matches, service details, accessibility, responsive crops, navigation and remaining brand references. No donation submitted.

## Page-by-page image checklist

| Demo path | Official source | Static slots replaced | Review flags | Status |
|---|---|---:|---:|---|
| assets/get-involved.css | Shared component / no direct page source | 1 | 0 | Image replacements; verify rendered |
| assets/giving-pages.css | Shared component / no direct page source | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| assets/impact-page.css | Shared component / no direct page source | 1 | 0 | Image replacements; verify rendered |
| assets/navigation.css | Shared component / no direct page source | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| assets/program-pages.css | Shared component / no direct page source | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| assets/strategy-footer.css | Shared component / no direct page source | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| get-help.html | https://fortcollinsrescuemission.org/get-help/ | 8 | 4 | Image replacements; review flagged |
| get-involved/careers.html | https://fortcollinsrescuemission.org/careers/ | 5 | 5 | Image replacements; review flagged |
| get-involved/church-partnerships.html | https://fortcollinsrescuemission.org/get-involved/ | 8 | 8 | Image replacements; review flagged |
| get-involved/corporate-engagement.html | https://fortcollinsrescuemission.org/get-involved/ | 28 | 27 | Image replacements; review flagged |
| get-involved/events.html | https://fortcollinsrescuemission.org/category/events/ | 1 | 1 | Image replacements; review flagged |
| get-involved/internships.html | https://fortcollinsrescuemission.org/volunteer/ | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| get-involved/volunteer.html | https://fortcollinsrescuemission.org/volunteer/ | 12 | 5 | Image replacements; review flagged |
| get-involved/young-professionals.html | https://fortcollinsrescuemission.org/get-involved/ | 15 | 14 | Image replacements; review flagged |
| get-involved.html | https://fortcollinsrescuemission.org/get-involved/ | 8 | 6 | Image replacements; review flagged |
| index.html | https://fortcollinsrescuemission.org/ | 13 | 4 | Image replacements; review flagged |
| programs/bridge-family-shelter.html | https://fortcollinsrescuemission.org/get-help/ | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| programs/caps.html | https://fortcollinsrescuemission.org/get-help/ | 3 | 2 | Image replacements; review flagged |
| programs/daytime-services.html | Shared component / no direct page source | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| programs/food-pantry-household-items.html | https://fortcollinsrescuemission.org/get-help/ | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| programs/new-life-program.html | https://fortcollinsrescuemission.org/get-help/ | 4 | 4 | Image replacements; review flagged |
| programs/overnight-shelter.html | Shared component / no direct page source | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| programs/plrs-connection.html | https://fortcollinsrescuemission.org/get-help/ | 3 | 2 | Image replacements; review flagged |
| programs/prevention.html | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| programs/shelter-daytime-services.html | https://fortcollinsrescuemission.org/get-help/ | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| stories-of-changed-lives.html | https://fortcollinsrescuemission.org/category/stories-of-changed-lives/ | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| stories.html | https://fortcollinsrescuemission.org/blog/ | 11 | 4 | Image replacements; review flagged |
| strategies/dignity.html | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 8 | 7 | Image replacements; review flagged |
| strategies/housing.html | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 8 | 7 | Image replacements; review flagged |
| strategies/prevention.html | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 5 | 4 | Image replacements; review flagged |
| strategies/readiness.html | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 5 | 4 | Image replacements; review flagged |
| strategies/recovery.html | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 12 | 11 | Image replacements; review flagged |
| videos.html | https://fortcollinsrescuemission.org/blog/ | 1 | 1 | Image replacements; review flagged |
| ways-to-give/cryptocurrency.html | https://fortcollinsrescuemission.org/ways-to-give/cryptocurrency/ | 1 | 0 | Image replacements; verify rendered |
| ways-to-give/donate-items.html | https://fortcollinsrescuemission.org/ways-to-give/give-items/ | 7 | 1 | Image replacements; review flagged |
| ways-to-give/donate-stock.html | https://fortcollinsrescuemission.org/ways-to-give/other-ways-to-give/donate-stock/ | 5 | 4 | Image replacements; review flagged |
| ways-to-give/donor-advised-funds.html | https://fortcollinsrescuemission.org/ways-to-give/other-ways-to-give/donor-advised-funds/ | 2 | 2 | Image replacements; review flagged |
| ways-to-give/fundraise.html | https://fortcollinsrescuemission.org/fundraise/ | 1 | 1 | Image replacements; review flagged |
| ways-to-give/ira-gifts.html | https://fortcollinsrescuemission.org/ways-to-give/other-ways-to-give/ira-gifts/ | 2 | 1 | Image replacements; review flagged |
| ways-to-give/legacy-giving.html | https://fortcollinsrescuemission.org/legacy-giving/ | 2 | 1 | Image replacements; review flagged |
| ways-to-give/monthly-giving.html | https://fortcollinsrescuemission.org/ways-to-give/give-monthly/ | 3 | 1 | Image replacements; review flagged |
| ways-to-give/more-than.html | https://fortcollinsrescuemission.org/morethan/ | 1 | 0 | Image replacements; verify rendered |
| ways-to-give/other-ways-to-give.html | https://fortcollinsrescuemission.org/ways-to-give/ | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| ways-to-give/tax-credit-programs.html | https://fortcollinsrescuemission.org/ways-to-give/homeless-contribution-tax-credit/ | 1 | 0 | Image replacements; verify rendered |
| ways-to-give/vehicles.html | https://fortcollinsrescuemission.org/ways-to-give/give-a-vehicle/ | 2 | 1 | Image replacements; review flagged |
| ways-to-give/workplace-giving.html | https://fortcollinsrescuemission.org/ways-to-give/workplace-giving/ | 1 | 0 | Image replacements; verify rendered |
| ways-to-give.html | https://fortcollinsrescuemission.org/ways-to-give/ | 10 | 2 | Image replacements; review flagged |
| website-design-standards.html | Shared component / no direct page source | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| what-we-do/homelessness-in-denver.html | https://fortcollinsrescuemission.org/what-we-do/homelessness-in-our-city/ | 18 | 15 | Image replacements; review flagged |
| what-we-do/how-we-help.html | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| what-we-do/impact.html | https://fortcollinsrescuemission.org/what-we-do/our-impact/ | 2 | 1 | Image replacements; review flagged |
| what-we-do.html | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | 8 | 5 | Image replacements; review flagged |
| who-we-are/contact.html | https://fortcollinsrescuemission.org/who-we-are/contact-us/ | 8 | 8 | Image replacements; review flagged |
| who-we-are/development-team.html | https://fortcollinsrescuemission.org/who-we-are/leadership/ | 15 | 15 | Image replacements; review flagged |
| who-we-are/faq.html | https://fortcollinsrescuemission.org/who-we-are/faqs-and-facts/ | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| who-we-are/faqs-and-facts.html | https://fortcollinsrescuemission.org/who-we-are/faqs-and-facts/ | 0 | 0 | No static photo changes; shared logo/footer and runtime where applicable |
| who-we-are/financial-accountability.html | https://fortcollinsrescuemission.org/who-we-are/financial-accountability/ | 3 | 0 | Image replacements; verify rendered |
| who-we-are/history.html | https://fortcollinsrescuemission.org/who-we-are/our-history/ | 2 | 2 | Image replacements; review flagged |
| who-we-are/leadership.html | https://fortcollinsrescuemission.org/who-we-are/leadership/ | 14 | 4 | Image replacements; review flagged |
| who-we-are/locations.html | https://fortcollinsrescuemission.org/who-we-are/locations/ | 5 | 3 | Image replacements; review flagged |
| who-we-are/mission-vision.html | https://fortcollinsrescuemission.org/who-we-are/our-mission/ | 6 | 4 | Image replacements; review flagged |
| who-we-are.html | https://fortcollinsrescuemission.org/who-we-are/our-mission/ | 1 | 0 | Image replacements; verify rendered |

## Source asset inventory

| Asset | Origin / source page | Source image URL | Dimensions | Status |
|---|---|---|---|---|
| logo | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/08/FCRM_logo.svg | SVG | Local decoded source |
| home-joe | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/03/2603_FCRM_Homepage_Joe.webp | [800, 800] | Local decoded source |
| home-eddie | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/03/2603_FCRM_Homepage_Eddie.webp | [800, 800] | Local decoded source |
| home-dan | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/03/2603_FCRM_Homepage_Dan.webp | [800, 800] | Local decoded source |
| story-wayne | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/10/2611_FCRM_CLN_featured.jpg | [750, 600] | Local decoded source |
| story-russ | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/11/Russ-Spicer-Feature.webp | [750, 600] | Local decoded source |
| story-ceo | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/02/2603_Dennis_Headshot_Feature.webp | [750, 600] | Local decoded source |
| story-paula | https://fortcollinsrescuemission.org/a-place-at-the-table/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/10/paula-Stearns_Feature.webp | [750, 600] | Local decoded source |
| home-meals | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/03/2603_FCRM_Meals_v3.webp | [800, 1180] | Local decoded source |
| home-recovery | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/03/2603_FCRM_Recovery.webp | [800, 1180] | Local decoded source |
| home-prevention | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/03/2603_FCRM_Home-Prevention.webp | [800, 1180] | Local decoded source |
| home-volunteer | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/03/2603_FCRM_Homepage_Volunteer-750x600.webp | [750, 600] | Local decoded source |
| home-giving | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/04/home-4-750x600.webp | [750, 600] | Local decoded source |
| home-car | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/03/2603_FCRM_Homepage_Car-Donation-750x600.webp | [750, 600] | Local decoded source |
| home-banner | https://fortcollinsrescuemission.org/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/12/261123-DB-FCRM-Christmas-Website-Hero-Desktop-Image-v3.webp | [1800, 844] | Local decoded source |
| help-hero | https://fortcollinsrescuemission.org/get-help/ | https://fortcollinsrescuemission.org/wp-content/uploads/2025/12/2512_Impact-Report_CD_2213_Edit_2.webp | [1500, 1000] | Local decoded source |
| help-photo | https://fortcollinsrescuemission.org/get-help/ | https://fortcollinsrescuemission.org/wp-content/uploads/2025/08/get-help-12.webp | [100, 100] | Local decoded source |
| help-recovery | https://fortcollinsrescuemission.org/get-help/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/08/get-help-11.webp | [800, 800] | Local decoded source |
| help-recovery2 | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/04/QT5A2490.webp | [800, 800] | Local decoded source |
| services | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | https://fortcollinsrescuemission.org/wp-content/uploads/2021/07/how-we-help-18.webp | [1800, 808] | Local decoded source |
| recovery | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/08/how-we-help-15.webp | [1800, 808] | Local decoded source |
| prevention | https://fortcollinsrescuemission.org/what-we-do/how-we-help/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/03/2603_FCRM_How-We-Help_Prevention-scaled.webp | [1800, 808] | Local decoded source |
| involved-hero | https://fortcollinsrescuemission.org/get-involved/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/08/get-involved-12.webp | [1600, 948] | Local decoded source |
| involved-volunteer | https://fortcollinsrescuemission.org/get-involved/ | https://fortcollinsrescuemission.org/wp-content/uploads/2021/05/2105_FCRM_Get-Involved_Volunteer.webp | [740, 740] | Local decoded source |
| involved-careers | https://fortcollinsrescuemission.org/get-involved/ | https://fortcollinsrescuemission.org/wp-content/uploads/2021/05/2102_Interns_02.webp | [800, 800] | Local decoded source |
| career-hero | https://fortcollinsrescuemission.org/careers/ | https://fortcollinsrescuemission.org/wp-content/uploads/2020/07/careers-4.webp | [1500, 1000] | Local decoded source |
| volunteer-hero | https://fortcollinsrescuemission.org/volunteer/ | https://fortcollinsrescuemission.org/wp-content/uploads/2024/08/volunteer-13.webp | [1500, 1000] | Local decoded source |
| volunteer-meals | https://fortcollinsrescuemission.org/volunteer/ | https://fortcollinsrescuemission.org/wp-content/uploads/2021/07/volunteer-6.webp | [800, 800] | Local decoded source |
| volunteer-hrc | https://fortcollinsrescuemission.org/morethan/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/11/2611_FCRM_Construction-Update_03.webp | [1800, 1013] | Local decoded source |
| volunteer-spiritual | https://fortcollinsrescuemission.org/volunteer/ | https://fortcollinsrescuemission.org/wp-content/uploads/2025/08/volunteer-14.webp | [800, 800] | Local decoded source |
| volunteer-admin | https://fortcollinsrescuemission.org/volunteer/ | https://fortcollinsrescuemission.org/wp-content/uploads/2025/08/volunteer-15.webp | [800, 800] | Local decoded source |
| volunteer-education | https://fortcollinsrescuemission.org/volunteer/ | https://fortcollinsrescuemission.org/wp-content/uploads/2025/08/volunteer-16.webp | [800, 800] | Local decoded source |
| volunteer-vocational | https://fortcollinsrescuemission.org/volunteer/ | https://fortcollinsrescuemission.org/wp-content/uploads/2025/08/volunteer-17.webp | [800, 800] | Local decoded source |
| volunteer-court | https://fortcollinsrescuemission.org/volunteer/ | https://fortcollinsrescuemission.org/wp-content/uploads/2022/07/volunteer-8.webp | [800, 800] | Local decoded source |
| volunteer-sorting | https://fortcollinsrescuemission.org/volunteer/ | https://fortcollinsrescuemission.org/wp-content/uploads/2022/01/volunteer.webp | [800, 800] | Local decoded source |
| giving-hero | https://fortcollinsrescuemission.org/ways-to-give/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/05/ways-to-give-12.webp | [1800, 1067] | Local decoded source |
| giving-items | https://fortcollinsrescuemission.org/ways-to-give/give-items/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/01/2601_FCRM_Give-Items_hero.webp | [1500, 1000] | Local decoded source |
| giving-monthly | https://fortcollinsrescuemission.org/ways-to-give/give-monthly/ | https://fortcollinsrescuemission.org/wp-content/uploads/2021/08/ways-to-give-27.webp | [1500, 1000] | Local decoded source |
| giving-stock | https://fortcollinsrescuemission.org/ways-to-give/other-ways-to-give/donate-stock/ | https://fortcollinsrescuemission.org/wp-content/uploads/2024/10/donate-stock-3.webp | [1500, 1000] | Local decoded source |
| giving-vehicle | https://fortcollinsrescuemission.org/ways-to-give/give-a-vehicle/ | https://fortcollinsrescuemission.org/wp-content/uploads/2020/09/give-a-vehicle-5.webp | [1500, 1000] | Local decoded source |
| giving-workplace | https://fortcollinsrescuemission.org/ways-to-give/workplace-giving/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/05/workplace-giving-2.webp | [1800, 1200] | Local decoded source |
| giving-legacy | https://fortcollinsrescuemission.org/legacy-giving/ | https://fortcollinsrescuemission.org/wp-content/uploads/2023/08/legacy-giving-141.webp | [1500, 1000] | Local decoded source |
| giving-crypto | https://fortcollinsrescuemission.org/ways-to-give/cryptocurrency/ | https://fortcollinsrescuemission.org/wp-content/uploads/2021/09/ways-to-give-28.webp | [1500, 1000] | Local decoded source |
| giving-monthly-update | https://fortcollinsrescuemission.org/ways-to-give/give-monthly/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/05/POH_Know-the-Difference_LP_9B9A1150.webp | [800, 500] | Local decoded source |
| food | https://fortcollinsrescuemission.org/ways-to-give/give-items/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/05/1904_Non-perishable-food.webp | [300, 300] | Local decoded source |
| clothes | https://fortcollinsrescuemission.org/ways-to-give/give-items/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/05/1904_Clothing.webp | [319, 300] | Local decoded source |
| household | https://fortcollinsrescuemission.org/ways-to-give/give-items/ | https://fortcollinsrescuemission.org/wp-content/uploads/2022/10/give-items-4.webp | [111, 80] | Local decoded source |
| hygiene | https://fortcollinsrescuemission.org/ways-to-give/give-items/ | https://fortcollinsrescuemission.org/wp-content/uploads/2020/10/1904_Hygiene-Items-3.webp | [70, 80] | Local decoded source |
| vehicle | https://fortcollinsrescuemission.org/ways-to-give/give-items/ | https://fortcollinsrescuemission.org/wp-content/uploads/2020/10/1904_Donate-Items_Vehicle-Donations-3-1.webp | [78, 80] | Local decoded source |
| drop-off | https://fortcollinsrescuemission.org/ways-to-give/give-items/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/05/1904_Donate-Items_Drop-Off-Donations.webp | [341, 300] | Local decoded source |
| stock1 | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| stock2 | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| stock3 | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| stock4 | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| daf | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| daf-chart | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| legacy-history | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| impact-hero | https://fortcollinsrescuemission.org/what-we-do/our-impact/ | https://fortcollinsrescuemission.org/wp-content/uploads/2021/07/our-impact-2.webp | [1500, 1000] | Local decoded source |
| impact-case | https://fortcollinsrescuemission.org/what-we-do/our-impact/ | https://fortcollinsrescuemission.org/wp-content/uploads/2025/01/2501_Annual-Report_CD_0560.webp | [800, 800] | Local decoded source |
| impact-employment | https://fortcollinsrescuemission.org/what-we-do/our-impact/ | https://fortcollinsrescuemission.org/wp-content/uploads/2025/01/2501_Annual-Report_CD_0881.webp | [800, 800] | Local decoded source |
| homeless-hero | https://fortcollinsrescuemission.org/what-we-do/homelessness-in-our-city/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/04/what-we-do-2.webp | [1800, 1067] | Local decoded source |
| mission-hero | https://fortcollinsrescuemission.org/who-we-are/our-mission/ | https://fortcollinsrescuemission.org/wp-content/uploads/2024/10/our-mission-2.webp | [1500, 1000] | Local decoded source |
| mission-community | https://fortcollinsrescuemission.org/who-we-are/our-mission/ | https://fortcollinsrescuemission.org/wp-content/uploads/2024/04/Rodney-Tommy-Abel_2310-CLN_CD_3124_Edit.webp | [700, 600] | Local decoded source |
| financial-hero | https://fortcollinsrescuemission.org/who-we-are/financial-accountability/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/04/the-greatest-gift-a-caring-community-2.webp | [1500, 1000] | Local decoded source |
| jefferson | https://fortcollinsrescuemission.org/careers/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/05/FCRM_web.webp | [960, 400] | Local decoded source |
| farm | https://fortcollinsrescuemission.org/careers/ | https://fortcollinsrescuemission.org/wp-content/uploads/2019/05/HarvestFarm_web.webp | [960, 400] | Local decoded source |
| hrc-render | https://fortcollinsrescuemission.org/who-we-are/locations/ | https://fortcollinsrescuemission.org/wp-content/uploads/2025/01/more-than-12-1024x576.webp | [1024, 576] | Local decoded source |
| hrc-photo | https://fortcollinsrescuemission.org/morethan/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/11/2611_FCRM_Construction-Update_03-1024x576.webp | [1024, 576] | Local decoded source |
| hrc-open | https://fortcollinsrescuemission.org/morethan/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/12/2612_FCRM_HRC_Open_House_Title.webp | [676, 223] | Local decoded source |
| leader-seth | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2023/08/leadership-14.webp | [750, 600] | Local decoded source |
| leader-paula | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2022/05/leadership-10-750x600.webp | [750, 600] | Local decoded source |
| leader-mary | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2023/08/leadership-12.webp | [750, 600] | Local decoded source |
| leader-dennis | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2024/02/Dennis-Van-Kampen_web.webp | [750, 600] | Local decoded source |
| leader-tracy | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2021/11/leadership-9-750x600.webp | [750, 600] | Local decoded source |
| leader-tom | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/05/Tom-2605_DRM_Leadership_Dobbins_WEB.webp | [750, 600] | Local decoded source |
| leader-joe | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/05/2605_DRM_Leadership_Joe-Fortna_WEB.webp | [750, 600] | Local decoded source |
| leader-ashley | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2023/11/leadership-15.webp | [750, 600] | Local decoded source |
| leader-brad | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2023/07/leadership-13.webp | [750, 600] | Local decoded source |
| leader-sean | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2025/03/leadership-24.webp | [750, 600] | Local decoded source |
| leader-rene | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2024/11/leadership-21.webp | [750, 600] | Local decoded source |
| leader-micaiah | https://fortcollinsrescuemission.org/who-we-are/leadership/ | https://fortcollinsrescuemission.org/wp-content/uploads/2024/11/leadership-22.webp | [750, 600] | Local decoded source |
| event | https://fortcollinsrescuemission.org/blog/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/10/2610_DRM_COAB_Blog_featured.webp | [750, 600] | Local decoded source |
| story-prevention | https://fortcollinsrescuemission.org/category/stories-of-changed-lives/ | https://fortcollinsrescuemission.org/wp-content/uploads/2026/04/FCRM_CLN_Blog-Feature_May_26-750x600.jpg | [750, 600] | Local decoded source |
| contact-donations | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| contact-items | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| contact-monthly | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| contact-account | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| contact-volunteer | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| contact-info | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| contact-help | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| contact-action | — | — | — | Unavailable: source hosted outside FCRM; do not fetch Denver |
| review-required | — | — | [1200, 800] | Generated red review graphic; not a photograph |

## Placement decision log

Each prior URL below is historical audit material, not a live dependency. “Review” means either an inferred placement of a real FCRM asset or a neutral red warning graphic where a specific photo/logo/illustration was unavailable. Existing sponsor logos, unverified biographies, charts, legacy facility imagery and guide graphics are deliberately not represented as genuine local images. The applicable local page is listed above.

| Demo path | Legacy slot / reference | New asset | Review? |
|---|---|---|---|
| assets/get-involved.css | https://denverrescuemission.org/wp-content/uploads/2025/12/2512_DRM_Home_Impact-Stats_bg_03.webp | impact-hero | No |
| assets/impact-page.css | ../assets/impact-hero.webp | impact-hero | No |
| get-help.html | assets/get-help-hero.webp | help-hero | No |
| get-help.html | https://denverrescuemission.org/wp-content/uploads/2021/12/lawrence-street-community-center-3-1024x427.webp | farm | Yes |
| get-help.html | https://denverrescuemission.org/wp-content/uploads/2024/08/volunteer-60.webp | home-volunteer | No |
| get-help.html | https://denverrescuemission.org/wp-content/uploads/2019/05/ministry-outreach-center-2-1024x427.webp | help-photo | Yes |
| get-help.html | https://denverrescuemission.org/wp-content/uploads/2026/04/2605_DRM_CLN_05.webp | prevention | No |
| get-help.html | https://denverrescuemission.org/wp-content/uploads/2025/09/2509_The-Crossing-Exterior_CD_0615_Edit.webp | hrc-photo | Yes |
| get-help.html | https://denverrescuemission.org/wp-content/uploads/2026/08/2609_DRM_CLN_Vince_CD_0110.webp | home-recovery | No |
| get-help.html | https://denverrescuemission.org/wp-content/uploads/2026/03/2603_DRM_Get-Help_Service-Guide_preview.webp | review-required | Yes |
| get-involved/careers.html | https://denverrescuemission.org/wp-content/uploads/2024/09/careers-11-1024x576.webp | review-required | Yes |
| get-involved/careers.html | https://denverrescuemission.org/wp-content/uploads/2024/09/careers-15-1024x576.webp | review-required | Yes |
| get-involved/careers.html | https://denverrescuemission.org/wp-content/uploads/2024/09/careers-13-1024x576.webp | review-required | Yes |
| get-involved/careers.html | https://denverrescuemission.org/wp-content/uploads/2024/09/careers-12-1024x576.webp | review-required | Yes |
| get-involved/careers.html | https://denverrescuemission.org/wp-content/uploads/2024/09/careers-16-1024x576.webp | review-required | Yes |
| get-involved/church-partnerships.html | ../assets/church-partnerships-hero.webp | involved-hero | Yes |
| get-involved/church-partnerships.html | https://denverrescuemission.org/wp-content/uploads/2024/01/church-engagement-6.webp | review-required | Yes |
| get-involved/church-partnerships.html | https://denverrescuemission.org/wp-content/uploads/2024/01/church-engagement-6.webp | review-required | Yes |
| get-involved/church-partnerships.html | https://denverrescuemission.org/wp-content/uploads/2024/01/2401_DRM_Church-Engagement_featured_b.webp | review-required | Yes |
| get-involved/church-partnerships.html | https://denverrescuemission.org/wp-content/uploads/2024/01/2401_DRM_All-Staff_CCA_Engage-Mercifully.webp | review-required | Yes |
| get-involved/church-partnerships.html | https://denverrescuemission.org/wp-content/uploads/2024/01/2401_DRM_All-Staff_CCA_Work-Holistically.webp | review-required | Yes |
| get-involved/church-partnerships.html | https://denverrescuemission.org/wp-content/uploads/2024/01/2401_DRM_All-Staff_CCA_Speak-Truthfully.webp | review-required | Yes |
| get-involved/church-partnerships.html | https://denverrescuemission.org/wp-content/uploads/2024/01/2401_DRM_All-Staff_CCA_Believe-Miracles.webp | review-required | Yes |
| get-involved/corporate-engagement.html | ../assets/corporate-engagement-hero.webp | involved-hero | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2025/12/2512_Impact_Report_CD_0918.webp | home-meals | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2025/12/2512_Impact-Report_CD_0302.webp | involved-careers | No |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/01/Mariner-Wealth_TBIB-Packing-2025_DSC7402-scaled.webp | volunteer-sorting | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/01/Hope-in-Full-Bloom-2025_DSC4892-scaled.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/01/Golf-Tournament-2025_DSC6376-scaled.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/01/TBIB-2024_CD_0885-scaled.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/01/Christmas-Banquet-2024_LSCC_CD_0016-scaled.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/01/Housewarming-Box-Collection-2024_MOC_CD_0527-768x768.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/03/2603_DRM_Corporate_Host-Drive.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/03/2603_DRM_Corporate_Awarenes-Edu.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/01/bpx-TBIB-Packing_MOC_CD_0986.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2021/12/2112_Pinnacle-Steel_Corporate-Sponsor_logo-300x150.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/02/2602_DRM_Corporate_Oceanview_logo-300x150.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2025/09/BOY-Logo-.png | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2025/01/corporate-engagement-5.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2024/01/2401_Coporate-Donors_First-Interstate-Bank.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/10/2611_DRM_Corporate_Griffis-Residential.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2025/08/2508_google-fiber_logo.png | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2025/08/2508_Kroenke_corporate-sponsor_logo-edited.png | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2025/09/2509_Lombardi_Logo.png | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2023/01/2301_Pine-Tree-Foundation_Corporate-Donor_logo.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2020/10/2011_Turkey-Drive_Roaster_PRG.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2024/01/corporate-engagement-4.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2025/09/2509_Seattle-Fish_Logo.png | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/10/2611_DRM_Corporate_ServPro.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2026/05/2605_DRM_Corporate_logo_Turner-Morris-Roofing.webp | review-required | Yes |
| get-involved/corporate-engagement.html | https://denverrescuemission.org/wp-content/uploads/2020/03/2003_Corporate-Sponsors_Venture.webp | review-required | Yes |
| get-involved/events.html | plain hero | event | Yes |
| get-involved/volunteer.html | ../assets/volunteer-hero.webp | volunteer-hero | No |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2021/03/volunteer-22.webp | volunteer-meals | No |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2021/03/volunteer-26.webp | volunteer-hrc | Yes |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2021/03/volunteer-27.webp | review-required | Yes |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2021/03/volunteer-18.webp | volunteer-admin | No |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2021/03/volunteer-19.webp | volunteer-court | No |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2021/03/volunteer-31.webp | volunteer-education | No |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2023/10/volunteer-58.webp | review-required | Yes |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2021/03/volunteer-24.webp | volunteer-spiritual | No |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2021/03/volunteer-25.webp | volunteer-vocational | No |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2026/01/Mariner-Wealth_TBIB-Packing-2025_DSC7402-scaled.webp | volunteer-sorting | Yes |
| get-involved/volunteer.html | https://denverrescuemission.org/wp-content/uploads/2019/05/get-involved-3.webp | involved-volunteer | Yes |
| get-involved/young-professionals.html | ../assets/young-professionals-hero.webp | involved-hero | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2021/05/2105_Get-involved_YP-01.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2020/04/2004_Volunteer-Appreciation-Week_TAELOR-LITTLE.webp | involved-volunteer | No |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2026/03/Ryan-Brost_WEB.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2024/10/Mariah-Chere.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2026/03/Mike-DeHaan_WEB.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2024/10/Kori-Eckert_WEB.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2026/03/Lauren-Knobbe_WEB.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2024/10/Rachel-Langholz_WEB.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2026/03/Milana-Morozova_WEB_2.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2024/09/Mauri-Resseguie_CD_0268_WEB.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2026/03/Nick-Sammons_WEB.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2026/03/Emily-Staples_WEB.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2024/10/Nicole-Walters_WEB.webp | review-required | Yes |
| get-involved/young-professionals.html | https://denverrescuemission.org/wp-content/uploads/2021/05/2105_Get-involved_YP-01.webp | review-required | Yes |
| get-involved.html | https://denverrescuemission.org/wp-content/uploads/2025/12/2512_Impact_Report_CD_0918.webp | home-meals | Yes |
| get-involved.html | https://denverrescuemission.org/wp-content/uploads/2020/04/2004_Volunteer-Appreciation-Week_TAELOR-LITTLE.webp | involved-volunteer | No |
| get-involved.html | https://denverrescuemission.org/wp-content/uploads/2019/05/get-involved-3.webp | involved-volunteer | Yes |
| get-involved.html | https://denverrescuemission.org/wp-content/uploads/2021/05/2105_Get-involved_YP-01.webp | review-required | Yes |
| get-involved.html | https://denverrescuemission.org/wp-content/uploads/2026/01/Mariner-Wealth_TBIB-Packing-2025_DSC7402-scaled.webp | volunteer-sorting | Yes |
| get-involved.html | https://denverrescuemission.org/wp-content/uploads/2024/01/church-engagement-6.webp | review-required | Yes |
| get-involved.html | https://denverrescuemission.org/wp-content/uploads/2025/12/2512_Impact-Report_CD_0302.webp | involved-careers | No |
| get-involved.html | https://denverrescuemission.org/wp-content/uploads/2019/05/get-involved-5.webp | home-recovery | Yes |
| index.html | assets/DRM_logo.svg | logo | No |
| index.html | assets/2610_DRM_Rebranding_Hero_01.webp | home-banner | No |
| index.html | https://denverrescuemission.org/wp-content/uploads/2026/09/260921-DB-DRM-Cardboard-Testimony-Website-Hero-Image-Desktop-v2.webp | home-joe | Yes |
| index.html | https://denverrescuemission.org/wp-content/uploads/2026/05/2606_DRM_CLN_DSC4643.webp | home-meals | Yes |
| index.html | https://denverrescuemission.org/wp-content/uploads/2026/07/Baker-Family_Prevention_DSC4167-copy-1.webp | home-prevention | No |
| index.html | https://denverrescuemission.org/wp-content/uploads/2025/06/how-we-help-15.webp | home-meals | No |
| index.html | https://denverrescuemission.org/wp-content/uploads/2026/08/2609_DRM_CLN_Vince_CD_0110.webp | home-recovery | No |
| index.html | https://denverrescuemission.org/wp-content/uploads/2024/10/2410_James_The-Crossing_CD_0195_Edit.webp | help-recovery2 | Yes |
| index.html | https://denverrescuemission.org/wp-content/uploads/2026/07/2608_DRM_CLN_DSC7462_Edit.webp | home-joe | Yes |
| index.html | https://denverrescuemission.org/wp-content/uploads/2024/08/volunteer-60.webp | home-volunteer | No |
| index.html | https://denverrescuemission.org/wp-content/uploads/2026/07/20250730_db_denver-rescue-mission_2289-copy.webp | home-giving | No |
| index.html | https://denverrescuemission.org/wp-content/uploads/2023/10/2310_MOC_5330_Edit.webp | drop-off | No |
| index.html | https://denverrescuemission.org/wp-content/uploads/2025/12/2512_DRM_Home_Impact-Stats_bg_03.webp | impact-hero | No |
| programs/caps.html | embedded DRM logo | logo | No |
| programs/caps.html | https://placehold.co/960x980/666666/FFFFFF.png?text=CAPs | review-required | Yes |
| programs/caps.html | https://placehold.co/1100x900/666666/FFFFFF.png?text=Approved%20Mission%20Photo | review-required | Yes |
| programs/new-life-program.html | https://denverrescuemission.org/wp-content/uploads/2022/08/2209_DRM-CLN_blog_01.webp | help-recovery2 | Yes |
| programs/new-life-program.html | https://denverrescuemission.org/wp-content/uploads/2024/10/2410_James_The-Crossing_CD_0195_Edit.webp | help-recovery2 | Yes |
| programs/new-life-program.html | https://denverrescuemission.org/wp-content/uploads/2025/09/2509_The-Crossing-Exterior_CD_0615_Edit.webp | hrc-photo | Yes |
| programs/new-life-program.html | https://denverrescuemission.org/wp-content/uploads/2026/09/DRM_Oct-Blog_Abel-Colfax-Marathon.webp | review-required | Yes |
| programs/plrs-connection.html | embedded DRM logo | logo | No |
| programs/plrs-connection.html | https://placehold.co/960x980/666666/FFFFFF.png?text=PLRS%20Connection | review-required | Yes |
| programs/plrs-connection.html | https://placehold.co/1100x900/666666/FFFFFF.png?text=Approved%20Mission%20Photo | review-required | Yes |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/06/2607_DRM_CLN_CD_DSC6393.webp | home-joe | No |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/09/DRM_Oct-Blog_Abel-Colfax-Marathon.webp | home-eddie | No |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/07/2608_DRM_CLN_DSC7399.webp | home-dan | No |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/05/2606_DRM_CLN_DSC4643.webp | story-wayne | No |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/08/2609_DRM_CLN_Vince_CD_0110.webp | story-russ | No |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/04/2605_DRM_CLN_05.webp | story-ceo | No |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/03/2604_DRM_CLN_DSC2514_v2.png | story-paula | No |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/10/2611_Thanksgiving-Banquet-at-The-Crossing_2025_DSC8369.webp | review-required | Yes |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/11/2612_Bridge-Holiday-Party-2025_DSC9258.webp | review-required | Yes |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/11/2612_DRM_CLN_MIMW_Jacob.webp | review-required | Yes |
| stories.html | https://denverrescuemission.org/wp-content/uploads/2026/10/2611_DRM_CLN_MIMW.webp | review-required | Yes |
| strategies/dignity.html | embedded DRM logo | logo | No |
| strategies/dignity.html | https://placehold.co/1700x1122/666666/FFFFFF.png?text=MISSION%20PHOTO | home-meals | Yes |
| strategies/dignity.html | https://placehold.co/1300x858/666666/FFFFFF.png?text=MISSION%20PHOTO | home-meals | Yes |
| strategies/dignity.html | https://placehold.co/1300x858/666666/FFFFFF.png?text=MISSION%20PHOTO | home-meals | Yes |
| strategies/dignity.html | https://placehold.co/1900x1254/666666/FFFFFF.png?text=MISSION%20PHOTO | home-meals | Yes |
| strategies/dignity.html | https://placehold.co/1600x1056/666666/FFFFFF.png?text=MISSION%20PHOTO | home-meals | Yes |
| strategies/dignity.html | https://placehold.co/1500x990/666666/FFFFFF.png?text=MISSION%20PHOTO | home-meals | Yes |
| strategies/dignity.html | https://placehold.co/1400x924/666666/FFFFFF.png?text=MISSION%20PHOTO | home-meals | Yes |
| strategies/housing.html | embedded DRM logo | logo | No |
| strategies/housing.html | https://placehold.co/1000x1120/666666/FFFFFF.png?text=APPROVED%20HOUSING%20PHOTO | home-joe | Yes |
| strategies/housing.html | https://placehold.co/1800x1188/666666/FFFFFF.png?text=MISSION%20PHOTO | home-joe | Yes |
| strategies/housing.html | https://placehold.co/1400x924/666666/FFFFFF.png?text=MISSION%20PHOTO | home-joe | Yes |
| strategies/housing.html | https://placehold.co/1800x1188/666666/FFFFFF.png?text=MISSION%20PHOTO | home-joe | Yes |
| strategies/housing.html | https://placehold.co/1200x792/666666/FFFFFF.png?text=MISSION%20PHOTO | home-joe | Yes |
| strategies/housing.html | https://placehold.co/1300x858/666666/FFFFFF.png?text=MISSION%20PHOTO | home-joe | Yes |
| strategies/housing.html | https://placehold.co/1400x924/666666/FFFFFF.png?text=MISSION%20PHOTO | home-joe | Yes |
| strategies/prevention.html | embedded DRM logo | logo | No |
| strategies/prevention.html | https://placehold.co/1700x1122/666666/FFFFFF.png?text=MISSION%20PHOTO | prevention | Yes |
| strategies/prevention.html | https://placehold.co/1300x858/666666/FFFFFF.png?text=MISSION%20PHOTO | prevention | Yes |
| strategies/prevention.html | https://placehold.co/1300x858/666666/FFFFFF.png?text=MISSION%20PHOTO | prevention | Yes |
| strategies/prevention.html | https://placehold.co/1400x924/666666/FFFFFF.png?text=MISSION%20PHOTO | prevention | Yes |
| strategies/readiness.html | embedded DRM logo | logo | No |
| strategies/readiness.html | https://placehold.co/1000x1080/666666/FFFFFF.png?text=READINESS%20PROGRAM%20PHOTO | help-recovery2 | Yes |
| strategies/readiness.html | https://placehold.co/1800x1188/666666/FFFFFF.png?text=MISSION%20PHOTO | help-recovery2 | Yes |
| strategies/readiness.html | https://placehold.co/1400x924/666666/FFFFFF.png?text=MISSION%20PHOTO | help-recovery2 | Yes |
| strategies/readiness.html | https://placehold.co/1400x924/666666/FFFFFF.png?text=MISSION%20PHOTO | help-recovery2 | Yes |
| strategies/recovery.html | embedded DRM logo | logo | No |
| strategies/recovery.html | https://placehold.co/950x1050/666666/FFFFFF.png?text=RECOVERY%20PORTRAIT | review-required | Yes |
| strategies/recovery.html | https://placehold.co/1000x900/666666/FFFFFF.png?text=PROGRAM%20AND%20COMMUNITY%20IMAGE | recovery | Yes |
| strategies/recovery.html | https://placehold.co/1700x1122/666666/FFFFFF.png?text=MISSION%20PHOTO | recovery | Yes |
| strategies/recovery.html | https://placehold.co/1300x858/666666/FFFFFF.png?text=MISSION%20PHOTO | recovery | Yes |
| strategies/recovery.html | https://placehold.co/1300x858/666666/FFFFFF.png?text=MISSION%20PHOTO | recovery | Yes |
| strategies/recovery.html | https://placehold.co/1900x1254/666666/FFFFFF.png?text=MISSION%20PHOTO | recovery | Yes |
| strategies/recovery.html | https://placehold.co/1600x1056/666666/FFFFFF.png?text=MISSION%20PHOTO | recovery | Yes |
| strategies/recovery.html | https://placehold.co/1500x990/666666/FFFFFF.png?text=MISSION%20PHOTO | recovery | Yes |
| strategies/recovery.html | https://placehold.co/1600x950/666666/FFFFFF.png?text=RECOVERY%20HERO%20PHOTOGRAPHY | recovery | Yes |
| strategies/recovery.html | https://placehold.co/1000x900/666666/FFFFFF.png?text=PORTRAIT%20STORY%20IMAGE | review-required | Yes |
| strategies/recovery.html | https://placehold.co/1400x924/666666/FFFFFF.png?text=MISSION%20PHOTO | recovery | Yes |
| videos.html | assets/videos-hero.jpg | home-volunteer | Yes |
| ways-to-give/cryptocurrency.html | ../assets/cryptocurrency-hero.webp | giving-crypto | No |
| ways-to-give/donate-items.html | ../assets/donate-items-hero.webp | giving-items | No |
| ways-to-give/donate-items.html | https://denverrescuemission.org/wp-content/uploads/2019/05/1904_Non-perishable-food.webp | food | No |
| ways-to-give/donate-items.html | https://denverrescuemission.org/wp-content/uploads/2019/05/1904_Clothing.webp | clothes | No |
| ways-to-give/donate-items.html | https://denverrescuemission.org/wp-content/uploads/2019/05/1904_Furniture.webp | review-required | Yes |
| ways-to-give/donate-items.html | https://denverrescuemission.org/wp-content/uploads/2019/05/1904_Household-Items.webp | household | No |
| ways-to-give/donate-items.html | https://denverrescuemission.org/wp-content/uploads/2019/05/1904_Hygiene-Items.webp | hygiene | No |
| ways-to-give/donate-items.html | https://denverrescuemission.org/wp-content/uploads/2019/05/1904_Donate-Items_Vehicle-Donations.webp | vehicle | No |
| ways-to-give/donate-stock.html | ../assets/donate-stock-hero.webp | giving-stock | No |
| ways-to-give/donate-stock.html | https://denverrescuemission.org/wp-content/uploads/2024/10/2410_DRM_Stock-Donations_Step-1.webp | review-required | Yes |
| ways-to-give/donate-stock.html | https://denverrescuemission.org/wp-content/uploads/2024/10/2410_DRM_Stock-Donations_Step-2.webp | review-required | Yes |
| ways-to-give/donate-stock.html | https://denverrescuemission.org/wp-content/uploads/2024/10/2410_DRM_Stock-Donations_Step-3.webp | review-required | Yes |
| ways-to-give/donate-stock.html | https://denverrescuemission.org/wp-content/uploads/2024/10/2410_DRM_Stock-Donations_Step-4.webp | review-required | Yes |
| ways-to-give/donor-advised-funds.html | https://denverrescuemission.org/wp-content/uploads/2024/06/2406_DRM_DAF_intro.webp | review-required | Yes |
| ways-to-give/donor-advised-funds.html | https://denverrescuemission.org/wp-content/uploads/2023/10/2310_DAF-Direct_graphic.webp | review-required | Yes |
| ways-to-give/fundraise.html | ../assets/fundraise-hero.webp | event | Yes |
| ways-to-give/ira-gifts.html | ../assets/ways-to-give-hero.webp | giving-hero | No |
| ways-to-give/ira-gifts.html | https://denverrescuemission.org/wp-content/uploads/2026/03/2604_DRM_WiseGiving_Mary-Example_01.webp | review-required | Yes |
| ways-to-give/legacy-giving.html | ../assets/legacy-giving-hero.webp | giving-legacy | No |
| ways-to-give/legacy-giving.html | https://denverrescuemission.org/wp-content/uploads/2021/09/history-timeline-5.webp | review-required | Yes |
| ways-to-give/monthly-giving.html | ../assets/monthly-giving-hero.webp | giving-monthly | No |
| ways-to-give/monthly-giving.html | https://denverrescuemission.org/wp-content/uploads/2019/05/POH_Know-the-Difference_LP_9B9A1150.webp | giving-monthly-update | No |
| ways-to-give/monthly-giving.html | https://denverrescuemission.org/wp-content/uploads/2021/12/meet-our-development-team-25.webp | review-required | Yes |
| ways-to-give/more-than.html | plain hero | hrc-photo | No |
| ways-to-give/tax-credit-programs.html | ../assets/ways-to-give-hero.webp | giving-hero | No |
| ways-to-give/vehicles.html | ../assets/vehicles-hero.webp | giving-vehicle | No |
| ways-to-give/vehicles.html | https://denverrescuemission.org/wp-content/uploads/2026/06/2606_Vehicle-Donation_Charlie_CD_0271.webp | giving-vehicle | Yes |
| ways-to-give/workplace-giving.html | ../assets/workplace-giving-hero.webp | giving-workplace | No |
| ways-to-give.html | assets/ways-to-give-hero.webp | giving-hero | No |
| ways-to-give.html | https://denverrescuemission.org/wp-content/uploads/2025/01/2502_DRM_CLN_James_CD_0256_Edit.webp | impact-case | Yes |
| ways-to-give.html | assets/monthly-giving-hero.webp | giving-monthly | No |
| ways-to-give.html | assets/donate-items-hero.webp | giving-items | No |
| ways-to-give.html | assets/vehicles-hero.webp | giving-vehicle | No |
| ways-to-give.html | assets/legacy-giving-hero.webp | giving-legacy | No |
| ways-to-give.html | assets/workplace-giving-hero.webp | giving-workplace | No |
| ways-to-give.html | assets/fundraise-hero.webp | event | Yes |
| ways-to-give.html | assets/legacy-giving-hero.webp | giving-legacy | No |
| ways-to-give.html | assets/monthly-giving-hero.webp | giving-monthly | No |
| what-we-do/homelessness-in-denver.html | ../assets/homelessness-in-denver-hero.webp | homeless-hero | No |
| what-we-do/homelessness-in-denver.html | ../assets/homelessness-in-denver-hero.webp | homeless-hero | No |
| what-we-do/homelessness-in-denver.html | ../assets/homelessness-in-denver-hero.webp | homeless-hero | No |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/04/DRM_CLN_Blog-Feature_May_25.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | ../assets/history-hero.webp | jefferson | Yes |
| what-we-do/homelessness-in-denver.html | ../assets/history-hero.webp | jefferson | Yes |
| what-we-do/homelessness-in-denver.html | ../assets/history-hero.webp | jefferson | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/06/homelessness-in-denver-18.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/06/homelessness-in-denver-19.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/06/homelessness-in-denver-17.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/06/homelessness-in-denver-16.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/06/homelessness-in-denver-15.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/03/help-end-homelessness-through-christs-love.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/03/help-end-homelessness-through-christs-love.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2023/02/2302_homelessness-in-Denver_1_v3.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/06/homelessness-in-denver-18.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/04/DRM_CLN_Blog-Feature_May_25.webp | review-required | Yes |
| what-we-do/homelessness-in-denver.html | https://denverrescuemission.org/wp-content/uploads/2025/04/DRM_CLN_Blog-Feature_May_25.webp | review-required | Yes |
| what-we-do/impact.html | https://denverrescuemission.org/wp-content/uploads/2026/07/Baker-Family_Prevention_DSC4167-copy-1.webp | home-prevention | No |
| what-we-do/impact.html | https://denverrescuemission.org/wp-content/uploads/2025/01/2502_DRM_CLN_James_CD_0256_Edit.webp | impact-case | Yes |
| what-we-do.html | embedded DRM logo | logo | No |
| what-we-do.html | https://placehold.co/1100x760/666666/FFFFFF.png?text=PREVENTION+PHOTO | prevention | Yes |
| what-we-do.html | https://denverrescuemission.org/wp-content/uploads/2025/01/2502_DRM_CLN_James_CD_0256_Edit.webp | impact-case | Yes |
| what-we-do.html | https://denverrescuemission.org/wp-content/uploads/2024/08/volunteer-60.webp | home-volunteer | No |
| what-we-do.html | https://denverrescuemission.org/wp-content/uploads/2026/07/20250730_db_denver-rescue-mission_2289-copy.webp | home-giving | No |
| what-we-do.html | https://denverrescuemission.org/wp-content/uploads/2026/12/20260812_drm_1361-copy.webp | services | Yes |
| what-we-do.html | https://denverrescuemission.org/wp-content/uploads/2025/01/2412_Annual-Report_CD_1827.webp | impact-case | Yes |
| what-we-do.html | https://placehold.co/1100x760/666666/FFFFFF.png?text= | review-required | Yes |
| who-we-are/contact.html | https://denverrescuemission.org/wp-content/uploads/2022/09/2209_Contact-Us_Donations.webp | review-required | Yes |
| who-we-are/contact.html | https://denverrescuemission.org/wp-content/uploads/2022/09/2209_Contact-Us_Give-Items.webp | review-required | Yes |
| who-we-are/contact.html | https://denverrescuemission.org/wp-content/uploads/2022/09/2209_Contact-Us_POH.webp | review-required | Yes |
| who-we-are/contact.html | https://denverrescuemission.org/wp-content/uploads/2022/09/2209_Contact-Us_Account_02.webp | review-required | Yes |
| who-we-are/contact.html | https://denverrescuemission.org/wp-content/uploads/2022/09/2209_Contact-Us_Volunteer.webp | review-required | Yes |
| who-we-are/contact.html | https://denverrescuemission.org/wp-content/uploads/2022/09/2209_Contact-Us_Info.webp | review-required | Yes |
| who-we-are/contact.html | https://denverrescuemission.org/wp-content/uploads/2022/09/2209_Contact-Us_Get-Help.webp | review-required | Yes |
| who-we-are/contact.html | https://denverrescuemission.org/wp-content/uploads/2022/09/2209_Contact-Us_How-to-help.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2019/09/development-team-2.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2021/12/meet-our-development-team-25-750x600.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2026/11/2612_DRM_Development_Francisca-Boafo.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2019/09/development-team-4-750x600.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2026/10/2610_DRM_Development_Vanessa.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2025/12/Cydney-Dossey_WEB_2211_portrait-template.jpg | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2022/11/meet-our-development-team-5-750x600.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2021/07/2107_Development_Michel-750x600.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2024/03/Max-Griffis_web_v2.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2025/12/Alan-Lally_WEB_2211_portrait-template.jpg | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2019/09/Blake-Nauman_1000x850-750x600.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2025/12/Motria-Ramos_WEB-2_2211_portrait-template.jpg | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2023/12/Chelsea-Stickney_web.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2024/07/meet-our-development-team-9.webp | review-required | Yes |
| who-we-are/development-team.html | https://denverrescuemission.org/wp-content/uploads/2026/11/2612_DRM_Development_Ambreen-Wolf.webp | review-required | Yes |
| who-we-are/financial-accountability.html | ../assets/financial-accountability-hero.webp | financial-hero | No |
| who-we-are/financial-accountability.html | ../assets/financial-accountability-hero.webp | financial-hero | No |
| who-we-are/financial-accountability.html | ../assets/financial-accountability-hero.webp | financial-hero | No |
| who-we-are/history.html | ../assets/history-hero.webp | jefferson | Yes |
| who-we-are/history.html | ../assets/history-hero.webp | jefferson | Yes |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2024/02/Dennis-Van-Kampen_leadership-750x600.webp | leader-dennis | No |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2021/06/leadership-team-22.webp | leader-tracy | No |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2026/05/Tom-2605_DRM_Leadership_Dobbins_WEB.webp | leader-tom | No |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2026/05/2605_DRM_Leadership_Joe-Fortna_WEB.webp | leader-joe | No |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2023/10/leadership-team-26.webp | leader-ashley | No |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2024/09/Seth-Forwood_WEB.webp | leader-seth | No |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2023/07/leadership-team-25.webp | leader-brad | No |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2026/07/Kyle-McPherson_WEB.webp | review-required | Yes |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2025/03/Sean-Morrow_WEB.webp | leader-sean | No |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2024/09/Rene-Palacios_WEB.webp | leader-rene | No |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2024/11/leadership-team-29.webp | leader-micaiah | No |
| who-we-are/leadership.html | ../assets/leadership-hero.webp | mission-community | Yes |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2026/09/2608_DRM_Leadership_hero.webp | mission-community | Yes |
| who-we-are/leadership.html | https://denverrescuemission.org/wp-content/uploads/2026/09/2608_DRM_Leadership_hero.webp | mission-community | Yes |
| who-we-are/locations.html | https://denverrescuemission.org/wp-content/uploads/2019/05/FCRM_web.webp | jefferson | No |
| who-we-are/locations.html | https://fortcollinsrescuemission.org/wp-content/uploads/2025/01/more-than-12-1024x576.webp | hrc-render | No |
| who-we-are/locations.html | https://denverrescuemission.org/wp-content/uploads/2019/05/lawrence-street-shelter-1.webp | review-required | Yes |
| who-we-are/locations.html | https://denverrescuemission.org/wp-content/uploads/2019/05/lawrence-street-shelter-1.webp | review-required | Yes |
| who-we-are/locations.html | https://denverrescuemission.org/wp-content/uploads/2019/05/lawrence-street-shelter-1.webp | review-required | Yes |
| who-we-are/mission-vision.html | https://denverrescuemission.org/wp-content/uploads/2024/01/2401_DRM_All-Staff_CCA_Engage-Mercifully.webp | review-required | Yes |
| who-we-are/mission-vision.html | https://denverrescuemission.org/wp-content/uploads/2024/01/2401_DRM_All-Staff_CCA_Work-Holistically.webp | review-required | Yes |
| who-we-are/mission-vision.html | https://denverrescuemission.org/wp-content/uploads/2024/01/2401_DRM_All-Staff_CCA_Speak-Truthfully.webp | review-required | Yes |
| who-we-are/mission-vision.html | https://denverrescuemission.org/wp-content/uploads/2024/01/2401_DRM_All-Staff_CCA_Believe-Miracles.webp | review-required | Yes |
| who-we-are/mission-vision.html | ../assets/mission-vision-hero.webp | mission-hero | No |
| who-we-are/mission-vision.html | ../assets/mission-vision-hero.webp | mission-hero | No |
| who-we-are.html | assets/mission-vision-hero.webp | mission-hero | No |

## Verified image commit and follow-up image review

- Main commit `79bfcd04d546f97723c9c14fc951b46994da8ecf`, tree `f810d0c5d8e60727e85787870f5d9a8612d2446d`, successfully uploaded to the FCRM repository on Dec 25. Re-read main and recursively verified **all 135 uploaded blob SHAs matched**, 194 total blobs, footer hash unchanged. The GitHub Pages workflow (run 51810146105) was queued at the time of verification; last completed Pages build was the Thursday commit.
- Visually inspected the contact sheet of source images after the commit. Refined Get Help photos in a follow-up: meals now uses the local meal photo; essentials uses the local donation-sorting photo instead of an emergency caution icon; stable housing uses a local case-management photo instead of the new HRC building; recovery uses the image from the local Get Help New Life Program section. These are contextual and flagged, not claims about service access or a specific individual. The source inventory above includes all four replacement assets.
- No claims of full responsive or content QA; this is still Friday image work. Browser/Pages confirmation remains separate from verified Git commit.

- Follow-up commit `6f52e2391a457515e8c9e5c5de375572fdac6ee3`: re-read main and verified all 135 final changed blob SHAs matched, 194 total blobs, footer identical. GitHub Pages workflow 51810317610 completed successfully. Browser inspected the published homepage (official logo, seven correctly paired story portraits downloaded successfully, approved footer path unchanged, desktop hero gradient and color customizer visible), Get Help (new follow-up image filenames confirmed), Volunteer (hero and first five local role images loaded, remaining images lazy-loading), and Leadership (12 named image filenames/alt text confirmed; lazy images were not all loaded at first observation). A further image-only accessibility refinement changes generic source labels such as “Volunteer 3” or “Fort Collins Rescue Mission — home volunteer” to descriptive alt text from visual contact-sheet review without altering specific existing alt text. Full mobile testing and all-page visual QA remain weekend work.
