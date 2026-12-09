# Aktan Misr (Sehely Textile) site: roadmap

Settled in a grill-me round on 2026-12-09. Replaces the old roadmap (v2 phone check, design-system artifact, and so on). Live site today: v2 on main at 2de1c5c; `www/` is the first prototype.

Standing rules: the user approves every commit, push, merge and publish. Motion is slow and gradual (~1s, soft ease, ≤8px). Real photos only, no pool backdrops. EN and AR (RTL). Strong performance and accessibility.

## Phases at a glance

| Phase | Session | What | Blocked by |
|---|---|---|---|
| 1 | 2026-12-09 | Settle the roadmap (this file) | done |
| 2 | next | Data import and data fixes on v2 | nothing (intake folder is complete) |
| 3 | later | New design direction, fresh `v3/` | Phase 2 merged |
| 4 | later | Production launch | Phase 3 picked and built; company answers to `company-questions.md` |
| 5 | after launch | Monthly improvement routine; Italian version | Phase 4 |

---

## Phase 2: data import and data fixes

Goal: the site's content matches the real company data before any redesign starts.

### Inputs (the intake folder)

`/Users/AymanOHM/Documents/workspace/aktan misr/Aktan Misr Textile & Dyeing S.A.E  Sehely Textile/`. The user adds to it; Claude never edits it.

| File | What it is | Notes |
|---|---|---|
| `Aktan Misr Profile Presentation.pptx` | 13 slides: about, capacity, certificates, leadership, export team, departments, address | Newest company facts. 28 images: real factory shots (looms, yarn cones) mixed with obvious stock (ESG blocks). |
| `Aktan Misr Proposal Presentation.pptx` | 18-slide catalogue and price list: size, GSM and weight per line | 81 images, mostly product shots. Price fields are empty. |
| `SEHELY Collection.pdf` | 2021 collection, 17 pages, 29 images | |
| `SEHELY Catalogue.pdf` = `SEHELY profile.pdf` | Byte-identical 2015 export, all images and no text, 17 pages | Use once. |
| `MOQ.pdf` / `MOQ.xlsx` | MOQ table dated 20 Oct 2026 | 30–33 cm 6000 pcs; 40 cm 5000; 50 cm 4000; 70 cm 2500; 86 cm 1000; jumbo 500; bathrobe 400 per design; piece dye 200 kg per colour; Ihram 500 sets per design |
| `Color card - Aktan.pdf` | 9-page scan of the yarn colour card | |
| `WhatsApp Image 2026-07-01 *.jpg` (12) | Phone photos of colour card pages (codes S1–S24, T25–T48, …) | 720–900 px, swatch reference only |
| `IMG_4571/4573/4574.HEIC` | The user's handwritten notes (summarised below) | |

Notes (from the HEIC pages): licences are Egyptian Cotton, ISO 14001, ISO 9001, OEKO-TEX and BSCI; no licence scans on the site; the VP wants emails and WhatsApps per department; hours 9:00–17:00; visits and samples are arranged directly by email or WhatsApp; MOQ file attached; samples arrive in under 7 working days; the company ships directly to customers; sizes and GSM are custom; weaves are the same as on the site minus dobby, plus flat, pareo mix and pareo velour; packing options are hang tag, printed label and poly bag; extra categories are Ihram, hand towel and poncho; the catalogue has most categories but no packaging options; there are scanned yarn pieces with colour codes, and custom colours can be scanned; colouring is piece dyed or yarn dyed; rename private label to **customer label**; say **100% cotton**, not Egyptian cotton; still missing: test standards.

### Decisions

**Data flow**
- Folder → ledger → module. Claude writes `plans/facts-ledger.md`: each fact, its source (file and slide or page), the value on the site now, Claude's suggestion and a status. It is grouped by topic: company, capacity, certificates, products and specs, MOQ and terms, contacts, people.
- The user rules on **every fact**, in batches (accept, change or reject per row). Nothing reaches the site unruled.
- Ruled facts go into a shared module in **`site/data/`**: `company.mjs`, `products.mjs`, `contacts.mjs`, `colours.mjs`, `photos.json`. EN and AR sit side by side. v2's `_src` imports it, and v3 will too.
- `www/` stays **frozen**: no data updates (and it is kept for good, see Phase 3).

