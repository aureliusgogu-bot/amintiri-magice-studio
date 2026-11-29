# Roadmap

- [x] Optimize public-page search metadata and AI-guide discovery without changing layout; verified all five public HTML heads and guide endpoint, 14 focused tests passed, build OK; awaits publishing.

- [x] Add negotiated Markdown 404 responses; verified HTTP 404, text/markdown, body and discovery links; browser HTML preserved.
- [x] Add llms.txt with specific agent guidance and safe public links; verified the served file and flat format.
- [x] Complete studio contactPoint structured data using public settings; verified live preview JSON-LD and tests.
- [x] Add Romanian /about, /contact and /privacy trust pages, preserving the homepage; 27 tests passed, all endpoints verified on desktop/390px mobile without runtime errors; not published. Privacy retention/legal details require owner confirmation before any claims are added.

- [x] Update SEO/local search information from confirmed business details; synchronized structured data with the public settings and gallery, added confirmed address/hours to Contact, and verified homepage/reviews on desktop/mobile; not published.

- [x] Increase the footer designer credit slightly and restore a crisp, proportionate studio logo; verified desktop/mobile and /recenzii, no overflow or runtime errors, build OK; not published.

- [x] Compact homepage reviews into a swipe carousel with full-text dialogs and approved-review count; verified all 34 approved texts unchanged, equal-height cards, arrows and mobile swipe.
- [x] Add /recenzii with the complete grid, existing submission form, Facebook link, SEO and sitemap inclusion; verified desktop/mobile, full-text dialogs, links and seven passing tests.
- [x] Restore the brand-only page title and retain wedding, baptism and civil-ceremony photographer search terms.
- [x] Add direct visitor reviews and private admin approval; verified real submission, private storage, anonymous approval/write denial, tests and build.
- [ ] Add visitor star ratings (1–5, default 5) to the review form, approval queue and review cards, with the average shown in the homepage summary.
- [ ] Show the webdesign.vale credit on the 404 and error screens (Contact is a homepage section, already covered by the homepage footer).
- [ ] Apply design-system wiring fixes: complete library barrel exports, styles import, Toaster in the showcase, font note for consumers.
- [ ] Verify George's signed-in approval flow: blocked because no authorized admin session is available; George must sign in in the preview.

- [x] Create the cinematic Romanian single-page site and exact studio story.
- [x] Add 16-photo animated gallery and accessible fullscreen lightbox.
- [x] Add contact email form, social links, mobile navigation and metadata.
- [x] Verify desktop, mobile, reduced motion and gallery interactions.
- [ ] Store the two exact camera photos as resized CDN assets: blocked by Unsplash HTTP 401; needs user-uploaded image files. Exact download URLs are wired with verified gradient fallbacks.
- [x] Strengthen desktop depth and parallax; preserve opacity-only mobile/reduced motion and native scrolling.
- [x] Verify depth, image fallbacks, lightbox, Romanian metadata and responsive behavior; photos themselves remain unavailable.
- [x] Add sitemap.xml and robots.txt for facemceneplace.ro; verified served XML, single URL entry, and green format/lint/type checks.
- [x] Add LocalBusiness + ImageObject JSON-LD from the page's own photos, with no invented business details; verified the served JSON parses and every image URL is absolute.
- [x] Show FACEM CE NE PLACE S.R.L · C.U.I. 52881469 in the footer and in the Google data; verified live.
- [x] Opening photo now takes turns with one photo from each part of the portfolio (desktop only, slow cross-fade); arrow icons removed from the opening screen; verified swap cycle, no arrows, zero console errors on reload.
- [ ] Google Business Profile for Facem ce ne place: all data confirmed and validated by Google (name "Facem ce ne place", category Fotograf, Strada Tudor Vladimirescu without number, Domnești, Ilfov 077090, phones 0727 113 893 and 0720 179 744, website https://facemceneplace.com, 24/7 hours). Blocked by the shared daily create quota; retry tomorrow on the user's word "creează fișa" or the user creates it at business.google.com/create, then verification (SMS/email/postcard) is needed before it shows on Maps. A review can only be written by a real customer's Google account, so the plan is a profile plus a "write a review" link for clients.
- [x] Buton „Lasă o recenzie pe Google” la recenzii
- [x] Link vizibil „Confidențialitate” în footer pe toate paginile publice + paragraf despre cookie-uri și stocarea locală pe /privacy; verificat în browser, nepublicat.
