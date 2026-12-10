# Image list

Your images go in `assets/raw/` (your own photos) and `assets/raw/freepik/` (Freepik downloads). Name each file after its ID below, e.g. `H1-portrait.jpg` or `freepik/F3-wienzeile.jpg`. The build converts everything to WebP with srcset.

## Ground rules
1. **No clichés:** no gavels (Austrian courts don't use them), no scales of justice or Justitia, no rows of law books, no handshakes, no paragraph-sign graphics, no globe-with-passport collages, no "business people pointing at a laptop".
2. **No stock people shown as the team or as clients.** The team section uses unnamed `[PLATZHALTER]` cards with a neutral monogram or silhouette (SVG), not stock faces, because those would be misleading (§ 47 (2) RL-BA: "wahr"). Stock people may appear only as clearly illustrative mood images.
3. **No AI-generated images of people.** Freepik labels AI images; tick the "Exclude AI-generated" filter. AI images of buildings or textures are fine, but they must not show a specific real place, because that would misrepresent it.
4. **No fear or distress images:** no border fences, police, deportation, tears or crowds of refugees. § 47 (3) Z 3 RL-BA forbids exploiting someone's distress. The mood is calm, dignified, everyday and Viennese.
5. **Licence:**
   - Freepik **Free**: attribution is required (e.g. "Bild: <Autor> / Freepik"). The build adds it automatically to the image credits in the Impressum, if you note the author and URL per image in `assets/raw/freepik/credits.txt`.
   - Freepik **Premium**: no attribution required. Keep the licence certificate (PDF from your Freepik download history) for each image.
   - `[ZU BESTÄTIGEN: Free or Premium per image]`
6. **Format:** landscape at least 2400 px wide (hero) or 1600 px (sections); JPG or PNG; no watermark.

---

## A. Own photos (from Dr. Akyürek; no stock substitute)

| ID | Motif | Use | Notes |
|---|---|---|---|
| H1 | **Portrait of Dr. Akyürek**, chest-up, looking at the camera, natural light, calm background (office or a Viennese facade, out of focus). Landscape **and** portrait versions | Home hero (LCP image, `fetchpriority="high"`), About page | **The most important image on the site** (faces build trust: Cyr et al. 2009). The 2021 photo on lawpoint.at belongs to lawpoint and its rights are unclear: `[ZU BESTÄTIGEN: new photo or written approval]` |
| H2 | Second portrait, more informal: at his desk, or in conversation (seen from the side) | About page, "Wie ich arbeite" (how I work) section | Optional |
| H3 | **Building entrance, Köstlergasse 1** (door and house number, street level) | Contact page, next to the directions | Makes the office easy to find. `[ZU BESTÄTIGEN: Is photographing the building allowed?]` |
| H4 | Office or meeting room (empty, tidy, daylight) | Contact page or "Ablauf" (process) section | Optional. No visible files or client names |
| H5 | Teaching or a lecture (a real occasion, e.g. at Universität Salzburg) | About page, "Lehre & Publikationen" (teaching and publications) | Optional; only with the right to use it |

Without H1, the demo uses a neutral monogram placeholder (no stock face) labelled `[PLATZHALTER: Porträt Dr. Akyürek]`.

## B. Freepik images

| ID | Freepik search terms (exactly as written) | Use | Look for | Avoid |
|---|---|---|---|---|
| F1 | `vienna jugendstil facade detail` · `vienna art nouveau building facade` | Home, background of the hero or a band between sections (behind text: darkened and soft) | Facade detail, morning light, a lot of calm space | Tourist panoramas (Stephansdom, Riesenrad), Schönbrunn |
| F2 | `vienna wienzeile street morning` · `vienna naschmarkt early morning empty` | Home "Standort 1060" (location) band, Contact page | The neighbourhood around the office (Wienzeile / Naschmarkt is next to the Köstlergasse), everyday, no crowds | Market stalls with legible brand names |
| F3 | `family at home kitchen table documents` · `couple reviewing paperwork at home natural light` | Fremdenrecht page, section "Familienzusammenführung" (family reunification) | Calm, everyday, diverse but not staged; faces may be blurred or turned away | Exaggerated joy, hugs at the airport, children crying |
| F4 | `woman reading letter at home window light` · `person reading official letter calm` | Staatsbürgerschaft page, "Wenn das Verfahren zu lange dauert" (when it takes too long) | Concentration, not despair | Stress poses, hands on the face |
| F5 | `small business founder workshop austria` · `team meeting small company office daylight` | Fremdenrecht page, "Für Unternehmen: Betriebsansiedelung" (for businesses) | A real working environment (workshop, studio, lab), not a corporate glass tower | Handshakes, men in suits around a laptop |
| F6 | `skilled worker portrait workplace` · `engineer at work natural light` | Fremdenrecht page, "Rot-Weiß-Rot-Karte" | A skilled worker at their workplace, dignified | Helmet-and-thumbs-up stock |
| F7 | `vienna tram street everyday` · `vienna public transport tram` | Staatsbürgerschaft page, intro ("Leben in Wien", life in Vienna) | Everyday Vienna, shows belonging | – |
| F8 | `paper texture subtle off white` · `fine linen paper texture` | Optional: background texture for the quote or FAQ section | Very subtle, can be tiled | Heavy parchment or "old paper" look |

## C. No photo needed (built as SVG or CSS)

| ID | What | How |
|---|---|---|
| S1 | Icons for the process steps and practice-area tiles | Custom line icons as inline SVG (no icon font, no CDN) |
| S2 | `[PLATZHALTER]` team cards | Monogram or silhouette SVG plus the text "[PLATZHALTER: Teammitglied]" |
| S3 | Map preview for the two-click solution | A stylised static SVG map (no tiles from a server) plus a button "Karte laden (OpenStreetMap)". The provider loads only after the click |
| S4 | Open Graph / social preview image (1200×630) | Generated from the brand colours, name and portrait H1 (once available) |
| S5 | Favicon | Monogram "MA" or "A" as SVG plus PNG fallbacks |

---

## Quick checklist
- [ ] H1 portrait (landscape and portrait) – **required**
- [ ] H3 building entrance – recommended
- [ ] F1 and F2 (Vienna, location) – recommended
- [ ] F3–F6 (practice pages) – recommended
- [ ] `assets/raw/freepik/credits.txt` with ID, author, Freepik URL, and Free or Premium per image
