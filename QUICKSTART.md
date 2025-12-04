# Quick Start Guide

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:5173`

## Test the Application

### User Flow
1. Browse the home page with hero banner and search bar
2. Click "Shop Now" or navigate to Products
3. Filter products by category, price, size, or color
4. Click on a product to view details
5. Select size, color, and quantity
6. Add to cart
7. View cart and proceed to checkout
8. Fill out shipping and payment info (simulated)
9. Place order

### Admin Flow
1. Login with email containing "admin" (e.g., admin@example.com)
2. Navigate to Admin Dashboard
3. View stats and recent orders
4. Manage products (add, edit, delete)
5. Manage categories
6. Process orders

## Key Features to Test

✅ **Responsive Design** - Resize browser to see mobile/tablet layouts
✅ **Hero Banner** - Large banner on home page with gradient
✅ **Search Bar** - Search functionality at top of home page
✅ **Product Grid** - Browse products with filters
✅ **Shopping Cart** - Add/remove items, update quantities
✅ **Checkout Flow** - Complete order process
✅ **Admin Dashboard** - Full CRUD operations UI

## Brand Colors

- **Primary:** #800020 (Deep Burgundy) - Used for buttons, highlights
- **Primary Light:** #A0002A - Lighter accents
- **Primary Dark:** #600018 - Hover states
- **Accent:** Amber-500 - Used for CTAs, badges, hover effects

## Product Images

All 20 products feature real-life images from Unsplash:
- Women's clothing (dresses, blouses, coats, etc.)
- Men's clothing (shirts, blazers, jeans, etc.)
- Accessories (bags, sunglasses, watches, scarves)
- Shoes (sneakers, boots, heels, running shoes)

## Default Credentials (Simulated)

- **Regular User:** any email without "admin"
- **Admin User:** any email containing "admin" (e.g., admin@boutique.com)
- **Password:** any password (not validated)

## Build for Production

```bash
npm run build
npm run preview
```

## Folder Structure

```
clothing-boutique/
├── src/
│   ├── assets/          # Static files
│   ├── components/      # Reusable components
│   ├── context/         # State management
│   ├── pages/           # Page components
│   ├── services/        # API services (empty)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## Next Steps

1. Add real product images to `src/assets/`
2. Connect to backend API in `src/services/`
3. Implement persistent storage
4. Add payment gateway integration
5. Deploy to hosting platform (Vercel, Netlify, etc.)

Enjoy building your boutique! 🛍️
