# Facts ledger (Phase 2)

Written 2026-12-09 from the intake folder (read-only). Nothing reaches `site/data/` or the pages until you rule on it.

**How to rule:** reply per batch with each row ID and `accept`, `change: …` or `reject`. For example: `CO4 accept, CO6 change: "70 years", CO7 reject`. "On site now" is the live v2 text (EN; AR noted where it differs). "Suggestion" is what I would put in the data module.

**Sources** (short names used below)

| Short | File | Date |
|---|---|---|
| Profile | `Aktan Misr Profile Presentation.pptx`, slide s.N | 2026 (newest) |
| Proposal | `Aktan Misr Proposal Presentation.pptx`, slide s.N | 2026 |
| MOQ | `MOQ.pdf` / `MOQ.xlsx` | 20 Oct 2026 |
| Notes | your handwritten notes `IMG_4571/4573/4574.HEIC` | 2026 |
| Cat-2015 | `SEHELY Catalogue.pdf` (= `SEHELY profile.pdf`), page N (text is baked into the images; read by eye) | 2015 |
| Collection | `SEHELY Collection.pdf` | 2021 (photos only, no facts) |
| Yarn card | `Color card - Aktan.pdf` | undated |
| Swatch boards | the 12 `WhatsApp Image 2026-07-01 …jpg` | Jul 2026 |

**Ruled 2026-12-09.** All rows ruled; the Status column holds the ruling. Your standing rule: *use a fact even while a question about it is open with the company, and prioritise the best site.* Dated 2015 figures you confirmed are still true go on the site (as floors where a number may have grown). Facts from the Collection PDF and the MOQ file are taken as the company gives them.

**Rule of thumb in my suggestions:** the 2026 files win over the 2015 catalogue. 2015 numbers that have no 2026 version are marked *dated* and kept off the site unless you say otherwise. Superlatives ("leading", "quality you can trust") are kept off, because the Phase 3 brief is proof, not superlatives.

---

## Batch 1: Company

| ID | Fact | Source | On site now | Suggestion | Status |
|---|---|---|---|---|---|
| CO1 | Legal name: Aktan Misr Textile & Dyeing S.A.E. | Profile s.1, s.2; Proposal s.18 | Same (footer) | Keep | accepted |
| CO2 | Former name: Sehely Textile & Dyeing. The yarn card says "EL-SEHELY Textile&Dyeing Company". | Cat-2015 p.1; Yarn card | "previously Sehely Textile & Dyeing" | Keep | accepted |
| CO3 | Arabic legal name | not in folder | "أكتان مصر" (short form only) | Keep the short form; ask for the legal Arabic name (Q1) | **changed:** Arabic short name is **أقطان مصر** (the site spells it أكتان مصر: fix in v2 `lib.mjs` and `pages-ar.mjs`). Q1 asks only for the full legal form |
| CO4 | Founded 1956 | Profile s.2; Cat-2015 p.2 | "since 1956" (many pages, EN+AR) | Keep. JSON-LD `foundingDate: 1956` | accepted |
| CO5 | Founder: Mr. Mohamed Ali Sehely built the factory in 1956 | Cat-2015 p.2 | About page placeholder "founding story, family generations" | Fill the placeholder: "Founded in 1956 by Mohamed Ali Sehely." | accepted |
| CO6 | "Now the third generation is in charge" | Cat-2015 p.2 | placeholder (as above) | Use only if you confirm it is still true (Q2); otherwise "family-run since 1956" | accepted |
| CO7 | Age: "more than 50 years of experience" | Profile s.2; Cat-2015 p.2 | No year count | **Clash:** 1956 makes it 70 years. Say "since 1956" and never a year count, which cannot go stale. | accepted |
| CO8 | "One of the leading suppliers of 100% cotton textiles in Egypt & Middle East" | Profile s.2 | Not used | Reject (superlative, no proof) | **changed:** true, so it may be used. Once, on About, next to the proof (since 1956, 68 looms, exports) |
| CO9 | Fully integrated: weaving to dyeing in-house, "full control over quality, lead times and pricing" | Profile s.2 | "Weaving, dyeing, finishing and packing … under one roof" | Keep the site wording; it matches | accepted |
| CO10 | Exports to "Europe, USA and other countries" | Profile s.2 | No market list | Add "exporting to Europe and the USA" (About, Distributors) | accepted |
| CO11 | Markets in 2015: Italy, UK, France, Spain, Greece, Australia | Cat-2015 p.2 | Not used | *Dated.* Keep off unless confirmed current (Q3) | **changed:** still true, more markets since. Use "exporting to Europe and the USA, including Italy, the UK, France, Spain, Greece and Australia". Q3 asks for the full list |
| CO12 | Site area 30,000 m², 4 buildings (≈9,500 m² first building, ≈4,000 m² dyeing house, ≈7,000 m² new building) and 12 stores in the city | Cat-2015 p.3 | Not used | *Dated.* Keep off; ask for the current total area (Q4) | **changed:** still true, maybe bigger. Use "a site of more than 30,000 m²". Q4 asks for the current figure |
| CO13 | Address: "Industrial Zone, From Noaman Elasar, Elmahalla Elkobra, 31911 Egypt". 2015: "Mehella Kubra P.O. Box (250), Nouaman ElAasar, Industrial Area" | Profile s.13; Cat-2015 p.1 | "Industrial Zone, El-Mahalla El-Kubra 31911, Egypt" | Add the street: "Industrial Zone, Noaman El-Assar, El-Mahalla El-Kubra 31911, Egypt". Ask for the spelling the company prefers (Q5). P.O. Box 250 is *dated*. | accepted |
| CO14 | Website www.sehely.com | Profile s.13; Proposal | `SITE` = https://www.sehely.com | Keep | accepted |
| CO15 | Closing taglines: "Decades of Experience / Integrated Manufacturing / Quality You Can Trust" | Profile s.13 | Not used | Reject (generic) | accepted |
| CO16 | Logo: "AKTAN MISR Textile" cotton-boll mark | Profile s.2, s.12 (image) | Text wordmark | Ask whether this is the current official logo (Q6). Logo work belongs to Phase 3. | accepted |