**Known clashes (for the ledger, not decided here)**
- Certificates: the notes list 5 (Egyptian Cotton, ISO 9001, ISO 14001, OEKO-TEX, BSCI); the deck also lists GOTS and QIZ.
- Age: the deck says "more than 50 years"; it was founded in 1956, so 70 years.
- Capacity: 10 t/day (weaving, 68 Jacquard looms) against 15 t/day (dyeing house, 2,000 m², 200 kg–1 t batches). Label each one clearly.
- Weaves: dobby is on the site but not in the notes.
- Careers was dropped in Nov 2026; the HR contact now comes back as a directory entry only (see contacts).

**Missing facts**
- The user has added everything they have. Anything still missing keeps its dashed placeholder and goes on `plans/company-questions.md`. Test standards are the first item; also check the Arabic legal name, certificate numbers and expiry dates, payment terms, production lead time, and the department emails and WhatsApp numbers.

**Content changes**
- **Customer label** replaces "private label" in every visible use. The page moves to `/customer-label/` (and `/ar/customer-label/`), with a redirect from `/private-label/`. The page keeps one "also called private label" line and the meta mention so search still finds it.
- **100% cotton** in product and spec copy. The Egyptian Cotton licence stays in the certificates list only. "Egyptian towel manufacturer" (the place) stays the SEO target.
- Certificates are listed as text; no licence scans.
- **Contact** gets a department directory: export sales, customer service, procurement (suppliers) and HR (jobs), each with email and WhatsApp. The footer and the quote form route to sales. No new pages.
- **People:** leadership (Eng. Nasr El-Sehely, Eng. Hisham Nasr, Eng. Hazem Nasr) and the export team are named.
- **New categories:** an **Ihram** page (EN and AR), a **Poncho** page (EN), and hand towels as a size under Bath towels.
- Weaves: remove dobby; add flat, pareo mix and pareo velour. Colouring is yarn dyed or piece dyed.
- Packing options: hang tag, printed label, poly bag.
- Terms: samples in under 7 working days; direct shipping to customers; visits and samples arranged by email or WhatsApp; hours 9:00–17:00 Cairo time.
- **Colour card:** transcribe the codes and a sampled colour for each into `colours.mjs`, and add one line of copy ("choose from our colour card or send a sample to match"). The full colour library is a v3 feature.

**Photos**
- Beauty first: any source may be used. Claude reports, per photo, **ours / stock / unsure**, so the user knows which is which.
- Extract the deck media at original size and the PDF images with `pdfimages`, catalogue them in `photos.json` (source, subject, size, owner tag), and keep the originals out of git, like `photos-src/`.
- Quality tiers: **≥1600 px** for heroes and full-width photos, **≥800 px** for cards, smaller only as thumbnails or dropped. Each photo's tier goes in the ledger. No upscaling.
- Factory photos replace the Manufacturing stand-ins and the product shots in the "one mill" chapter **wherever they pass the bar**. The professional factory shoot stays on the company list.
- Output: AVIF and WebP at the current sizes (-800/-1600), alt text in EN and AR, and an entry in the photo data.
- No pool backdrops.

**Arabic**
- Fix the facts on the existing 3 AR pages (home, customer label, quote), plus the new AR Ihram page. Full AR parity moves to Phase 4.

**Checks (all required)**
- **Diff report:** before and after for every visible fact, page by page, EN and AR, for the user to sign off.
- **SEO pass:** update titles and descriptions (this includes the old leftovers: short utility-page titles, the 67-character bath-towels title). Organization JSON-LD gets foundingDate, address and certificates (hasCredential); add Product data per line; update the sitemap and redirects for `/customer-label/`.
- **Build, axe and links:** a clean build, zero axe violations, no broken links or images.

**Gates**
- Work on a `phase-2` branch. One commit per stage (ledger → data module → photos → pages), each after the user's OK. Merge to main and push (main = live on Pages) only at the end, after the user's OK. Never commit `.agents/` or the intake folder.

