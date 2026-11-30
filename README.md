# Selva Sweets — Interactive 3D Showcase & Heritage Detail System (Thirukattupalli)

A clean, mobile-first responsive React 19 + TypeScript + Tailwind CSS + GSAP (ScrollTrigger) showcase for **Selva Sweets** in **Thirukattupalli** (Phone: **9092347189**), featuring an immediate festive charcuterie platter backdrop, clean overlay typography, 4-line confectionery stories, guaranteed 5-sweet scroll reach, and a lower deep interactive detail panel.

---

## 🌟 Shop & Brand Information

- **Shop**: Selva Sweets (செல்வா ஸ்வீட்ஸ்)
- **Location**: Thirukattupalli, Thanjavur District, Tamil Nadu
- **Contact / Direct Phone**: `9092347189`
- **Operating Hours**: Open Daily: 7:00 AM – 9:30 PM

---

## 🍬 Five Sweets & 4-Line Stories

1. **Classic Clay-Pot Rasgulla** (`clay-pot-filled-with-sweet-rasgulla-isolated-on-transparent-background-png.webp`)
   - *Line 1*: Cloud-soft cottage cheese dumplings steeped in translucent cardamom cane syrup.
   - *Line 2*: Delicately spongy and juicy, bursting with gentle floral cardamom sweetness.
   - *Line 3*: Prepared every morning from fresh delta cow milk and rested in porous earthen pots.
   - *Line 4*: Best enjoyed chilled after a traditional feast or as an afternoon family treat.
   - *Accent*: Sky Azure (`#0284c7`)

2. **Flaky Ghee Soan Papdi** (`delicious-homemade-soan-papadi-served-white-bowl-indian-sweet-snack-halwa-rustic-background-closeup-image-131634530.webp`)
   - *Line 1*: Golden cubic confection crafted with roasted gram flour and pure country cow ghee.
   - *Line 2*: Micro-thin crispy threads layered with pistachios that melt like silk on the tongue.
   - *Line 3*: Hand-pulled and stretched over warm brass vessels using our generational recipe.
   - *Line 4*: Perfect for festive celebrations, family gifting, and evening filter coffee.
   - *Accent*: Deep Ice Blue (`#0369a1`)

3. **Festive Sweet & Snack Box** (`traditional-indian-snack-foods-homemade-260nw-1898337658.webp`)
   - *Line 1*: Traditional celebration assortment of homemade sweets and golden crunchy savouries.
   - *Line 2*: Harmonious balance of aromatic cumin, ribbon pakoda, thattai, and mild spices.
   - *Line 3*: Freshly fried twice daily in small kadai batches using cold-pressed groundnut oil.
   - *Line 4*: Ideal for weddings, family get-togethers, and festive tea-time sharing.
   - *Accent*: Sapphire Azure (`#1d4ed8`)

4. **Thirukattupalli House Special** (`81GuMlpBu6L._AC_UF350,350_QL80_.jpg`)
   - *Line 1*: Our signature flagship golden motichoor confection rolled in Madurai saffron syrup.
   - *Line 2*: Velvety boondi pearls releasing rich cow ghee and sacred pachai karpooram notes.
   - *Line 3*: Passed through brass sieves into hot ghee and warm-rolled with roasted cashews.
   - *Line 4*: Cherished across delta towns for temple offerings, pooja ceremonies, and gifting.
   - *Accent*: Cyan Azure (`#0e7490`)

5. **Artisanal House Treat** (`images.jpeg`)
   - *Line 1*: Authentic South Indian Kai Murukku hand-swirled into flawless concentric spirals.
   - *Line 2*: Ultra-crisp, brittle fracture with comforting buttery warmth and white sesame aroma.
   - *Line 3*: Wet-ground from delta raw rice and churned cow butter, slow-fried over wood fires.
   - *Line 4*: Traditional festive snack savoured with hot filter coffee, platters, and quiet evenings.
   - *Accent*: Sky Indigo (`#2563eb`)

---

## 🚀 Architectural & Motion Highlights

1. **Immediate Platter Backdrop & Overlay Branding**:
   - `Indian-desi-charcuterie-board-Piping-Pot-Curry.jpg` displayed on load with a translucent light-blue and white wash overlay.
   - Large **Selva Sweets** brand header layered above the photo with Thirukattupalli location badge and phone.
2. **4-Line Sweet Stories**:
   - Distinct 4-line narrative per sweet covering essence, texture/flavor, craft method, and serving moment.
3. **Guaranteed 5-Sweet Scroll Progression (No 4→5 Bug)**:
   - Equal 20% scroll band allocation (`rawBand = Math.floor(progress * 5)` + boundary clamping) gives Item 4 (5th sweet) a full 0.80 to 1.00 scroll travel distance.
   - Responsive `ScrollTrigger.refresh()` keeps mobile and desktop scroll ranges synchronized.
4. **Bottom Deep Web-Page Detail Panel**:
   - Anchored directly below the showcase: Overview & Taste, Ingredients & Highlights, and Kitchen Note tabs with customer reviews and taste profile matrix.
5. **Strict Rules Compliance**:
   - Zero software download links.
   - Zero audio / sound effects.
   - User-controlled scroll only (no auto-advance).
   - Zero prices, ₹ values, or discount rates.
   - Clean light-blue and white palette (zero dark themes, zero green accents).

---

## 🛠️ Tech Stack & Scripts

- React 19 + TypeScript
- Tailwind CSS v4
- GSAP 3 (ScrollTrigger)
- Lucide React
- Canvas Confetti
- Vite 8

```bash
npm run dev      # Start dev server on http://localhost:5175/
npm run build    # TypeScript check & production build
```
