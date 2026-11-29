# v2 phone plan: the process carousel and page length

Written 2026-11-29. Scope: the v2 home page at phone width (390 × 844), English and Arabic. Desktop is approved and should not change, apart from shared fixes that also hold there.

## Review and status (2026-11-29, local session)

Both sections are built in `v2/`. They are not published. Where this section and the plan below disagree, this section is right.

**Result at 390 × 844 in Chromium:** English went from 7,772 to 5,790 px (25% shorter), Arabic from 7,303 to 5,459 px. These are whole-document heights. The 7,700 below leaves out the 65 px header. The chapter is 745 px tall. Card 4 no longer rests 71 px off. All four cards align, with their photos loaded, in Chromium, Firefox and WebKit, in both languages. The 1440 px screenshots (EN and AR home, held chapter, quote page) are pixel-identical to before. axe finds nothing on either phone home page. Not tested on a real phone. The blank card 4 photo did not reproduce in any engine.

**Corrections to the carousel section**
- `.chapter__rail` is the desktop progress bar: four empty `<i>`, `aria-hidden`, after the steps. It cannot become a row of buttons, so the phone rail is a new element, `.chapter__nav`.
- The accent thread (1.92:1), ink (1.78:1) and muted (1.52:1) all fail on the teal. The rail is cream.
- A `100%` card is 374 px wide once the end padding goes, so the width is `calc(100% - var(--gutter))`. A gutter-wide `::after` plus the flex gap adds extra scroll, so the spacer takes no width.
- Progress is the signed scroll divided by the distance between cards. `Math.abs(scrollLeft)` reads the iOS bounce as progress, and `scrollWidth` depends on the spacer.
- The photo moves 4% each way inside a 108% image. The packing photo is only 780 px wide, so more would enlarge it past its pixels at 2x.
- No carousel or slide roles. `role="group"` on an `li` breaks the list, which already announces the position, and the same markup is not a carousel on desktop.
- Photos turn eager in script, one screen early and on phones only. Eager in the HTML would also download them, hidden, on desktop.
- The 820 px limit cannot be met by the carousel alone (857 px). It needs the spacing change.

**Corrections to the page-length section**
- The listed savings add up to 1,470 px, which gives 6,230 px, not 6,000, and misses the 6,100 limit.
- 56 px band padding plus a 40 px gap is 96 px, over the 80 px limit. Band padding is 40 px. The gap after the mill band was 152 px, not 168.
- The spacing tokens are shared by every page, so the new values apply only under `:root:has(.hero--mosaic)`. The footer is shared, so its folds and padding change on phones on every page. The 44 px wordmark height does too.
- The hotel and distributor photos were 4:3 and 1:1, not 3:2 (an `:nth-child` rule won).
- "To publish" pills are the same tone as the evidence field, so there they use the card tone.
- CSS cannot reliably hold `<details>` open on desktop, and "Buyers and range" would reorder the desktop columns. The folds are buttons with `aria-expanded`, paired in the existing order: "Buyers and the mill" and "Range and company". Arabic has one short group, so it has no fold.
- Extra fix: `.bleed { min-height: 56svh }` overrode the woven band's own `min-height: 0` and left empty space under the label.
- The header Quote button shows from 345 px wide. Below that there is no room, so the menu has it.

**Preview:** the folder above the repo only works if the clone is named `aktan-misr-prototypes`. For any other name, route the files from disk in Playwright. Programmatic `scrollBy` sticks on a card in Chromium because of `scroll-snap-stop`, so test with taps, swipes, keys or `scrollTo`. Use viewport screenshots: capturing an element taller than the screen paints the carousel mid-scroll.

## Where things stand (before this work)

- Source: `v2/_src/` (`pages-en.mjs`, `pages-ar.mjs`, `lib.mjs`, `build.mjs`). Styles: `v2/assets/tokens.css`, `base.css`, `styles.css`, `phone.css` (phone rules live in its `@media (max-width: 40rem)` block). Script: `v2/assets/site.js`.
- Build with `node v2/_src/build.mjs`. The output HTML is committed. GitHub Pages publishes `main` to `https://aymanohm.github.io/aktan-misr-prototypes/v2/`.
- Preview locally by serving the folder above the repo (asset paths start with `/aktan-misr-prototypes/v2/`), for example `python3 -m http.server 8766 --directory ..` and then `http://localhost:8766/aktan-misr-prototypes/v2/`.
- Rules from earlier rounds that still hold:
  - Taste comes before speed. Refine an effect before removing it.
  - Keep the hero swatch as it is.
  - No video or clips.
  - Motion goes only where it means something.
  - Check every change in Chromium, Firefox and WebKit, in EN and AR, at 1440 and 390.