## Batch 2: Capacity and the mill

| ID | Fact | Source | On site now | Suggestion | Status |
|---|---|---|---|---|---|
| CA1 | 68 Jacquard looms | Profile s.3, s.8 | Manufacturing placeholder "number and type of looms" | Fill: "68 jacquard looms". (2015 said 73 looms: *dated*.) | accepted |
| CA2 | 10 tons a day: the deck calls it **weaving** capacity | Profile s.3, s.8; Cat-2015 p.6 (weaving, 10 t/day) | "About 10 tons of **finished goods** a day" (home, about, distributors, quality, manufacturing, customer label; AR home) | **Clash in the label.** Change to "about 10 tons a day of weaving capacity" everywhere. | accepted: weaving capacity |
| CA3 | Dyeing house: 2,000 m², 15 tons/day | Profile s.6 | Manufacturing "Dye house: About 11,000 m²" | **Clash.** 11,000 m² came from Cat-2015 p.4 (which also said 12 t/day). Use 2026: "2,000 m², 15 tons a day". | accepted |
| CA4 | Dyeing: fabric and yarn dyeing; machines 200 kg–1 ton per batch; in-house laboratory and colour control | Profile s.6 | "Shade and fastness are set in our own dye house" | Add all three to Manufacturing (dyeing step) and the colour copy | accepted |
| CA5 | Dyeing: "In-house & External Production" | Profile s.6 | Not used | Unclear: dyeing for outside clients, or outsourcing some dyeing? Keep off until answered (Q7) | **changed:** it means commission dyeing. Use "we also dye for other mills". Q7 closed |
| CA6 | Departments (2026): Dyeing house, Warping, Weaving, Shearing, Pre-washing, Confection (sewing, assembly, finishing; beach, towels, hotel, bathrobe, packing) | Profile s.6–s.11 | Process told as weaving → dyeing → finishing → packing | Rebuild the Manufacturing steps in the mill's order: dyeing → warping → weaving → shearing → pre-washing → confection and packing. Use the deck's one-line description per department. | accepted |
| CA7 | Warping 2015: 1,700 m², 10 machines, 50 staff | Cat-2015 p.5 | Not used | *Dated.* Keep off | accepted |
| CA8 | Weaving 2015: 4,000 m², 200 staff | Cat-2015 p.6 | Not used | *Dated.* Keep off | accepted |
| CA9 | Shearing 2015: 700 m², 4 machines, 15,000 pieces/day | Cat-2015 p.7 | Not used | *Dated.* Keep off, or ask whether still true (Q8); a pieces-a-day figure is a strong proof point | **changed:** use as a floor: "15,000+ pieces a day through shearing". Q8 asks for today's figure |
| CA10 | Confection 2015: sewing, inspection, packing and QC departments; automatic length-sewing machines and a cross-hemming machine | Cat-2015 p.8 | Not used | Use "a separate inspection and quality-control step" if you confirm (Q8). The machinery is *dated*. | **changed:** still true. Use the separate inspection, packing and QC departments and the automatic length-sewing and cross-hemming machines |
| CA11 | Graphic department redraws the buyer's artwork for the jacquard looms | **not in folder** | Home, customer label, manufacturing (EN+AR) | Unsourced claim. Keep only if you confirm it from an earlier conversation with the company; otherwise soften to "we prepare your artwork for the jacquard looms" | accepted: you confirmed the graphic department. Keep the site wording (= UN1) |

