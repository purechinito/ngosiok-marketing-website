# Verified Brand Facts

## Voice rule (owner, 2026-12-22)

Never say or imply that we are the best, leading, premium, a pioneer, the
benchmark or better than competitors. Say instead that we work to make a very
good product and keep improving it. Facts a shopper can check, such as pack
weight, are fine. The word "best" may appear only in a shopper's own question
(the FAQ on the bihon buyer's guide), never as our answer.

Single source of truth for anything published about Ngosiok Marketing or Super Q.
Every fact here is traceable to the repo. **If a claim is not on this page and not
in `src/data/products.js`, it is unverified — ask before publishing it.**

## Company

| Fact | Value | Source |
|---|---|---|
| Company name | NGOSIOK MARKETING | `src/utils/constants.js` |
| Tagline | Quality Noodles Since 1945 | `src/utils/constants.js` |
| Founded (company) | 1945 | `src/utils/constants.js` |
| Office | 325 B. Aranas Street, Cebu City 6000, Philippines | `src/utils/constants.js` |
| Factory | Cansojong, Talisay City, Cebu, Philippines | `src/utils/constants.js` |
| Employees | ~200 | `src/utils/constants.js` |
| Email | sales@ngosiokmarketing.com | `src/utils/constants.js` |
| Phone | +63 (32) 2613233 to 2613235 | `src/utils/constants.js` |
| Fax | +63 (32) 2613577 to 2613578 | `src/utils/constants.js` |
| Mobile | +63 917 322 3234 | `src/utils/constants.js` |
| Site | https://www.ngosiokmarketing.com | `src/utils/constants.js` |

## The 1943 vs 1945 distinction — get this right

Both years are correct for **different events**. Do not use them interchangeably.

- **Early 1900s** — Lucio Ngosiok's father makes Chinese noodles in Fujian, China.
  He dies while his children are aged five and three; the business does not pass on.
  (Owner, 2026-12-22: do not publish the children's ages.)
- **1943** — Lucio Ngosiok ("Ngo Siok") starts noodle making in Cebu City during
  World War II, producing rice noodles by hand. This *heralded the start of the
  noodle industry in Cebu*.
- **Wartime** — business relocates repeatedly; briefly based in Bato, Leyte.
- **1945** — post-war **re-establishment** in Cebu. This is the company's stated
  founding year and the basis of "Since 1945" and "80+ years."
- **1973** — the patriarch passes; two descendants assume management.
- **Mid-1970s** — **Ngosiok Marketing** is established to represent four
  affiliated noodle companies.
- **Today** — nationwide distribution plus international export.

Source: `src/pages/About.jsx`.

**Rule:** public-facing heritage copy uses **1945** and "80+ years." Use 1943 only
when narrating the wartime origin story, and label it as such.

## Brand architecture

Ngosiok Marketing represents four affiliated companies:

- **Cornstarch-based noodles:** Super Q, Eagle VSP
- **Wheat-based Chinese noodles:** First Choice, Long Life

Additional brands in use:
- **Golden Q Bihon** — secondary/budget brand for Visayas and Mindanao.
- **Q1** — misua line.

Source: `src/data/products.js`, and the About page copy before 2026-12-22, when
the owner removed the four-companies paragraph from the public story.

## Product catalog (canonical list)

Slugs must match `src/data/products.js` exactly.

| Product | Slug | Category |
|---|---|---|
| Super Q Golden Bihon | `super-q-golden-bihon` | Cornstarch-based Noodles |
| Super Q Special Palabok | `super-q-special-palabok` | Cornstarch-based Noodles |
| Super Q Pancit Canton | `super-q-pancit-canton` | Wheat-based Noodles |
| Super Q Sotanghon | `super-q-sotanghon` | Vermicelli Noodles |
| Super Q Misua | `super-q-misua` | Wheat-based Noodles |
| Q1 Misua | `q1-misua` | Wheat-based Noodles |
| First Choice Fresh Japanese Ramen | `first-choice-fresh-japanese-ramen` | Wheat-based Noodles |
| First Choice Flat Japanese Noodles | `first-choice-flat-japanese-noodles` | Wheat-based Noodles |
| Long Life Pancit Canton | `long-life-pancit-canton` | Wheat-based Noodles |

## Purpose (owner, 2026-12-22)

The "why" is the Hokkien saying 一人一半，感情不散: share food and the bond
stays. People look for our noodles when they
come together to eat, and that is why we make them. Keep it short and plain.

## Logo and badges (owner, 2026-12-22)

- The company logo is the blue "NS" mark, `public/logo.png`. Do not use the old
  red and gold version.
- "Top Seller" badges are confirmed by the owner and stay.

## Verified product differentiators

These are the defensible, repo-sourced claims — the raw material for content.

**Super Q Golden Bihon** (the flagship, and the SEO priority):
- Cornstarch-based, not rice-based. Fine strands, natural yellow colour from the
  cornstarch, rectangular and compact in shape.
- Compactness gives **considerable yield** — a genuine cost argument for both
  households and food service.
- Cooks soft, smooth, and bouncy while retaining distinct bite.
- Made via a **proprietary process** in a **controlled environment**, minimising
  foreign matter from human handling and sun drying.
- Sold locally and internationally; private label accepted at volume.

**Super Q Special Palabok** — same cornstarch base as Golden Bihon, thicker
strand, longer cook time.

**Super Q Pancit Canton / Long Life Pancit Canton** — wheat-based, puffed by deep
frying the cooked noodles. Super Q is local + export; Long Life is local only.

**Super Q Sotanghon** — glass noodles, translucent, smooth; holds up without
going mushy. Neutral flavour, absorbs the dish. The pack is labeled
**"Mung Bean Vermicelli"** (source: product photo
`public/images/products/newproducts/sotanghon_vermicelli.jpg`).

## Declared net weight tolerance — read before any weighing claim

The Super Q Special Palabok pack is printed **"APPROX. NET WT. 1/2 KILO (± 5%)"**
(source: `public/images/products/newproducts/specialpalabok.jpg`). The brand's
own packaging therefore declares a ±5% tolerance on at least one product.

Any "weighing accuracy" claim must be consistent with that printed tolerance.
Do not publish a claim that Super Q packs are more accurate than competitors'
unless it rests on actual measured weights (pack count, scale, date, method)
recorded by the owner. A declared tolerance is a maximum, not a measurement.

**Misua (Super Q / Q1)** — flour-based, fine strands, circular shape. Used by
Chinese families for birthdays: long strands for long life, circular shape for
family reunion.

**First Choice Fresh Japanese Ramen** — also called Hokkien noodles. Dough prep,
cutting, cooking, oiling, cooling, packing. Limited shelf life, so distribution is
restricted to wet markets and supermarkets within reach of regular shipping.
Three fresh miki variants: Classic (regular), Mami (flat), Lomi (thick).

**First Choice Flat Japanese Noodles** — steam-cooked before packing. Resembles
instant noodles but is **not fried**.

## Company commitments (verified positioning)

- Automated production processes that support production quality.
- Constant improvement in taste, colour and texture. Do not say the company
  "revolutionized" bihon (owner, 2026-12-22).
- Distribution from Cebu across the Philippines and into international markets.

Removed by the owner on 2026-12-22: the "Customer Focus" / open feedback
commitment, and the world map of hub cities, which could not be verified. Do not
publish city lists, hub counts or shipping routes.

Source: `src/pages/About.jsx`.

## Social channels

- Facebook: https://www.facebook.com/p/Ngosiok-Marketing-Super-Q-Golden-Bihon-100063821509709/
- Instagram: https://www.instagram.com/superq_bihon/
- YouTube: https://www.youtube.com/c/SuperQBihon

## Owner-confirmed facts (Timothy, 2026-10-10)

- **Minimum order quantity:** one 20-foot container van, around 528 sacks.
  Sack contents differ by product (see `localPackaging` in `products.js`), so do
  not convert this to kilos or packs without asking.
- **Shelf life:** Super Q Golden Bihon is labeled 2 years from production. The
  product keeps far longer, but 2 years is the government's maximum for the
  label. **Publish "2 years" only** — never a longer figure. Not yet confirmed
  for other products; ask before stating shelf life for anything else.
- **SRP:** Super Q Golden Bihon 500 g pack, ₱50 (approximate, owner-confirmed).
- **Yield:** one 500 g pack of Super Q Golden Bihon feeds a minimum of 5 people
  (owner-confirmed 2026-10-10). Stored as `servings` in `products.js`. Phrase it
  as "at least 5"; do not extrapolate to other pack sizes or products.
  Stored as `srp` in `products.js`. No SRP is confirmed for any other product.

**Structured-data rule:** a product page emits `Product` JSON-LD only when its
entry in `products.js` has an `srp`. Without a price, review or rating Google
flags the Product snippet as invalid, and reviews must never be fabricated. To
give another product rich results, get its SRP confirmed and add `srp`.

## Owner-confirmed, 2026-10-16

- **Availability:** Super Q is sold in wet markets and grocery stores across the
  Philippines. Stores sometimes sell out between deliveries; the owner wants
  out-of-stock locations reported (form at `/where-to-buy`, emails sales@).
  Publish as "across the Philippines", not "every store".
- **Pack weight vs competitors:** in Metro Manila, competing bihon packs are
  usually 454 g (16 oz) or less. The Super Q Golden Bihon ½ kg pack is 500 g,
  about 10% (46 g) more. The owner invites the public to weigh packs themselves.
  Do not name competitor brands for this claim until the owner supplies
  brand-specific pack facts.
- **Scope the 500 g claim to the ½ kg pack.** Super Q Golden Bihon also ships a
  454 g pack: the photo `public/images/products/newproducts/goldenbihon.jpg`
  shows a Super Q "BUDGET PACK 16 oz" labeled 454 g, and export packaging lists
  454 g. Never write "Super Q packs are 500 g".
- **Tolerance math:** some packs print ±5%. 500 g × 0.95 = 475 g, still above a
  454 g pack at full weight. Safe to publish as worked arithmetic.
- **Price per gram:** ₱50 SRP ÷ 500 g = ₱0.10/g; ÷ 5 servings = ₱10 or less of
  noodles per serving. Derived only from the SRP and the owner-confirmed yield.

## Read off packaging photos, 2026-10-16

- **Golden Q Special Bihon** (`public/images/products/newproducts/specialbihon.jpg`):
  "APPROX. NET WT. 200g / 7.05 Oz (±5%)"; Cebuano taglines "Lami Kai'ni!" and
  "Saktong timbang, dekalidad ug limpyo" (exact weight, quality and clean).
  Composition is not stated — do not call it cornstarch or rice.
- **Super Q Golden Bihon "the Original!"** is printed on the pack in
  `public/images/products/ngosiok (1).jpg`.
- The Super Q Special Pancit Canton pack shows a **GMP mark** and another logo.
  **Not published.** Certifications stay unverified until the owner confirms.

- **Super Q Golden Bihon** packs are printed **"Cornstarch Sticks"**
  (`public/images/products/ngosiok (9).jpg`, `public/images/superqprods.jpg`).
- **Super Q Special Palabok** 227 g pack: **"Cornstarch Sticks"**, ±5%, tagline
  **"Super Q pa rin!"** (`public/images/products/ngosiok (5).jpg`, unused so far).
- **Super Q Misua** pack: **"Wheat Flour Vermicelli"**, 160 g (±5%)
  (`public/images/products/newproducts/superqmisua.jpg`, `misua.jpg`).
- **Certification logos — PENDING OWNER CONFIRMATION, do not publish:**
  `public/images/superqprods.jpg` shows **HACCP (TÜV SÜD)**, **Halal (IDCP —
  Islamic Da'wah Council of the Philippines)** and **FDA Philippines** marks.
  These would be strong trust signals for shoppers and export buyers. Ask the
  owner whether each is current, and for certificate numbers or dates, before
  any page, schema or llms.txt line mentions them.
- A trade-fair booth poster (`public/images/products/2018.jpg`) says
  "Non-fried, Healthy Choice!" about one product. That is a health claim:
  never repeat it.

## Owner-confirmed, 2026-10-16 (later)

- **HACCP and GMP: confirmed by certificate photos the owner sent on 2026-12-22.**
  Issued by TÜV SÜD PSB Philippines Inc. to **Citifood Industries (Cornstarch
  Based Division)**, Brgy. Cansojong, Talisay City. Scope: **manufacture of
  bihon/palabok (cornstarch-based noodles) only**. Both valid 2025-08-23 to
  **2028-08-22**. HACCP no. 100 01 0059 TPH; GMP no. 08/3000 220. Never extend
  either claim to pancit canton, misua or the whole company. Say "GMP", not
  "cGMP". Citifood Industries is the family's own factory company
  ("Citifood is ours", owner, 2026-12-22), so the site may name it. This replaces the HACCP and GMP notes below.
- **HACCP (older note): confirmed.** "We are HACCP certified." Published as "Ngosiok Marketing
  is HACCP-certified" (wholesale FAQ, buyer's guide, Organization
  `hasCertification`, llms.txt). On 2026-12-22 the owner asked to show TÜV on the
  homepage, so it is named as TÜV SÜD, the certifier on the packaging artwork.
- **Halal: NOT brand-wide.** "Not all halal." Never claim Super Q or Ngosiok is
  halal. The only published line is that not every product is halal and buyers
  should confirm per product with sales.
- **Export markets: confirmed** (owner, 2026-10-16: "available in almost every
  part of the world"). Published as "in many countries abroad, including the
  United States, Canada and Australia", the three backed by retailer listings
  anyone can check. Do not publish "every part of the world" as a bare claim.
- **GMP (older note, replaced 2026-12-22): NOT current.** The owner had not renewed it. The homepage "GMP
  Certified" badge was removed on 2026-10-16. (The GMP mark
  printed on older pancit canton packs is the owner's packaging, not a site claim.)
- **FDA: owner believes current** ("I think yes"), not confirmed. The existing
  homepage badge stays; do not add new FDA claims until the owner confirms.
- **Pre-existing homepage badges** (`src/components/home/About.jsx`, added
  2026-03-19 by the owner's team): "HACCP Certified", "GMP Certified",
  "FDA Approved" and a halal badge. The halal badge was narrowed on 2026-10-16
  from "Halal Certified by IDCP" to "Halal (IDCP) on selected products" because
  the owner said not all products are halal. GMP and FDA were left as the
  owner's own claims; ask the owner to confirm them.
- **Grandmother's name:** the owner said there is no need to credit her by name.

## Third-party retail listings found abroad (not owner-confirmed)

Super Q appears on: Walmart US (16 oz cornstarch sticks), Weee! US (Golden Bihon
16 oz), Voilà by Sobeys, Canada (Golden Bihon 454 g, Golden Palabok 454 g), an
Australian grocer (Golden Bihon 500 g), and a Spanish Asian market (Pancit
Canton 227 g, listed as halal by that retailer — do not repeat). Export country
names stay unpublished until the owner confirms them as markets. Voilà's copy
of the Golden Bihon pack method (simmer 2 minutes, then 2 more, then loosen)
agrees with the official 4-minute method.

## Official cooking method — Super Q Golden Bihon

Source: the brand's own YouTube channel (@SuperQBihon), the thumbnail of the
video "Clara's Carenderia", read from the owner's screenshot on 2026-10-16:
"The secret of cooking Super Q Golden Bihon. No Soaking in water needed.
1/4 kg bihon = 1 liter of water (Soup Stock). Boil for 4 minutes before
starting to loosen. Serve."

- **No soaking.** Golden Bihon goes into boiling soup stock straight from the pack.
- **Ratio:** 1 liter of soup stock per 250 g of bihon (500 g : 2 L; 1 kg : 4 L).
- **Boil 4 minutes before loosening** the strands.
- This method is for Golden Bihon only. Palabok, canton, sotanghon and misua have
  no published method, so their steps defer to the pack.

## YouTube channel — @SuperQBihon (owner screenshot, 2026-10-16)

- The videos were made by the owner's grandmother; the channel was her project
  (owner, 2026-10-16). Her name has not been given — never invent one, and ask
  before crediting her by name on the site.
- 8.83K subscribers, 5 videos at the time of the screenshot:

| Title (as shown) | Length | Views | Age |
|---|---|---|---|
| The Secret of cooking Super Q Golden Bihon for Lenten … | 7:11 | 35K | 8y |
| The Secret of cooking Super Q Special Palabok (Pancit … | 13:37 | 1.2M | 8y |
| The secret of cooking Super Q Bihon - magic sarap | — | 160K | 9y |
| Clara's Carenderia | 1:11 | 2K | 9y |
| How to Cook SuperQ Bihon (Halal) | 8:12 | 4.5K | 9y |

- **Confirmed:** `u3ZBiV5JeQM` = "The secret of cooking Super Q Bihon - magic sarap"
  (search result title). Embedded on `/recipes/pancit-bihon-guisado`.
- The palabok video's full title is "The Secret of cooking Super Q Special
  Palabok (Pancit Malabon) - Mama Sita's"; its ID is not yet known.
- The owner also sent `ehHgFiHwaDg` (title unknown). The other three IDs are not
  yet known. Get all five URLs and upload dates before embedding, so
  each video lands on the right recipe and VideoObject schema is accurate.
- Thumbnails show third-party seasoning brands (Knorr, Mama Sita's, Magic Sarap,
  Datu Puti). Fine on YouTube; on recipe pages, never imply a partnership.

## Not citable on the site

- The owner reports Gemini's AI Overview names Super Q for "best bihon"
  (2026-10-16). Useful signal, but AI Overviews change and are not a source.

## Known unverified — do NOT publish without owner confirmation

- Any certification (FDA, HACCP, ISO, halal, GMP)
- Nutrition facts, calorie counts, allergen statements
- Shelf life for products other than Super Q Golden Bihon
- Prices, SRP, or wholesale terms (other than the Golden Bihon SRP above)
- Specific export destination countries
- Awards, market-share figures, or production volumes
- Customer reviews, testimonials, or ratings
- Consumer surveys or popularity rankings. Cite a survey only with its source,
  sample size, date and method. Never imply one exists.
- Competitor product facts (Wai Wai, Hobe, others). The owner has committed to
  supplying these from actual packs; publish only what they supply.
- Founder birth/death dates beyond the 1973 succession