## 1. The process carousel (phone only)

### What is wrong (measured)

![The four snap positions as they are now](v2-phone-carousel-now.png)

The cards are 80% wide (286 px) with a 12 px gap, which leaves 76 px of the next card on screen. That 76 px is not a deliberate peek:

1. **A slice of a photo and half a word.** The peek shows "2 Dy", "3 Fi" and "4 Pa", plus an arbitrary crop of the next photo. It reads as a layout error, not as an invitation to swipe.
2. **The last card cannot reach its snap point.** The track is 1214 px wide, so the furthest it scrolls is 824 px, but card 4 needs 895 px to align with the gutter. The track stops short, card 4 sits 71 px right of the column, and a sliver of card 3 shows on the left. Every other snap position aligns; this one never can. The spec allows it ("unreachable snap position"), but it looks broken.
3. **Card 4's photo was still blank** after the swipe in the test run. It is a lazy image inside a horizontal scroller. This needs confirming on a real phone, but the fix is cheap either way (see below).
4. **Nothing says where you are.** There is no count, progress or step names, and the rail the desktop chapter uses (`.chapter__rail`) is unused on phones.

### What the research says

- People on touch screens swipe a carousel without being told to (NN/g, Mobile carousels). Carousels on phones should hold few items; four is fine (Contentsquare puts the best number at four).
- Many users never get past the first card (Baymard). So **the step names must be visible without swiping**. A carousel that hides three of the four steps behind a gesture fails that test, and the peek is today the only hint that more exists.
- Google's Material 3 carousel research varied the size of the peeking item and found it changes how clearly people see that there is more. The point is to *design* the peek, not leave whatever the width rounds to.
- Scroll snap: make every snap position reachable, usually by padding the scroller. Safari has a long-standing bug where horizontal end padding on the scroller is ignored, so the end space has to come from a pseudo-element or a margin on the last item, not from `padding-inline-end` alone (WebKit 236142 and 241461).
- Never auto-advance on a phone. It moves the card while the reader is still reading or tapping (Baymard, UX Planet).

### Recommendation: a "loom" carousel with a step rail

Show one step at a time at full width, with a step rail above it and a scroll-linked sweep. This is the same idea as the desktop chapter (steps held while the photo changes), resized for a thumb.

1. **Step rail on top** (`1 Weaving · 2 Dyeing · 3 Finishing · 4 Packing`). On a 358 px column all four names fit as small caps in one line. This answers Baymard: every step is visible without a swipe. The active name is ink and the others are muted. One thread line (a 2 px accent rule) sits under the rail and slides and resizes to the active name. Tapping a name scrolls to its card. This reuses the `.chapter__rail` element, so it is restyled, not new markup.
2. **Cards are the full column width.** Each card is `100%` of the column, the gap equals the gutter (16 px), and the scroller runs full-bleed with `padding-inline: gutter`. Neighbours then sit exactly off-screen, so you never see a slice of another photo or a cut word. End space comes from a `::after` spacer the width of the gutter, which works around the WebKit bug and makes card 4 reachable. Snap stays `x mandatory`, `scroll-snap-stop: always`.
3. **Motion while you swipe (scroll-linked, not timed).** As the track moves, each photo's image shifts about 8% inside its frame, slower than the card (a small parallax, like cloth pulled across a table). Each card's caption fades and lifts in as its card reaches about 60% on screen, and the rail's thread glides between names in step with your finger. The motion follows the hand and does nothing on its own, so it stays in the "dynamic, not overbearing" register of the hero swatch.
   - Implement it in `site.js` with one `scroll` listener on the track, throttled with `requestAnimationFrame`. It writes a progress value `--p` (0 to 3) on the track and a per-card `--d` (distance from centre, -1 to 1). CSS does the rest: `translate` on the `img`, `opacity`/`translate` on the caption, `translate`/`width` on the thread.
   - Don't use CSS `animation-timeline: view()`, because Firefox still lacks it and the motion would be missing there.
