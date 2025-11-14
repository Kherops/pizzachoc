# ✅ Customization Checklist - Pizza Chic Pizza Choc

Use this checklist to customize the website with your actual information.

## 📸 Images (Priority: HIGH)

### Required Images
- [ ] **Logo**: Add `assets/logo.png` or `assets/logo.svg`
  - Current: Placeholder SVG logo
  - Recommended: PNG with transparent background, ~500x200px
  
- [ ] **Pizza Photos**: Add to `assets/` folder
  - [ ] `pizza-margherita.jpg` (800x800px, < 200KB)
  - [ ] `pizza-regina.jpg` (800x800px, < 200KB)
  - [ ] `pizza-4fromages.jpg` (800x800px, < 200KB)
  - [ ] `pizza-pepperoni.jpg` (800x800px, < 200KB)
  - [ ] `pizza-vegetarienne.jpg` (800x800px, < 200KB)
  - [ ] `pizza-calzone.jpg` (800x800px, < 200KB)

- [ ] **Update image references** in `index.html`
  - Change `pizza-placeholder.svg` to actual filenames
  - Lines to update: 62, 78, 94, 110, 126, 142

---

## 📞 Contact Information (Priority: HIGH)

### In `index.html`

- [ ] **Phone Number** (appears 3 times)
  - Find: `+33123456789`
  - Replace with: Your actual phone number
  - Locations: Line 30 (nav), Line 45 (hero), Line 260 (footer)

- [ ] **Email Address**
  - Find: `contact@pizzachicpizzachoc.fr`
  - Replace with: Your actual email
  - Location: Line 261 (footer)

- [ ] **Physical Address**
  - Find: `123 Rue de la Pizza, 75000 Paris`
  - Replace with: Your actual address
  - Location: Line 262 (footer)

---

## 🕐 Business Hours (Priority: MEDIUM)

### In `index.html` (Lines 250-253)

Current hours:
```
Lundi - Jeudi: 11h - 22h
Vendredi - Samedi: 11h - 23h
Dimanche: 12h - 22h
```

- [ ] Update to your actual opening hours

---

## 📍 Delivery Zones (Priority: MEDIUM)

### In `script.js` (Lines ~30-33)

Current zones (Paris postal codes):
```javascript
const deliveryZones = [
    '75001', '75002', '75003', // ... etc
];
```

- [ ] Replace with your actual delivery postal codes
- [ ] Update delivery info text in `index.html` (Lines 219-223)

---

## 🍕 Menu Items (Priority: MEDIUM)

### In `index.html` (Lines 59-153)

For each pizza, update:
- [ ] **Pizza name** (e.g., "Margherita")
- [ ] **Description** (ingredients list)
- [ ] **Price** (e.g., "9,90 €")
- [ ] **Badge** (e.g., "Classique", "Populaire")
- [ ] **Image** (filename)

### To Add More Pizzas:
1. Copy a complete `<div class="menu-card">...</div>` block
2. Paste it before the closing `</div>` of `menu-grid`
3. Update the content
4. Add corresponding image to `assets/`

### To Remove Pizzas:
1. Delete the entire `<div class="menu-card">...</div>` block

---

## 🔗 Social Media Links (Priority: LOW)

### In `index.html` (Lines 268-282)

- [ ] **Facebook**: Update `href="#"` with your Facebook page URL
- [ ] **Instagram**: Update `href="#"` with your Instagram profile URL
- [ ] **Twitter**: Update `href="#"` with your Twitter profile URL

Or remove social links you don't use by deleting the `<a>` tag.

---

## 🎨 Branding (Optional)

### Colors (if different from logo)

In `styles.css` (Lines 17-19):
```css
--lime-green: #C9E400;
--deep-red: #9B1A2D;
--white: #FFFFFF;
```

- [ ] Verify colors match your actual logo
- [ ] Adjust if needed (use color picker on your logo)

### Fonts (if you want different typography)

In `index.html` (Line 10):
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

- [ ] Replace "Inter" with your preferred Google Font
- [ ] Update `--font-primary` in `styles.css` (Line 27)