### Phase 2 done when
1. Every fact in the ledger is ruled, and the ruled facts are in `site/data/`.
2. The v2 pages read the module; placeholders remain only for facts on `company-questions.md`.
3. The photo ledger is done, with the owner report delivered; the passing photos are in, AVIF/WebP, with EN/AR alt text.
4. The diff report is signed off; the SEO pass, build, axe and link checks are clean.
5. Each stage is committed with approval; merged and pushed with approval.

### Order inside Phase 2
1. Extract and catalogue (facts + photos) → 2. ledger, then the user rules → 3. `site/data/` module → 4. wire v2 pages, renames, redirects, new pages, contact directory → 5. photos in → 6. SEO pass → 7. checks + diff report → 8. merge and push.

---

## Phase 3: new design direction (brief only, do not start)

**Direction:** show the grandeur of the mill's quality and make the case that Aktan Misr is the best towel maker in Egypt.

**Decisions**
- A **fresh `v3/`** with its own templates and CSS, reading the same `site/data/` module and photo set. v2 stays live until a v3 direction wins.
- **3 direction boards** as images (home and one product page, EN and AR, desktop and phone). The user picks one, and only that one becomes a **live demo**, with toggles for small variants.
- **Proof, not boasts:** never write "best" in the copy. Lead with the hard numbers: since 1956, 68 Jacquard looms, 10 t/day weaving, 15 t/day in-house dyeing with its own lab, the ruled certificates, direct export to Europe, the USA and MENA, the colour card. The evidence makes the case.
- **`www/` is kept for good** as a comparison.
- The professional factory shoot **does not block** Phase 3. Design with the deck factory photos; the shoot upgrades them later.

**Sources to explore:** the catalogue's own design language (the decks and the 2015 and 2021 PDFs), the new data and photos, the colour card as a feature (a colour library), Hallmark, and outside design references.

**Skills:** Hallmark, design-critique, accessibility-review, design-system, and the rest of the design skills, to produce the options and review the pick. The design-system artifact (parked from the old roadmap) is made for the chosen v3 direction.

**Constraints:** slow, gradual motion; real photos only, no pool backdrops; EN and AR (RTL); strong performance and accessibility. **Lighthouse is a v3 acceptance check.**

**Questions for the Phase 3 session:** the page set and site map for v3; which pages get demoed; how the colour library works; whether v3 takes over the v2 URLs at launch.

---

## Phase 4: production launch (after v3)
- Full Arabic parity for every page.
- Remove `noindex` (STAGING=0) and add the sehely.com → new site redirect map (from the Nov 2026 strategy report).
- Final Lighthouse, axe and SEO checks; Search Console.
- Answers to `plans/company-questions.md` are needed before launch; the factory shoot is welcome but optional.

## Phase 5: after launch
- The monthly improvement routine (from the strategy report: the 12-month targets).
- Italian version.

## Waiting on the company
- Everything on `plans/company-questions.md` (test standards first).
- The professional factory shoot (optional upgrade).

## Parked (off the active roadmap; they close if a v3 direction is picked)
- v2 real-phone check (carousel swipe, Packing photo, header quote button).
- v2 band padding 40 vs 56 px; the dark Distributors thumbnail.
- Tuning the v2 "one mill" chapter (UNIT, tau) on a laptop.
- The design-system artifact for v2 (moves to v3, see Phase 3).

## Dropped
- Careers page (Nov 2026 decision stands; the HR contact lives in the Contact directory).

---

## Prompt to start Phase 2

```
Aktan Misr site, Phase 2: data import and data fixes. Read plans/roadmap.md first (Phase 2 section) and follow its decisions exactly.
Intake folder (read-only): "/Users/AymanOHM/Documents/workspace/aktan misr/Aktan Misr Textile & Dyeing S.A.E  Sehely Textile/".
Start on a new phase-2 branch. Step 1: extract and catalogue every fact and photo from the folder. Step 2: write plans/facts-ledger.md and the photo ledger (ours/stock/unsure, size tier), then stop and let me rule in batches.
Don't commit, push or merge without my OK at each stage gate.
```
