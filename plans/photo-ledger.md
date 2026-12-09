# Photo ledger (Phase 2)

Written 2026-12-09 from the intake folder. Originals are extracted at their original size into `photos-src/intake/<ID>.<ext>` (git-ignored, like the rest of `photos-src/`). Nothing here is on the site yet.

**Ruled 2026-12-09 by default:** you chose not to review each photo, so every row takes my suggested use (rules: B02 and B03 hero; ours card → card; ours thumb → thumb only; stock, unsure, pool backdrops and duplicates → drop; logo kept for Phase 3; 2015 pages reference only). Change any row by ID at any time.

**How to rule:** set Status on each row to `use`, `use as <slot>`, `thumb only` or `drop`, or change the owner tag. Rule in batches (A, B, C).

## Key

- **ID:** A = Profile deck, B = Proposal deck, C = SEHELY Collection PDF (2021). The 2015 catalogue's page spreads are listed separately at the end.
- **Tier** is the photo's **pixel width**, because the site's srcset uses width (`-800 800w`, `-1600 1600w`). **hero** ≥1600 · **card** ≥800 · **thumb** <800 (thumbnail only, or drop). No upscaling.
- **Owner:** **ours** = the mill's own shoot or factory · **stock** = generic stock imagery · **unsure** = could be either; I say why in Notes.
- Duplicates and matches to photos the site already uses were found by image hash.

## Summary

| | hero | card | thumb | total |
|---|---|---|---|---|
| ours | 4 (2 usable: B02, B03) | 33 | 68 | 105 |
| stock | 6 | 7 | 7 | 20 |
| unsure | 0 | 2 | 6 | 8 |
| logo | | 2 | | 2 |

What this means:
1. **Factory photos (A04–A24) are all ours, but none reaches hero size.** The best are 1080–1120 px wide. Ten pass the card bar: A08, A09, A12, A14, A15, A17, A18, A20, A21, A24. They can replace the three Manufacturing stand-ins (`dyed-rolls`, `loom-threads`, `yarn`, all Unsplash) as cards, but not as full-width heroes. A full-width factory hero still needs the professional shoot (on the company list).
2. **The product studio shots in the Proposal deck (B04–B57, B74–B79) are ours but small:** about 590 px wide (portrait). By the rule they are thumbnails only. The camera originals would pass easily, so they are worth asking the company for (added to the questions list).
3. **Ponchos:** B68, B71 and B72 pass the card bar, enough for the new Poncho page.
4. **Ihram: no photos at all** in the folder. The Ihram page needs at least one (question).
5. **Hero-size ours:** only B02 (fair stand, 2097 px) and B03 (showroom shelves, 1641 px).
6. **Already in the site's photo library (`photos-src`, some placed on pages):** B25, C04, C14, C20, C21 and C28, and the stock hotel set (B59/B60/B64, C08/C11). The site already has bigger originals of these, so these copies are skipped.
7. **Pool backdrops** (B20, C02, C04, C21) are excluded under the standing rule. The site's copies of C04 and C21 are listed in `v2/img/colors.json` but placed on no page, so nothing live breaks the rule.
8. **Logo:** A02/A25 is an "AKTAN MISR Textile" cotton-boll logo. The site uses a text wordmark. Is this the current official logo? (question)

## A: Profile deck (2026)