---

## 📝 Content Customization (Optional)

### Hero Section (Lines 39-49)

- [ ] **Headline**: "Les Bons Produits Chez Vous"
  - Change to your tagline if different
  
- [ ] **Subtitle**: Update the value proposition text

### Section Titles & Subtitles

- [ ] **Menu Section** (Lines 55-56)
- [ ] **Quality Section** (Lines 159-160)
- [ ] **Delivery Section** (Lines 203-204)

### Quality/Engagement Cards (Lines 165-195)

Current values:
1. Produits Frais
2. Livraison Rapide
3. Prix Honnêtes

- [ ] Update titles and descriptions to match your brand values
- [ ] Keep or change the icons (SVG paths)

---

## 🌐 SEO & Meta (Priority: MEDIUM)

### In `index.html` (Line 6)

- [ ] **Page Title**: Update if needed
  - Current: "Pizza Chic Pizza Choc - Les Bons Produits Chez Vous"

### Add Meta Tags (after Line 6)

```html
<meta name="description" content="Your description here (150-160 characters)">
<meta name="keywords" content="pizza, livraison, [your city], pizza artisanale">
<meta property="og:title" content="Pizza Chic Pizza Choc">
<meta property="og:description" content="Your description">
<meta property="og:image" content="assets/og-image.jpg">
```

- [ ] Add meta description
- [ ] Add Open Graph tags for social sharing
- [ ] Create and add favicon

---

## 🚀 Before Going Live

### Final Checks

- [ ] Test all phone number links (click to call)
- [ ] Test all email links (click to email)
- [ ] Test all navigation links (smooth scroll)
- [ ] Test mobile menu (hamburger icon)
- [ ] Test delivery zone checker
- [ ] Test on mobile device (real phone)
- [ ] Test on tablet
- [ ] Test on desktop
- [ ] Check all images load correctly
- [ ] Verify all text is spelled correctly
- [ ] Check footer copyright year (Line 289)

### Performance

- [ ] Compress all images (use TinyPNG.com)
- [ ] Verify total page size < 2 MB
- [ ] Test loading speed (use PageSpeed Insights)

### Legal

- [ ] Add privacy policy link (if collecting data)
- [ ] Add terms of service (if applicable)
- [ ] Add cookie notice (if using cookies/analytics)
- [ ] Verify all content is original or properly licensed

---

## 📊 Analytics (Optional)

### Google Analytics

Add before `</head>` in `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

- [ ] Replace `GA_MEASUREMENT_ID` with your actual ID
- [ ] Uncomment analytics tracking in `script.js` (Lines 330-336)

---

## 🎯 Quick Priority Guide

### Must Do Before Launch:
1. ✅ Add your logo
2. ✅ Add pizza photos
3. ✅ Update phone number
4. ✅ Update email address
5. ✅ Update physical address
6. ✅ Update opening hours
7. ✅ Update menu items and prices
8. ✅ Update delivery zones

### Should Do:
- Social media links
- SEO meta tags
- Compress images
- Test on all devices

### Nice to Have:
- Custom fonts
- Analytics
- Custom colors (if different)
- Additional content

---

## 📁 File Reference

**Files you'll edit:**
- `index.html` - All content and structure
- `script.js` - Delivery zones only
- `styles.css` - Colors and fonts (if needed)
- `assets/` - All images

**Files you won't need to edit:**
- `README.md` - Documentation
- `QUICK_START.md` - Setup guide
- `FEATURES.md` - Feature list
- `CUSTOMIZATION_CHECKLIST.md` - This file

---

## ✅ Completion Status

Track your progress:

- [ ] Images added (0/7)
- [ ] Contact info updated (0/3)
- [ ] Business hours updated
- [ ] Delivery zones updated
- [ ] Menu items customized
- [ ] Social links added
- [ ] SEO optimized
- [ ] Tested on all devices
- [ ] Ready to launch! 🚀

---

**Need help?** Check `QUICK_START.md` for detailed instructions or `README.md` for full documentation.
