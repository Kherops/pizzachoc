# Pizza Chic Pizza Choc - Website

Modern, ultra-fluid and highly responsive website for Pizza Chic Pizza Choc local pizza delivery brand.

## 🎨 Brand Identity

- **Lime/Acid Green**: `#C9E400` - Background tones for freshness and energy
- **Deep Red/Burgundy**: `#9B1A2D` - Accent color for contrast and appetite
- **White**: `#FFFFFF` - Clarity, spacing and readability

## 🚀 Features

- ✨ Modern, Apple-style uncluttered design
- 📱 Fully responsive (mobile-first approach)
- 🎭 Smooth animations and micro-interactions
- 🍕 Interactive menu with hover effects
- 📍 Delivery zone checker
- ⚡ Optimized for fast loading
- ♿ Accessibility features included

## 📁 Project Structure

```
pizzachicpizzachoc/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── script.js           # JavaScript functionality
├── README.md           # This file
└── assets/             # Images and media
    ├── logo.png        # Brand logo (place your logo here)
    ├── pizza-margherita.jpg
    ├── pizza-regina.jpg
    ├── pizza-4fromages.jpg
    ├── pizza-pepperoni.jpg
    ├── pizza-vegetarienne.jpg
    └── pizza-calzone.jpg
```

## 🖼️ Required Assets

Place the following images in the `assets/` folder:

1. **logo.png** - Your Pizza Chic Pizza Choc logo (transparent background recommended)
2. **Pizza images** - High-quality photos of your pizzas:
   - pizza-margherita.jpg
   - pizza-regina.jpg
   - pizza-4fromages.jpg
   - pizza-pepperoni.jpg
   - pizza-vegetarienne.jpg
   - pizza-calzone.jpg

### Image Specifications

- **Logo**: PNG format, transparent background, ~500x200px
- **Pizza photos**: JPG format, 800x800px minimum, optimized for web

## 🛠️ Setup Instructions

1. **Clone or download** this project
2. **Add your logo** to `assets/logo.png`
3. **Add pizza images** to the `assets/` folder
4. **Update contact information** in `index.html`:
   - Phone number (search for `+33123456789`)
   - Email address
   - Physical address
   - Social media links
5. **Customize delivery zones** in `script.js` (search for `deliveryZones` array)
6. **Open** `index.html` in a web browser

## 📝 Customization

### Update Menu Items

Edit the menu section in `index.html`. Each pizza card follows this structure:

```html
<div class="menu-card">
    <div class="menu-card-image">
        <img src="assets/your-pizza.jpg" alt="Pizza Name">
        <div class="menu-card-badge">Badge Text</div>
    </div>
    <div class="menu-card-content">
        <h3 class="menu-card-title">Pizza Name</h3>
        <p class="menu-card-description">Description here</p>
        <div class="menu-card-footer">
            <span class="menu-card-price">Price €</span>
            <button class="menu-card-btn">Ajouter</button>
        </div>
    </div>
</div>
```

### Update Colors

Modify CSS variables in `styles.css`:

```css
:root {
    --lime-green: #C9E400;
    --deep-red: #9B1A2D;
    --white: #FFFFFF;
}
```

### Update Delivery Zones

Edit the `deliveryZones` array in `script.js`:

```javascript
const deliveryZones = [
    '75001', '75002', // Add your postal codes
];
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px

## ⚡ Performance

- Optimized CSS with minimal animations
- Lazy loading for images
- Debounced scroll events
- Minimal JavaScript dependencies
- No external frameworks required

## 🎯 Sections

1. **Hero Section** - Eye-catching introduction with CTAs
2. **Menu Section** - Interactive pizza cards with hover effects
3. **Quality Section** - Brand values and commitments
4. **Delivery Zone** - Interactive postal code checker
5. **Footer** - Contact information and social links

## 📞 Contact Information to Update

Update these in `index.html`:

- Phone: `tel:+33123456789`
- Email: `contact@pizzachicpizzachoc.fr`
- Address: `123 Rue de la Pizza, 75000 Paris`
- Opening hours in footer section

## 🔧 Technical Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid & Flexbox
- **Vanilla JavaScript** - No dependencies
- **Google Fonts** - Inter font family

## 📄 License

© 2024 Pizza Chic Pizza Choc. All rights reserved.

## 🤝 Support

For any questions or support, contact: contact@pizzachicpizzachoc.fr

---

**Made with ❤️ for Pizza Chic Pizza Choc**