| ID | Source | Subject | Size | Tier | Owner | Notes / suggested use | Status |
|---|---|---|---|---|---|---|---|
| A01 | Profile deck s.1 | Glass office tower, washed out (title-slide background) | 1920×1082 | hero | **stock** | drop: not the mill | drop (stock) |
| A02 | Profile deck s.2 | Aktan Misr logo (cotton boll + wordmark), not a photo | 1190×623 | - | **logo** | brand asset; same as A25; check against the site wordmark | keep for Phase 3 (logo) |
| A04 | Profile deck s.3 | Jacquard loom weaving a pink floral towel | 720×481 | thumb | **ours** | thumb; same shot as 2015 catalogue p.7 | drop (duplicate) |
| A05 | Profile deck s.3 | Loom, red warp over orange cloth | 600×400 | thumb | **ours** | thumb | thumb only |
| A07 | Profile deck s.6 | Blue yarn cones entering an RF dryer (dye house) | 480×321 | thumb | **ours** | thumb | thumb only |
| A08 | Profile deck s.6 | Yarn-dyeing machine, door open, cone carriers (PNG) | 840×561 | card | **ours** | card: dye-house slot | use (card) |
| A09 | Profile deck s.6 | Cone carriers loaded with blue yarn (dye house) | 1080×721 | card | **ours** | card: replaces the `dyed-rolls`/`yarn` stand-in | use (card) |
| A10 | Profile deck s.7 | Pink cones on the warping creel | 480×320 | thumb | **ours** | thumb | thumb only |
| A11 | Profile deck s.7 | Warp beam with striped yarn, warping hall | 720×540 | thumb | **ours** | thumb | thumb only |
| A12 | Profile deck s.7 | Warping: creel threads running to the beam | 1080×810 | card | **ours** | card: warping step | use (card) |
| A13 | Profile deck s.8 | Loom weaving a black towel with a colour mandala | 480×360 | thumb | **ours** | thumb | thumb only |
| A14 | Profile deck s.8 | Loom with a roll of white terry | 840×561 | card | **ours** | card: weaving | use (card) |
| A15 | Profile deck s.8 | Loom close-up, orange and red weave | 1080×720 | card | **ours** | card: replaces the `loom-threads` stand-in | use (card) |
| A16 | Profile deck s.9 | Striped cloth through rollers (shearing) | 401×600 | thumb | **ours** | thumb (portrait, 401 wide) | thumb only |
| A17 | Profile deck s.9 | Blue jacquard cloth after shearing | 840×561 | card | **ours** | card: shearing step | use (card) |
| A18 | Profile deck s.9 | Shearing machine with pink cloth | 1080×720 | card | **ours** | card: shearing step | use (card) |
| A19 | Profile deck s.10 | Pre-washing machines | 480×321 | thumb | **ours** | thumb | thumb only |
| A20 | Profile deck s.10 | White cloth leaving the washer | 840×561 | card | **ours** | card: pre-washing step | use (card) |
| A21 | Profile deck s.10 | White cloth through the dryer | 1120×630 | card | **ours** | card: pre-washing step | use (card) |
| A22 | Profile deck s.11 | Cutting/hemming machine with orange cloth | 480×321 | thumb | **ours** | thumb | thumb only |
| A23 | Profile deck s.11 | Confection hall, printed towels | 720×540 | thumb | **ours** | thumb | thumb only |
| A24 | Profile deck s.11 | Striped beach towels on the cross-hemming line | 1080×721 | card | **ours** | card: confection step; similar shot in 2015 catalogue p.3 | use (card) |
| A25 | Profile deck s.12 | Logo (duplicate of A02) | 1190×623 | - | **logo** | duplicate | drop (duplicate) |
| A26 | Profile deck s.12 | Wooden ESG cubes | 3110×2332 | hero | **stock** | drop: generic stock | drop (stock) |
| A27 | Profile deck s.13 | Glass office tower | 2265×1510 | hero | **stock** | drop: not the mill | drop (stock) |

## B: Proposal deck (2026 catalogue and price list)