## Batch 3: Certificates

Your notes say: list as text, no scans.

| ID | Fact | Source | On site now | Suggestion | Status |
|---|---|---|---|---|---|
| CE1 | Egyptian Cotton licence (licence to use the Egyptian Cotton logo since 1 Oct 2003) | Notes; Profile s.12; Cat-2015 p.3 | Quality: "Egyptian cotton licence: licence document, To publish" | List as "Egyptian Cotton licence". Only in the certificates list (roadmap). | accepted |
| CE2 | ISO 9001 (2015: since 22 Jul 2004, issued by ASR, no. 2324) | Notes; Profile s.12; Cat-2015 p.3 | certificates placeholder | List "ISO 9001". Number and issuer are *dated* (Q9). | accepted |
| CE3 | ISO 14001 | Notes; Profile s.12 | placeholder | List "ISO 14001" | accepted as ISO **14001**: the deck slide says "ISO 14001 Certificate", and ISO 14001 is the environmental standard (there is no certifiable ISO 1401). Q9 asks for the certificate itself |
| CE4 | OEKO-TEX Standard 100 (2015: since 19 Nov 2008) | Notes; Profile s.3, s.12 | placeholder | List "OEKO-TEX® Standard 100" | accepted |
| CE5 | BSCI | Notes; Profile s.12 | placeholder | List "amfori BSCI" (BSCI's current name; or plain "BSCI" if you prefer) | accepted |
| CE6 | GOTS | Profile s.3, s.12 only | placeholder | **Clash:** not in your notes. GOTS holders are listed in a public database, so a wrong claim is easy to spot. Keep off until the company gives the licence number (Q9). | accepted |
| CE7 | QIZ qualification | Profile s.12 only | Not used | Not a certificate but a trade status (duty-free export to the USA). Suggest a separate line, "QIZ-qualified", once confirmed (Q9). | accepted |
| CE8 | BS OHSAS 18001:2007 (since 12 Mar 2009) | Cat-2015 p.3 | Not used | Reject: the standard was withdrawn in 2021 (replaced by ISO 45001) | accepted |
| CE9 | "All products comply with EU directive 2002/61/EC, AZO colourants restricted" | Cat-2015 p.3 | Not used | Reject as written (the directive is now part of REACH). Fold into the test-standards question (Q10). | accepted |
| CE10 | Quality page rows "licence document", "certifications actually held" | – | 2 "To publish" rows | Replace with the ruled text list (CE1–CE5, plus CE6/CE7 if confirmed). JSON-LD `hasCredential` per certificate. | accepted |
| CE11 | Test standards (colour fastness, wash durability) | **missing** (your notes) | Quality placeholders "test standard and results", "tested wash cycles" | Keep the placeholders; Q10 first on the list | accepted |

## Batch 4: Products and specs

| ID | Fact | Source | On site now | Suggestion | Status |
|---|---|---|---|---|---|
| PR1 | Range (2026 deck): Beach towels, Piece-dyed towels, Pareo velour and pareo mix, Kitchen towels, Hotel towels, Poncho, Bathrobe. Profile adds face, bath and white towels. Notes add Ihram, hand towel and poncho. | Proposal s.2; Profile s.2; Notes | Bath & face, Bathrobes, Beach, Kitchen, Pareo + Hotels page | Per the roadmap: add an **Ihram** page (EN+AR), a **Poncho** page (EN) and hand towels as a size under Bath towels. Keep the rest. | accepted |
| PR2 | All products 100% cotton | Notes; Profile s.2; Cat-2015 p.2 | "Egyptian cotton" 27 times in the visible text of 12 EN pages (58 counting titles and meta); AR "قطن مصري" | Change to "100% cotton" everywhere except the certificates list (roadmap). The SEO phrase "Egyptian towel manufacturer" stays. | accepted |
| PR3 | Beach, velour & terry: velour, 70×140 cm, 500 GSM, 490 g. Sizes 50×100, 70×140, 86×160, 100×180 cm; other GSM on request. | Proposal s.3 | Beach: placeholder "g/m² range" | Fill the spec table with these figures; "other sizes and GSM to order" | accepted |
| PR4 | Pareo velour: 86×160 cm, 320 GSM, 440 g. Sizes 70×140, 86×160, 100×180, 135×165 cm. | Proposal s.5 | Pareo: no spec | Fill | accepted |
| PR5 | Terry, yarn-dyed: 30×30 cm, 450 GSM, 41 g. Sizes 30×30, 30×50, 50×50, 50×100, 70×140, 86×160, 100×180 cm. | Proposal s.7 | Bath: placeholder "g/m² range" | Fill (bath and face towels) | accepted |
| PR6 | Terry, piece-dyed: 50×100 cm, 500 GSM, 250 g. Sizes as PR5 but "80×160". | Proposal s.9 | Bath: placeholder | Fill. "80×160" is probably a typo for 86×160 (every other line says 86): suggest 86×160 (Q11) | accepted |
| PR7 | Kitchen: terry 50×50 cm, 400 GSM, 100 g; flat or waffle 50×70 cm, 260 GSM, 91 g | Proposal s.11 | Kitchen: no spec | Fill | accepted |
| PR8 | Hotel: terry 50×100 cm, 500 GSM, 250 g. Sizes as PR5; other GSM on request. | Proposal s.13 | Hotels: placeholder "g/m² range for hotel lines" | Fill | accepted |
| PR9 | Bathrobe: terry or velour; sizes M, L, XL, XXL | Proposal s.16 | Bathrobes: placeholder "g/m² range" | Fill the quality and sizes; GSM stays a placeholder (Q11) | accepted |
| PR10 | Poncho: photos only, no spec | Proposal s.15 | – | New page with the photos (B68/B71/B72) and "made to order"; spec to Q11 | accepted |
| PR11 | Ihram: MOQ 500 sets per design. No spec, no photos. | MOQ; Notes | – | New page; spec and photo to Q12 | accepted |
| PR12 | Hand towel: no size given | Notes | – | Show as a size line under Bath towels. Suggest 50×100 cm (Q11). | accepted |
| PR13 | Sizes and GSM are custom | Notes | "takes your design, colour and label" | Add "sizes and GSM to your spec" to every product page | accepted |
| PR14 | Weaves: as on the site, **minus dobby, plus flat, pareo mix and pareo velour** | Notes; Proposal s.5, s.11 | "Terry, velour, waffle, flat, dobby, jacquard"; "dobby or jacquard border" (hotels, pareo, bath …); AR "دوبي" (home, customer label, quote) | Remove dobby everywhere (EN+AR, including the quote form options). Add "pareo mix" and "pareo velour". Hotels: "jacquard border with your logo". | accepted |
| PR15 | Colouring: yarn-dyed or piece-dyed | Notes; Proposal s.7, s.9 | Same | Keep | accepted |
| PR16 | Packing options: hang tag, printed label, poly bag | Notes | "Your labels, bands and cartons"; placeholder "label, band and carton options"; AR quote "ملصق منسوج" (woven label) | List the three options. **Clash:** woven labels, bands and cartons are not in the notes; remove them unless confirmed (Q13). | accepted |
| PR17 | Prices: the deck has empty "FOB Price: $" fields | Proposal s.5, s.7, s.9 | No prices | Never publish prices. Quotes stay by request. | accepted |
| PR18 | "Private label" is renamed "customer label" | Notes | "Private label" on 17 EN pages (nav, page, titles) and the AR page | Per the roadmap: rename, move to `/customer-label/` with a redirect, and keep one "also called private label" line | accepted |

## Batch 5: MOQ and terms

| ID | Fact | Source | On site now | Suggestion | Status |
|---|---|---|---|---|---|
| MT1 | MOQ by width: 30×30–33×33 cm 6,000 pcs; 40 cm 5,000; 50 cm 4,000; 70 cm 2,500; 86 cm 1,000; jumbo 500 | MOQ (20 Oct 2026) | Placeholders "MOQ per design and colour", "MOQ per item" | Publish as a table on the customer-label and product pages. Ask: is the towel MOQ per design, per colour, or per order (Q14)? And what size is "jumbo" (Q14)? | accepted |
| MT2 | Bathrobe: 400 pcs per design | MOQ | placeholder "MOQ per style and colour" | Fill | accepted |
| MT3 | Piece-dyed: 200 kg per colour | MOQ | – | Fill (piece-dyed lines) | accepted |
| MT4 | Ihram: 500 sets per design | MOQ (as "EHRAM") | – | Fill (Ihram page) | accepted |
| MT5 | Samples arrive in under 7 working days | Notes | placeholder "sample lead time" | Fill: "samples in under 7 working days" | accepted |
| MT6 | Ships directly to customers | Notes | "shipped for export" | Add "we ship directly to you" | accepted |
| MT7 | Visits and samples are arranged directly by email or WhatsApp | Notes | Contact "Mill visits" (wording to check) | Fill | accepted |
| MT8 | Hours 9:00–17:00 | Notes | placeholder "office hours, Cairo time" | Fill "9:00–17:00, Cairo time". Working days are missing (Q15). | accepted |
| MT9 | Production lead time | **missing** | placeholders (customer label, distributors) | Keep the placeholders (Q16) | accepted |
| MT10 | Payment terms; the deck's "FOB price" fields suggest FOB | **missing** | placeholder "Terms" (distributors) | Keep the placeholder (Q16) | accepted |

## Batch 6: Contacts

| ID | Fact | Source | On site now | Suggestion | Status |
|---|---|---|---|---|---|
| CT1 | General email: sehely@sehely.com | Profile s.13; Proposal s.17; Cat-2015 p.1 | placeholder "export sales email" (footer on every page, contact) | Use sehely@sehely.com as the sales address until department emails arrive. This removes the placeholder from every page footer. | accepted |
| CT2 | Department directory: export sales, customer service, procurement (suppliers), HR (jobs), each with email and WhatsApp | Notes (VP request); roadmap | Contact: "one WhatsApp number" placeholder | Build the directory with placeholders; numbers and emails to Q17 | accepted |
| CT3 | Phones (2015): +20 40 244 1596 / 244 1597 / 244 1599 | Cat-2015 p.1 | No phone | *Dated.* Keep off until confirmed (Q17) | **changed:** still true. Publish +20 40 244 1596 / 1597 / 1599 on Contact. Q17 asks about WhatsApp |
| CT4 | WhatsApp numbers | **missing** | placeholder | Q17 | accepted |

## Batch 7: People

| ID | Fact | Source | On site now | Suggestion | Status |
|---|---|---|---|---|---|
| PE1 | Chairman: Eng. Nasr El-Sehely (slide spelling "Eng Nasr El.Sehely") | Profile s.4 | Not named | Name on About (roadmap). Spelling "Eng. Nasr El-Sehely". Arabic name to Q18. | accepted |
| PE2 | Vice chairman: Eng. Hisham Nasr | Profile s.4 | Not named | Name on About | accepted |
| PE3 | Vice chairman: Eng. Hazem Nasr | Profile s.4 | Not named | Name on About | accepted |
| PE4 | Customer service & export: Mr. Mohamed Khedr (manager); team Aml Soliman, Mostafa Shahin, Hasnaa Kamal | Profile s.5 | Not named | Name on About and Contact (roadmap). Check the spelling "Aml" vs "Amal" and that staff agree to be named (Q18). | accepted: spell it "Aml". Q18 now asks only for consent and the Arabic spellings |
| PE5 | Founder Mohamed Ali Sehely | Cat-2015 p.2 | – | See CO5 | accepted |

## Batch 8: Colours

| ID | Fact | Source | On site now | Suggestion | Status |
|---|---|---|---|---|---|
| CL1 | **Yarn card:** 108 yarn shades on 9 pages, headed "EL-SEHELY Textile&Dyeing Company". Codes are mixed formats (`30/53`, `161108`, `BLACK 1150`). Transcribed in the appendix. | Yarn card | – | Into `colours.mjs` as `yarn` (code, page, sampled hex from the 300 dpi scan) | accepted |
| CL2 | Yarn card code `1/33` appears twice: a royal blue (p.7) and a dark red (p.9) | Yarn card | – | **Clash:** store both with the page, and ask which is right (Q19) | accepted |
| CL3 | **Towel swatch boards:** S1–S224 on 9 boards (216 swatches; S118, S157, S179, S207, S214, S215, S219, S221 and S223 are not on any board; S224 is labelled "BLACK") and T1–T72 on 3 boards (T1's label is cut off in the photo) | Swatch boards | – | Into `colours.mjs` as `towel` (code, board, sampled hex). The hex values come from phone photos under shop lighting, so mark them **approximate**. | accepted |
| CL4 | What do S and T mean, and are the S/T codes the ones buyers quote? | **missing** | – | Q19. Until answered, use the plain labels "Colour card S" and "Colour card T". | accepted |
| CL5 | Custom colours: a customer's sample can be scanned and matched | Notes | – | Copy line (roadmap): "Choose from our colour card, or send a sample and we match it in our own lab." The lab is from CA4. | accepted |

---

## Claims on the site now with no source in the folder

These stay on the site unless you rule otherwise. Each needs a ruling: keep, soften or remove.

| ID | Claim (page) | Note |
|---|---|---|
| UN1 | "Our graphic department draws your design for the jacquard looms" (home, customer label, manufacturing; AR) | = CA11 |
| UN2 | "100% Egyptian cotton yarn, prepared for the warp" (manufacturing) | Becomes "100% cotton yarn" under PR2 |
| UN3 | "Your shade matched in our dye house; lab dip and sample" (customer label) | Supported by CA4 (lab and colour control) and CL5: keep |
| UN4 | "You approve the sample, shade and label before production" (customer label) | Standard process; not in the folder. Keep? |
| UN5 | "Double-stitched hems" (hotels) | Not in the folder; Q13 |
| UN6 | "Thin, fast-drying … terry in strong colours" (beach) | Copy, not a fact; fine |

**Ruled 2026-12-09:** UN1 keep (graphic department confirmed). UN2–UN6 keep as noted.

---

## Questions for the company

Moved to `plans/company-questions.md` after the rulings (Q7 closed).

---

## Appendix: yarn card transcription (CL1)

Read from the 300 dpi scans, left to right and top to bottom per page. Hex values get sampled in stage 3.

| Page | Codes |
|---|---|
| 1 | 30/53, 64/85, 2/45, 703, 50/23, 50601, 161108, 11/49, 151306, 62/85, 203, 152213 |
| 2 | 11/48, 200, 209, 172625, 3533, 35, 218, 208, 111, 8112, 18/131, 57/85 |
| 3 | 3/45, 161620, 161543, 206/44, 8312, 110620, 1, 15, 140760, 7, 18, 107 |
| 4 | 66/85, 419/53, 13/53, 9193, 161343, 4/53, 152, 1558, 6/85, 35/53, 9/131, 18201 |
| 5 | 18306, 25/49, 51/85, 7000, 702, 155718, 140452, 8/53, 166320, 3, 8306, 50/53 |
| 6 | 155728, 15/53, 299, 505, 67/85, 2/26, 7109, 144816, 21/48, 164530, 12/53, 705 |
| 7 | 165121, 55/44, 4522/218, 889, 930, 930/53, **1/33**, 1/142, 118, 184247, 1180, 1183 |
| 8 | 1549010, 38/53, 709, 68/85, 406, 9445, 29/48, 89, 66543, 1/133, 1559, 181660 |
| 9 | 1763, 45, 9500, **1/33**, 9090, 3933, 16/49, 2101, 194027, 193933, 191, BLACK 1150 |