4. **A count for screen readers and keyboards.** Keep `tabindex="0"` and the `aria-label` from `markScrollable`. Add `aria-roledescription="carousel"` on the section, and on each `li` `role="group"`, `aria-roledescription="slide"` and `aria-label="2 of 4: Dyeing"`. Rail names become real buttons (`aria-controls` pointing at the track, `aria-current="step"` on the active one). Left and right arrow keys on the track move one card.
5. **Load all four photos.** Set `loading="eager"` on the chapter pictures for phones, or switch to eager as the section nears the viewport. The chapter crops are about 30–100 KB each as AVIF at 800w, so loading all four is cheap.
6. **RTL.** In Arabic the track runs right to left: rail order, swipe direction and thread direction all flip. `scrollLeft` is negative in RTL in every current engine. Compute progress as `Math.abs(scrollLeft) / (scrollWidth - clientWidth) * 3`.
7. **Reduced motion.** Keep snapping and the rail. Drop the parallax and the caption lift, and move the thread without a transition.

**Considered and rejected:**
- *A Material-style "multi-browse" layout* (the next card shrunk to a narrow strip). It is elegant on native, but it needs per-frame width animation of every card and makes the crop of the small strip arbitrary again.
- *Stacking the four steps vertically.* That costs about 1,300 px, which works against goal 2.
- *Keeping the 80% peek and only fixing the last snap.* It fixes the bug but leaves the cut-word look.

**Done when:**
- Every snap position aligns to the gutter in all three engines.
- Card 4's photo is loaded before you reach it.
- The rail tracks the swipe both ways.
- AR mirrors correctly.
- No horizontal page scroll.
- The section stays at or under 820 px tall (it is 791 px now).

## 2. Page length on phones

### Measured (390 × 844, EN home)

| Section | Height | Screens | Of which padding/margins |
|---|---|---|---|
| Hero | 726 | 0.86 | 56 |
| Your brand, made in our mill | 929 | 1.10 | 72 |
| What one mill controls (band) | 791 | 0.94 | 264 |
| Six families | 1,062 | 1.26 | 56 |
| Woven band (bleed) | 473 | 0.56 | 72 |
| The evidence buyers ask for | 989 | 1.17 | 264 |
| Also for hotels and distributors | 1,229 | 1.46 | 56 |
| Since 1956 | 420 | 0.50 | 72 |
| Footer | 800 | 0.95 | 208 |
| **Total** | **7,700** | **9.2** | **about 1,120 of pure spacing** |

The desktop page is 11.3 screens, so the phone page is not long in screens. It *feels* long because:

- **Each phone screen carries less.** Desktop lays text beside a photo; phone stacks them, so every section becomes "heading, lead, big photo, link" in a single file. Nine sections with the same rhythm read as one long, even scroll.
- **The spacing never scaled.** The teal band and the evidence field still use `--space-3xl` (96 px) top and bottom, on top of a 72 px section gap. Between the mill band and the next heading the reader scrolls past 168 px of blank. About 15% of the page is padding.
- **The hotels/distributors section is two full photo cards** (3:2, about 310 px each) for what is a side door for a secondary audience.
- **The footer is a second page.** It has a contact block, four link groups in two columns of 44 px rows, and a big CTA line, which comes to 800 px.
- **One link repeats.** "How private label works" appears in the hero and again at the end of the next section, one screen apart.

### What the research says

- People do scroll, but attention drops sharply after the first screen. In NN/g's 2018 eyetracking, 57% of viewing time was above the fold and 74% in the first two screenfuls. Length is not the enemy; flat, even-weight length is. What matters is what sits in screens 1–2 and that the rest is easy to skim.
- On phones, long pages hurt mainly when people lose their place or can't reach the action. The remedies NN/g recommends are progressive disclosure (accordions) for *supplementary* content, while key value statements stay visible.
- B2B buyers on a phone are mostly checking: "who is this, can they make my thing, can I trust them, how do I contact them". Dense, scannable sections serve that better than a magazine pace. Desktop can afford the magazine pace because each screen holds more.
- Keep the primary action reachable all the way down a long page. A persistent header action is the usual answer and is less intrusive than a floating button.

### Recommendation (target about 6,000 px and 7 screens, 22% shorter, nothing removed)

The changes are listed in order of payoff per unit of risk. Every one is phone-only (`max-width: 40rem`) unless marked.