| ID | Source | Subject | Size | Tier | Owner | Notes / suggested use | Status |
|---|---|---|---|---|---|---|---|
| B01 | Proposal deck s.1 | Fair stand, greyed (title-slide background) | 2808×1872 | hero | **ours** | drop: fade baked in; B02 is the clean version | drop (duplicate) |
| B02 | Proposal deck s.1,18 | Trade-fair stand: AKTAN MISR sign, racks of beach towels | 2097×1398 | hero | **ours** | hero; compare with the site's `fair-stand-open` | use as hero |
| B03 | Proposal deck s.2 | Showroom shelves of folded towels by colour | 1641×1094 | hero | **ours** | hero (1641 wide); good full-width band | use as hero |
| B04 | Proposal deck s.3 | Pink jacquard beach towel on a hook, straw hat | 570×852 | thumb | **ours** | thumb | thumb only |
| B05 | Proposal deck s.3 | Red/black beach towel on sand, flip-flops | 591×884 | thumb | **ours** | thumb | thumb only |
| B06 | Proposal deck s.3 | Blue-dot beach towel over a rattan chair | 550×822 | thumb | **ours** | thumb | thumb only |
| B07 | Proposal deck s.3 | Purple/white velour close-up | 582×871 | thumb | **ours** | thumb (texture) | thumb only |
| B08 | Proposal deck s.4 | Navy hibiscus beach towel on a hook | 591×884 | thumb | **ours** | thumb | thumb only |
| B09 | Proposal deck s.4 | Navy polka-dot beach towel on sand | 591×884 | thumb | **ours** | thumb | thumb only |
| B10 | Proposal deck s.4 | Black tree-of-life beach towel on sand | 591×884 | thumb | **ours** | thumb | thumb only |
| B11 | Proposal deck s.4 | Black/pink moon beach towel on a rattan chair | 549×822 | thumb | **ours** | thumb | thumb only |
| B12 | Proposal deck s.4 | Cat-print beach towel, flat artwork render | 538×1000 | thumb | **unsure** | thumb; looks like a design mock-up, not a photo | drop (unsure) |
| B13 | Proposal deck s.4 | Two beach towels on a rail | 525×786 | thumb | **ours** | thumb | thumb only |
| B14 | Proposal deck s.4 | Blue/white diagonal stripe close-up | 620×928 | thumb | **ours** | thumb (texture) | thumb only |
| B15 | Proposal deck s.4 | Tribal-print beach towel on a rattan chair | 591×884 | thumb | **ours** | thumb | thumb only |
| B16 | Proposal deck s.5 | Magenta velour towel, coloured stack | 498×744 | thumb | **ours** | thumb | thumb only |
| B17 | Proposal deck s.5 | Pink pareo with sunglasses | 442×512 | thumb | **ours** | duplicate of C22 (C22 is bigger) | drop (duplicate) |
| B18 | Proposal deck s.5 | Pink jacquard close-up | 578×864 | thumb | **ours** | thumb (texture) | thumb only |
| B19 | Proposal deck s.5 | Blue jacquard beach towel on a hook | 591×884 | thumb | **ours** | thumb | thumb only |
| B20 | Proposal deck s.6 | Pink striped pareo on a chair by a pool | 537×640 | thumb | **ours** | excluded: pool backdrop | drop (pool) |
| B21 | Proposal deck s.6 | Navy velour beach towel on sand | 591×884 | thumb | **ours** | thumb | thumb only |
| B22 | Proposal deck s.6 | Blue jacquard beach towel on sand, flip-flops | 527×788 | thumb | **ours** | thumb | thumb only |
| B23 | Proposal deck s.6 | Pink and blue velour towels | 564×843 | thumb | **ours** | thumb | thumb only |
| B24 | Proposal deck s.6 | Blue/white pareo over a rattan chair | 551×824 | thumb | **ours** | thumb | thumb only |
| B25 | Proposal deck s.6 | Pink striped pareo in a garden | 471×640 | thumb | **ours** | already in the library as `pareo-pink-garden` (2870 px original) | thumb only |
| B26 | Proposal deck s.6 | Red velour towel, bright stack | 621×929 | thumb | **ours** | thumb | thumb only |
| B27 | Proposal deck s.6 | Teal and sand pareo with fringe | 540×807 | thumb | **ours** | thumb | thumb only |
| B28 | Proposal deck s.7 | Bread-print kitchen towel on a hook | 591×884 | thumb | **ours** | thumb; duplicates B34/B54 by layout only, check | drop (duplicate) |
| B29 | Proposal deck s.7 | Lilac kitchen towel, leaf print | 539×806 | thumb | **ours** | thumb | thumb only |
| B30 | Proposal deck s.7 | Orange coffee-print kitchen towel | 576×861 | thumb | **ours** | thumb | thumb only |
| B31 | Proposal deck s.8 | Olive terry towel, folded stack | 530×792 | thumb | **ours** | thumb | thumb only |
| B32 | Proposal deck s.8 | Blue terry towel on a hook | 591×884 | thumb | **ours** | thumb | thumb only |
| B33 | Proposal deck s.8 | Bread-print kitchen towel, flat | 527×789 | thumb | **ours** | thumb | thumb only |
| B34 | Proposal deck s.8 | Grey zebra kitchen towel on a hook | 591×884 | thumb | **ours** | thumb | thumb only |
| B35 | Proposal deck s.8 | Blue terry close-up | 574×858 | thumb | **ours** | thumb (texture) | thumb only |
| B36 | Proposal deck s.8 | Orange lobster kitchen towel | 564×843 | thumb | **ours** | thumb | thumb only |
| B37 | Proposal deck s.8 | Orange butterfly jacquard close-up | 591×884 | thumb | **ours** | thumb (texture) | thumb only |
| B38 | Proposal deck s.9 | Peach terry towel on a hook | 591×884 | thumb | **ours** | thumb | thumb only |
| B39 | Proposal deck s.9 | Navy towel under a shelf of folded towels | 591×884 | thumb | **ours** | thumb | thumb only |
| B40 | Proposal deck s.9 | Rust jacquard towel, folded stack | 533×798 | thumb | **ours** | thumb | thumb only |
| B41 | Proposal deck s.10 | Grey towel with dotted border | 591×884 | thumb | **ours** | thumb | thumb only |
| B42 | Proposal deck s.10 | Pale blue terry close-up | 623×932 | thumb | **ours** | thumb (texture) | thumb only |
| B43 | Proposal deck s.10 | Mauve towel under a shelf | 554×828 | thumb | **ours** | thumb | thumb only |
| B44 | Proposal deck s.10 | Orange towel with Greek-key border | 591×884 | thumb | **ours** | thumb | thumb only |
| B45 | Proposal deck s.10 | Sand terry close-up | 636×951 | thumb | **ours** | thumb (texture) | thumb only |
| B46 | Proposal deck s.10 | Red terry close-up | 627×938 | thumb | **ours** | thumb (texture) | thumb only |
| B47 | Proposal deck s.10 | Pale pink towel under a shelf | 575×860 | thumb | **ours** | thumb | thumb only |
| B48 | Proposal deck s.11 | Fish-print kitchen towels | 591×884 | thumb | **ours** | thumb | thumb only |
| B49 | Proposal deck s.11 | Green/yellow waffle close-up | 556×832 | thumb | **ours** | thumb (texture) | thumb only |
| B50 | Proposal deck s.11 | Red/white check kitchen towel on a hook | 591×884 | thumb | **ours** | thumb | thumb only |
| B51 | Proposal deck s.12 | Navy/white check kitchen towel on a hook | 568×849 | thumb | **ours** | thumb | thumb only |
| B52 | Proposal deck s.12 | Stacked check kitchen towels on a table | 837×443 | card | **unsure** | card (837 wide), landscape; styled lifestyle shot | drop (unsure) |
| B53 | Proposal deck s.12 | Red gingham kitchen towels with hearts | 640×573 | thumb | **unsure** | thumb | drop (unsure) |
| B54 | Proposal deck s.12 | Fish-print kitchen towel on a hook | 591×884 | thumb | **ours** | thumb | thumb only |
| B55 | Proposal deck s.12 | Blue gingham kitchen towel | 517×774 | thumb | **ours** | thumb | thumb only |
| B56 | Proposal deck s.12 | Waffle kitchen towels with red print, table | 768×505 | thumb | **unsure** | thumb | drop (unsure) |
| B57 | Proposal deck s.12 | Pink waffle kitchen towels with heart print | 650×967 | thumb | **unsure** | thumb | drop (unsure) |
| B58 | Proposal deck s.13,14 | White towel with candles (spa) | 800×571 | card | **stock** | same as C09 | drop (duplicate) |
| B59 | Proposal deck s.13 | Stacked white hotel towels, jacquard band | 640×480 | thumb | **stock** | already in the library as `stock-hotel-jacquard` | drop (stock) |
| B60 | Proposal deck s.13 | White towels with lilies | 640×640 | thumb | **stock** | already in the library as `stock-hotel-lilies` | drop (stock) |
| B61 | Proposal deck s.14 | Stacked white hotel towels (variant of B59) | 768×576 | thumb | **stock** | duplicate | drop (duplicate) |
| B62 | Proposal deck s.14 | White towels, cotton bolls, candle | 501×751 | thumb | **stock** | same as C10 | drop (duplicate) |
| B63 | Proposal deck s.14 | White towel border close-up | 459×289 | thumb | **unsure** | thumb | drop (unsure) |
| B64 | Proposal deck s.14 | White towels at a bedside | 425×640 | thumb | **stock** | already in the library as `stock-hotel-bedside` | drop (stock) |
| B65 | Proposal deck s.14 | Rolled white towels on a bed | 768×512 | thumb | **stock** | same as C12 | drop (duplicate) |
| B66 | Proposal deck s.14 | Rolled towel with orchids | 820×820 | card | **stock** | same as C07 | drop (duplicate) |
| B67 | Proposal deck s.15 | Red velour poncho on a mannequin, crop | 721×1082 | thumb | **ours** | thumb | thumb only |
| B68 | Proposal deck s.15 | Pink/cream striped poncho on a mannequin, showroom | 1007×1510 | card | **ours** | card: Poncho page | use (card) |
| B69 | Proposal deck s.15 | Red hooded poncho, showroom | 749×1124 | thumb | **ours** | thumb | thumb only |
| B70 | Proposal deck s.15 | Red poncho with fringe, showroom | 664×996 | thumb | **ours** | thumb | thumb only |
| B71 | Proposal deck s.15 | Striped poncho, front, showroom | 1124×1685 | card | **ours** | card: Poncho page hero candidate (1124 wide) | use (card) |
| B72 | Proposal deck s.15 | Striped poncho, side, showroom | 1124×1685 | card | **ours** | card: Poncho page | use (card) |
| B73 | Proposal deck s.16 | White robes on hangers | 820×546 | card | **stock** | same family as C05 | drop (stock) |
| B74 | Proposal deck s.16 | Navy jacquard bathrobe on a mannequin | 410×615 | thumb | **ours** | thumb | thumb only |
| B75 | Proposal deck s.16 | White terry bathrobe, dark backdrop | 451×800 | thumb | **unsure** | thumb | drop (unsure) |
| B76 | Proposal deck s.16 | Red/navy geometric bathrobe | 572×855 | thumb | **ours** | thumb | thumb only |
| B77 | Proposal deck s.16 | Navy/red bathrobe | 544×814 | thumb | **ours** | thumb | thumb only |
| B78 | Proposal deck s.16 | Grey geometric bathrobe on a hanger | 563×842 | thumb | **ours** | thumb | thumb only |
| B79 | Proposal deck s.16 | Beige patterned bathrobe on a hanger | 569×850 | thumb | **ours** | thumb | thumb only |
| B80 | Proposal deck s.17 | Cotton bolls on a white towel | 1230×821 | card | **stock** | drop: generic | drop (stock) |
| B81 | Proposal deck s.18 | Fair stand, greyed (duplicate of B01) | 2808×1872 | hero | **ours** | duplicate | drop (duplicate) |

