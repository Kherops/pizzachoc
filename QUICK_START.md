# 🍕 Quick Start Guide - Pizza Chic Pizza Choc

## ⚡ Instant Setup (3 Steps)

### 1. Open the Website
Simply open `index.html` in your web browser:
- **Windows**: Double-click `index.html`
- **Mac/Linux**: Right-click → Open with → Your browser

### 2. Replace Placeholder Images
The website is already functional with placeholder images. To use your actual photos:

1. Add your **logo** as `assets/logo.png` or `assets/logo.svg`
2. Add **pizza photos** to the `assets/` folder:
   - `pizza-margherita.jpg`
   - `pizza-regina.jpg`
   - `pizza-4fromages.jpg`
   - `pizza-pepperoni.jpg`
   - `pizza-vegetarienne.jpg`
   - `pizza-calzone.jpg`

3. Update the image references in `index.html` (change `.svg` to `.jpg`)

### 3. Customize Your Information

**In `index.html`, update:**

#### Phone Numbers
Find and replace: `+33123456789` → Your actual phone number

#### Email
Find and replace: `contact@pizzachicpizzachoc.fr` → Your email

#### Address
Find and replace: `123 Rue de la Pizza, 75000 Paris` → Your address

#### Delivery Zones
In `script.js`, update the `deliveryZones` array (line ~30):
```javascript
const deliveryZones = [
    '75001', '75002', // Add your postal codes here
];
```

---

## 🎨 Brand Colors Used

- **Lime Green**: `#C9E400` - Fresh, energetic background
- **Deep Red**: `#9B1A2D` - Appetite-stimulating accents
- **White**: `#FFFFFF` - Clean, readable

---

## 📱 Test Responsiveness

1. **Desktop**: Open in full browser window
2. **Tablet**: Resize browser to ~768px width
3. **Mobile**: Resize to ~375px width or use browser DevTools

**Keyboard shortcut for DevTools:**
- Windows/Linux: `F12` or `Ctrl+Shift+I`
- Mac: `Cmd+Option+I`

---

## ✨ Features to Test

### Navigation
- ✅ Click logo → scrolls to top
- ✅ Click menu items → smooth scroll to sections
- ✅ Mobile: Hamburger menu opens/closes
- ✅ "Commander" button → calls phone number

### Hero Section
- ✅ "Commander Maintenant" → calls phone
- ✅ "Voir le Menu" → scrolls to menu
- ✅ Scroll indicator animates

### Menu Cards
- ✅ Hover → card lifts with shadow
- ✅ Click "Ajouter" → shows confirmation
- ✅ Pizza emoji floats up on add

### Delivery Checker
- ✅ Enter postal code
- ✅ Click "Vérifier"
- ✅ Shows success/error message

### Footer
- ✅ Social media links work
- ✅ Phone/email links work

---

## 🚀 Going Live

### Option 1: Simple Hosting (Free)
1. **Netlify Drop**: Drag the entire folder to [app.netlify.com/drop](https://app.netlify.com/drop)
2. **GitHub Pages**: Push to GitHub → Settings → Pages → Deploy
3. **Vercel**: Import from GitHub or drag folder

### Option 2: Traditional Hosting
Upload all files to your web host via FTP:
- `index.html`
- `styles.css`
- `script.js`
- `assets/` folder (with all images)

---

## 🔧 Common Customizations

### Change Menu Items
Edit the menu cards in `index.html` (lines 59-153):
```html
<div class="menu-card">
    <div class="menu-card-image">
        <img src="assets/your-pizza.jpg" alt="Pizza Name">
        <div class="menu-card-badge">Badge</div>
    </div>
    <div class="menu-card-content">
        <h3 class="menu-card-title">Pizza Name</h3>
        <p class="menu-card-description">Description</p>
        <div class="menu-card-footer">
            <span class="menu-card-price">€€,€€</span>
            <button class="menu-card-btn">Ajouter</button>
        </div>
    </div>
</div>
```

### Update Opening Hours
In `index.html` footer section (lines 248-254):
```html
<li>Lundi - Jeudi: 11h - 22h</li>
<li>Vendredi - Samedi: 11h - 23h</li>
<li>Dimanche: 12h - 22h</li>
```

### Modify Brand Colors
In `styles.css` (lines 17-19):
```css
--lime-green: #C9E400;
--deep-red: #9B1A2D;
--white: #FFFFFF;
```

---

## 📊 Performance Tips

✅ **Already Optimized:**
- Minimal CSS (no frameworks)
- Vanilla JavaScript (no libraries)
- Smooth animations with CSS transforms
- Lazy loading for images
- Debounced scroll events

🎯 **For Production:**
1. Compress images (use [TinyPNG](https://tinypng.com))
2. Minify CSS/JS (use online tools or build process)
3. Enable GZIP on your server
4. Add a favicon: `<link rel="icon" href="favicon.ico">`

---

## 🆘 Troubleshooting

### Images not showing?
- Check file paths are correct
- Ensure images are in `assets/` folder
- Check file extensions match (`.jpg`, `.png`, `.svg`)

### Mobile menu not working?
- Check `script.js` is loaded
- Open browser console (F12) for errors
- Clear browser cache

### Animations not smooth?
- Test in modern browser (Chrome, Firefox, Safari, Edge)
- Check hardware acceleration is enabled
- Reduce motion in OS settings may affect animations

---

## 📞 Need Help?

Check the full `README.md` for detailed documentation.

**File Structure:**
```
pizzachicpizzachoc/
├── index.html              ← Main page
├── styles.css              ← All styles
├── script.js               ← Interactivity
├── README.md               ← Full documentation
├── QUICK_START.md          ← This file
└── assets/
    ├── logo.svg            ← Placeholder logo
    ├── pizza-placeholder.svg
    └── ASSETS_GUIDE.txt    ← Image requirements
```

---

**🎉 Your website is ready to go! Just add your images and contact info.**