1. **A phone spacing scale** (saves about 380 px). Add `--band-pad` (96 px desktop, 56 px phone) and use it for `.band`, `section.field` and `.foot`. Drop `--section-gap` to 56 px and `--section-gap-s` to 40 px on phones. Where a coloured band follows a section, its own padding already separates them, so the margin before a band drops to `--section-gap-s`. The rhythm still breathes; it just stops counting twice.
2. **Hotels and distributors as two media rows** (saves about 480 px). On phones each audience becomes a row: a square photo of about 112 px on the start side, with the title, one line and the link beside it. These are secondary paths, so a compact, clearly tappable row (the whole row is the link, at least 44 px) is the honest weight. Desktop keeps the staggered photos.
3. **Evidence as a compact sheet** (saves about 220 px). On phones each row becomes two lines: the label and status pill on line one, the detail on line two. Remove the padded card inside the padded field (the sheet becomes the field's surface). The pills and "To publish" honesty stay.
4. **Footer folded** (saves about 250 px). Keep the contact block and CTA line. The four link groups become two short accordions (`<details>`, "Buyers and range", "The mill and company"), closed by default on phones and open on desktop. This is exactly the supplementary content NN/g says suits accordions. Link rows keep 44 px targets.
5. **The repeated link** (saves about 60 px). Drop "How private label works" from the end of "Your brand, made in our mill" on phones, because the hero already has it one screen above. Alternatively, keep it there and remove it from the hero; the hero is the stronger place.
6. **"Your brand" ruled list** (saves about 80 px). Tighten the three ruled facts (Design, Colour, Label and packing) to a 2-column label/value grid on phones, which is the same pattern as the spec sheets. Only if it still reads well at 390; otherwise skip.
7. **Quote in the header after the hero** (no length change, fixes reach). Once the hero's button scrolls away, a compact "Quote" button fades into the bar beside Menu (via `IntersectionObserver` on `.hero .btn`). That gives one persistent path to the action without a floating bar over the cloth. Hide it on the quote page itself.

**Keep as they are:**
- The hero (approved).
- The six family cards, which are the core of the offer and already two-up.
- The woven band, the one deliberate pause.
- The 1956 block, which is already short.

**Done when:**
- The EN phone home is at most 6,100 px, and AR is within 5% of that.
- No section has more than 80 px of blank above its heading.
- Every tap target is at least 44 px.
- Desktop screenshots are unchanged, apart from the footer accordions being open, which looks identical.
- No horizontal scroll, and contrast stays at 4.5:1 or better.

## 3. Order of work

1. Carousel (section 1): it is the most visible defect.
2. Spacing scale, then the hotels/distributors rows, the evidence sheet and the footer accordions (section 2, items 1–4). Measure after each.
3. The repeated link, the ruled list and the header quote button (items 5–7).
4. Apply everything to the Arabic page, run a full cross-engine pass, publish to `main`.

The test to repeat after each step is to measure section heights at 390 × 844 and screenshot each carousel snap. A Playwright script that prints each `main > section`'s height and `scrollWidth` is enough. The table above is the baseline.

## Sources

- [NN/g: Mobile carousels](https://www.nngroup.com/articles/mobile-carousels/)
- [Baymard: Homepage carousels](https://baymard.com/blog/homepage-carousel) and [carousel implementations on mobile](https://baymard.com/guidelines/957-carousel-implementations-on-mobile)
- [Material 3 carousel research](https://m2.material.io/blog/material-3-carousel-research-design)
- [Smashing: Designing better carousel UX](https://www.smashingmagazine.com/2022/04/designing-better-carousel-ux)
- [Contentsquare: Web carousel design](https://contentsquare.com/blog/web-carousels-design/)
- [Adrian Roselli: Horizontal scrolling containers are not a content strategy](https://adrianroselli.com/horizontal-scrolling-containers)
- [CSS Scroll Snap Level 1](https://www.w3.org/TR/css-scroll-snap-1/), [WebKit bug 236142](https://bugs.webkit.org/show_bug.cgi?id=236142), [WebKit bug 241461](https://bugs.webkit.org/show_bug.cgi?id=241461)
- [NN/g: Scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/)
- [NN/g: Accordions on mobile](https://www.nngroup.com/videos/accordions-on-mobile/) and [Accordions on desktop](https://www.nngroup.com/articles/accordions-on-desktop/)