## C: SEHELY Collection PDF (2021)

| ID | Source | Subject | Size | Tier | Owner | Notes / suggested use | Status |
|---|---|---|---|---|---|---|---|
| C01 | Collection PDF p.2 | Orange beach towel with a daisy | 733×490 | thumb | **ours** | thumb (733 wide) | thumb only |
| C02 | Collection PDF p.2 | Orange beach towel on a chair by a pool | 954×1280 | card | **ours** | excluded: pool backdrop | drop (pool) |
| C03 | Collection PDF p.3 | Striped beach towel with a toy sailboat | 1199×1652 | card | **ours** | card (1199 wide) | use (card) |
| C04 | Collection PDF p.3 | Green beach towel on a chair by a pool | 907×1280 | card | **ours** | original already in `photos-src` as `beach-green-chair` (not placed on any page); pool | drop (pool) |
| C05 | Collection PDF p.4 | White robes on hangers | 1115×1000 | card | **unsure** | card (1115 wide); looks like stock | drop (unsure) |
| C06 | Collection PDF p.4 | Model in a white hooded robe | 1009×1500 | card | **stock** | drop: model shot | drop (stock) |
| C07 | Collection PDF p.5 | Rolled towel with orchids | 1650×1650 | hero | **stock** | drop | drop (stock) |
| C08 | Collection PDF p.5 | White towels with lilies | 1649×1649 | hero | **stock** | already in the library as `stock-hotel-lilies` | drop (stock) |
| C09 | Collection PDF p.6 | White towel with candles (spa) | 1788×1650 | hero | **stock** | hero size (1788) but stock | drop (stock) |
| C10 | Collection PDF p.6 | White towels, cotton, candle | 626×938 | thumb | **stock** | drop | drop (stock) |
| C11 | Collection PDF p.7 | White towels at a bedside | 850×1280 | card | **stock** | already in the library as `stock-hotel-bedside` | drop (stock) |
| C12 | Collection PDF p.7 | Rolled white towels on a bed | 1280×853 | card | **stock** | card size, stock | drop (stock) |
| C13 | Collection PDF p.8 | Rolled towel with rose border | 929×1280 | card | **ours** | card (929 wide) | use (card) |
| C14 | Collection PDF p.8 | Pink jacquard towels with a loofah | 853×1280 | card | **ours** | already in the library as `bath-pink-jacquard` | use (card) |
| C15 | Collection PDF p.9 | White towel with green border, coloured stack | 930×1280 | card | **ours** | card (930 wide) | use (card) |
| C16 | Collection PDF p.9 | Mustard jacquard towel, stacked colours | 835×1280 | card | **ours** | card (835 wide) | use (card) |
| C17 | Collection PDF p.10 | Red circle-jacquard bath towels | 1000×667 | card | **ours** | card (1000 wide) | use (card) |
| C18 | Collection PDF p.11 | Beige jacquard towels by a basin | 1000×667 | card | **ours** | card (1000 wide) | use (card) |
| C19 | Collection PDF p.12 | Check kitchen towels with a cooking pot | 1573×1496 | card | **ours** | card (1573 wide); near hero | use (card) |
| C20 | Collection PDF p.12 | Orange kitchen towels hanging | 1163×1649 | card | **ours** | already in the library as `kitchen-orange-chef` | use (card) |
| C21 | Collection PDF p.13 | Aqua pareo on a chair by a pool | 938×1280 | card | **ours** | original already in `photos-src` as `pareo-aqua-chair` (not placed on any page); pool | drop (pool) |
| C22 | Collection PDF p.13 | Pink pareo with sunglasses | 1104×1280 | card | **ours** | card (1104 wide); B17 is the small copy | use (card) |
| C23 | Collection PDF p.14 | Collage: border towels with the Sehely logo | 1131×1029 | card | **ours** | card size but a collage; drop as a photo | use (card) |
| C24 | Collection PDF p.14 | Collage: pink bath set | 1131×1029 | card | **ours** | collage; drop | use (card) |
| C25 | Collection PDF p.15 | Collage: grey and pastel lace-border towels | 1131×1029 | card | **ours** | collage; drop | use (card) |
| C26 | Collection PDF p.15 | Collage: bath set with flowers | 1131×1029 | card | **ours** | collage; drop | use (card) |
| C27 | Collection PDF p.16 | Yellow jacquard napkin, table setting | 1181×791 | card | **ours** | card (1181 wide); table linen, not a current line | use (card) |
| C28 | Collection PDF p.17 | Kitchen towels hanging, trio | 896×1280 | card | **ours** | already in the library as `kitchen-hanging-trio` | use (card) |
| C29 | Collection PDF p.17 | Brown and cream kitchen towels hanging | 834×1280 | card | **ours** | card (834 wide) | use (card) |

