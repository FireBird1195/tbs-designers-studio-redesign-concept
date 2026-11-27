# Design plan v6: "Clear like a product page"

## Why v3–v5 failed (self-review against the skill's default clusters)
- v3–v5 fell into the **cream background + serif + terracotta accent** cluster, plus the template chrome: tracked mono eyebrows, middle-dot meta strings, numbered 01/02/03 labels, one accented italic word in every headline and fade-up on every section.
- v5 put cleverness ahead of comprehension. A first-time visitor had to decode a sentence with images inside it and a menu labelled "Index" before learning what the studio does.

## Operator direction (27 Nov 2026)
"Think from a user's perspective viewing this website for the first time, like an Apple website."

## The one idea
Every screen answers one question a first-time visitor has, in plain words, with the work shown large:
1. What is this? 2. What can they do for me? 3. How does it work? 4. Is their work good? 5. Do clients trust them? 6. How do I start?

## Principles (this, not that)
- One message per screen, **not** dense multi-column sections.
- The photography is the hero, **not** decoration around text.
- Plain, direct headlines, **not** clever wordplay or italic accent words.
- One typeface (Switzer) in a few sizes and weights, **not** serif plus mono chrome.

## Tokens
| Role | Value |
|---|---|
| Page | #ffffff |
| Alternate section | #f5f5f4 |
| Dark section | #111111 |
| Text | #1d1d1b |
| Secondary text | #6b6b66 (AA on white and #f5f5f4) |
| Link and action | #1d1d1b, with underline on hover; primary button is black |

Type, all Switzer:
- Hero: 48–80px, weight 600, tracking -0.03em
- Section headline: 40–64px, weight 600
- Tile title: 28–40px, weight 600
- Sub-headline: 19–24px, weight 400
- Body: 17px

The accent colour comes only from the photography.

## Layout
- **Desktop:** slim translucent global nav → centred hero text with a large rounded image underneath → 2×2 service tiles (each a request, with a "talk to us" link that pre-selects the form) → dark horizontal scroller of the deliverables "from sketch to site" → full-bleed project feature → one testimonial at a time → contact with two big actions (call / email) plus a short form → small footer.
- **Phone:** the same order. Tiles go to one column with the image kept, the scroller becomes swipeable, and the nav collapses into a sheet.
- **Project page:** sticky local nav (title + Overview / Gallery / Details + "Start a project") → hero → statement → alternating image/text features → gallery with lightbox → details table → next step.
