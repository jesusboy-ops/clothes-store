# Color Theme Guide

## Current Theme: Deep Burgundy 🍷

**Primary Color:** `#800020` - Rich, dramatic, classic elegance

This sophisticated burgundy represents luxury, timelessness, and refined taste - perfect for a high-end boutique.

### Color Palette:
- **Primary:** `#800020` (Deep Burgundy)
- **Primary Light:** `#A0002A` (Lighter Burgundy)
- **Primary Dark:** `#600018` (Darker Burgundy)
- **Accent:** `#f59e0b` (Amber Gold)

---

## Alternative Color Themes

### 1. Emerald Green 💚
**Luxury, Sophistication**

```javascript
primary: '#2ECC71',
'primary-light': '#52D98A',
'primary-dark': '#27AE60',
```

**Best For:** Eco-friendly brands, sustainable fashion, natural elegance
**Mood:** Fresh, luxurious, growth-oriented

---

### 2. Navy Blue 💙
**Deep, Professional, Timeless**

```javascript
primary: '#1E3A8A',
'primary-light': '#2563EB',
'primary-dark': '#1E40AF',
```

**Best For:** Professional wear, corporate fashion, classic menswear
**Mood:** Trustworthy, sophisticated, traditional

---

### 3. Plum Purple 💜
**Royal, Feminine, Mysterious**

```javascript
primary: '#6B348C',
'primary-light': '#8B44AC',
'primary-dark': '#4B246C',
```

**Best For:** Women's fashion, luxury items, evening wear
**Mood:** Regal, creative, enchanting

---

### 4. Deep Burgundy 🍷 (Current)
**Rich, Dramatic, Classic Elegance**

```javascript
primary: '#800020',
'primary-light': '#A0002A',
'primary-dark': '#600018',
```

**Best For:** High-end boutiques, luxury fashion, timeless pieces
**Mood:** Sophisticated, elegant, prestigious

---

## How to Change Theme

### Option 1: Edit `tailwind.config.js`

1. Open `tailwind.config.js`
2. Find the colors section
3. Comment out current theme
4. Uncomment desired theme

Example:
```javascript
colors: {
  // Comment out current theme
  // primary: '#800020',
  // 'primary-light': '#A0002A',
  // 'primary-dark': '#600018',
  
  // Uncomment desired theme
  primary: '#2ECC71',
  'primary-light': '#52D98A',
  'primary-dark': '#27AE60',
  
  accent: '#f59e0b',
}
```

### Option 2: Quick Copy-Paste

#### For Emerald Green:
```javascript
primary: '#2ECC71',
'primary-light': '#52D98A',
'primary-dark': '#27AE60',
accent: '#f59e0b',
```

#### For Navy Blue:
```javascript
primary: '#1E3A8A',
'primary-light': '#2563EB',
'primary-dark': '#1E40AF',
accent: '#f59e0b',
```

#### For Plum Purple:
```javascript
primary: '#6B348C',
'primary-light': '#8B44AC',
'primary-dark': '#4B246C',
accent: '#f59e0b',
```

#### For Deep Burgundy:
```javascript
primary: '#800020',
'primary-light': '#A0002A',
'primary-dark': '#600018',
accent: '#f59e0b',
```

---

## Where Colors Are Used

### Primary Color (`primary`)
- Main buttons (Shop Now, Add to Cart, Checkout)
- Navigation hover states
- Product prices
- Active states
- Brand elements
- Newsletter section background
- Footer brand name

### Primary Light (`primary-light`)
- Hover effects on lighter backgrounds
- Secondary highlights
- Badge backgrounds

### Primary Dark (`primary-dark`)
- Button hover states
- Active/pressed states
- Dark mode elements
- Emphasis text

### Accent Color (`accent`)
- Sale badges
- Special offers
- Secondary CTAs
- Promotional elements
- Rating stars

---

## Color Psychology

### Deep Burgundy (Current) 🍷
- **Emotions:** Sophistication, luxury, power
- **Associations:** Wine, royalty, elegance
- **Target Audience:** Mature, affluent, classic taste
- **Best Products:** Evening wear, luxury items, timeless pieces

### Emerald Green 💚
- **Emotions:** Growth, harmony, freshness
- **Associations:** Nature, wealth, balance
- **Target Audience:** Eco-conscious, modern, health-focused
- **Best Products:** Sustainable fashion, casual wear, activewear

### Navy Blue 💙
- **Emotions:** Trust, stability, confidence
- **Associations:** Ocean, sky, professionalism
- **Target Audience:** Corporate, traditional, reliable
- **Best Products:** Business wear, formal attire, classic styles

### Plum Purple 💜
- **Emotions:** Creativity, luxury, mystery
- **Associations:** Royalty, magic, femininity
- **Target Audience:** Creative, feminine, unique
- **Best Products:** Women's fashion, accessories, special occasions

---

## Testing Your Theme

After changing colors:

1. **Restart dev server:**
   ```bash
   npm run dev
   ```

2. **Check these pages:**
   - Home page (hero, buttons, sections)
   - Product list (cards, filters)
   - Product detail (add to cart button)
   - Cart (checkout button)
   - Navigation (hover states)
   - Footer (brand name)

3. **Verify consistency:**
   - All buttons use new color
   - Hover states work properly
   - Text is readable on colored backgrounds
   - Brand identity is cohesive

---

## Customization Tips

### Creating Your Own Theme

1. Choose a primary color that represents your brand
2. Create lighter variant (add 20-30% brightness)
3. Create darker variant (reduce 20-30% brightness)
4. Test contrast ratios for accessibility
5. Ensure text is readable on all backgrounds

### Color Contrast Guidelines

- **Text on primary:** Use white text
- **Primary on white:** Ensure 4.5:1 contrast ratio
- **Hover states:** 10-20% darker than base color

### Tools for Color Selection

- [Coolors.co](https://coolors.co) - Color palette generator
- [Adobe Color](https://color.adobe.com) - Color wheel tool
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) - Accessibility testing

---

## Current Implementation

✅ Deep Burgundy theme active
✅ All buttons styled with primary color
✅ Hover states use primary-dark
✅ Consistent across all pages
✅ Accessible contrast ratios
✅ Professional appearance

---

## Quick Reference

| Theme | Primary | Light | Dark | Vibe |
|-------|---------|-------|------|------|
| Burgundy | #800020 | #A0002A | #600018 | Elegant |
| Emerald | #2ECC71 | #52D98A | #27AE60 | Luxurious |
| Navy | #1E3A8A | #2563EB | #1E40AF | Professional |
| Plum | #6B348C | #8B44AC | #4B246C | Royal |

Choose the theme that best represents your brand identity! 🎨