## P: SEHELY Catalogue 2015 (= `SEHELY profile.pdf`, byte-identical)

Each page is one flat 2026×844 image: text and photos baked together. Any photo is a **crop**, at most about 1000 px wide, so card tier at best. Saved as `photos-src/intake/catalogue-2015-pages/P01–P17.jpg`.

| Page | Content | Owner | Notes | Status |
|---|---|---|---|---|
| P01 | Cover: logo, 3 small photos, old address and phones | ours | text source only | reference only |
| P02 | Cotton-boll cover, index | – | drop | reference only |
| P03 | Introduction: sewing-foot close-up, striped towels on a hemming line, beige jacquard | ours | the hemming-line photo is similar to A24; text source | reference only |
| P04 | Dyeing sector: technicians in the lab, yarn carriers | ours | **only people in any photo**; crop about 800 px; 11 years old | reference only |
| P05 | Warping sector: pink and green cones | ours | crop; A10/A12 are newer | reference only |
| P06 | Weaving sector: pink floral jacquard on the loom | ours | same shot as A04, which is smaller | reference only |
| P07 | Shearing sector | ours | crop | reference only |
| P08 | Finishing sector: sewing room, inspector with a zebra towel | ours | people; crop | reference only |
| P09–P15 | Beach, hammam, bath, bathrobe, kitchen product spreads | ours/stock mix | product photos are older versions of C-series shots | reference only |
| P16 | Hotel towels with lilies | stock | same as C08 | reference only |
| P17 | Certificate scans (thumbnails) | – | no scans on the site (your notes); drop | reference only |

## Not photos (kept for reference only)

- `Color card - Aktan.pdf`: 9 scanned yarn-card pages, 3507×2480. Used for `colours.mjs` (see the facts ledger, Colours).
- 12 WhatsApp photos of the towel swatch boards (720–901 px): swatch reference only.
- `IMG_4571/4573/4574.HEIC`: your handwritten notes.
