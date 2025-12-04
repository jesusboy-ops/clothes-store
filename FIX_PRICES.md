# Fix for Price Format Errors

## ⚠️ Issue

The prices in `src/data/products.js` have been changed to strings with commas (e.g., `'35,000.00'`), which breaks JavaScript calculations.

## ✅ Solution

Prices must be **numbers** (not strings) in the products.js file.

### Wrong Format (Current):
```javascript
price: '35,000.00',  // ❌ String with commas
originalPrice: '50,000.00',  // ❌ String with commas
```

### Correct Format (Needed):
```javascript
price: 35000,  // ✅ Number without quotes or commas
originalPrice: 50000,  // ✅ Number without quotes or commas
```

## 🔧 How to Fix

### Option 1: Manual Fix (Recommended)
Open `src/data/products.js` and change all prices from strings to numbers:

**Before:**
```javascript
{
  id: 1,
  name: 'Elegant Summer Dress',
  price: '35,000.00',
  originalPrice: '50,000.00',
}
```

**After:**
```javascript
{
  id: 1,
  name: 'Elegant Summer Dress',
  price: 35000,
  originalPrice: 50000,
}
```

### Option 2: Find & Replace
1. Open `src/data/products.js`
2. Find: `price: '`
3. Replace with: `price: `
4. Find: `',` (at end of price lines)
5. Replace with: `,`
6. Remove all commas from numbers
7. Repeat for `originalPrice`

## 📝 Price Conversion Guide

Here are the correct number values for all prices:

| String Format | Number Format |
|--------------|---------------|
| '12,000.00' | 12000 |
| '16,000.00' | 16000 |
| '18,500.00' | 18500 |
| '20,000.00' | 20000 |
| '22,000.00' | 22000 |
| '24,000.00' | 24000 |
| '26,000.00' | 26000 |
| '28,000.00' | 28000 |
| '30,000.00' | 30000 |
| '32,000.00' | 32000 |
| '35,000.00' | 35000 |
| '36,000.00' | 36000 |
| '38,000.00' | 38000 |
| '48,000.00' | 48000 |
| '50,000.00' | 50000 |
| '52,000.00' | 52000 |
| '56,000.00' | 56000 |
| '60,000.00' | 60000 |
| '64,000.00' | 64000 |
| '80,000.00' | 80000 |
| '100,000.00' | 100000 |
| '120,000.00' | 120000 |

## ✨ What's Already Fixed

The display components have been updated to handle both formats and show prices correctly with Naira symbol:

✅ **formatCurrency.js** - Utility to format numbers as Naira
✅ **ProductCard.jsx** - Uses formatNaira()
✅ **CartItem.jsx** - Uses formatNaira() and parsePrice()
✅ **Cart.jsx** - Uses formatNaira()
✅ **Checkout.jsx** - Uses formatNaira() and parsePrice()
✅ **CartContext.jsx** - Handles string prices in calculations

## 🎯 Result

Once prices are numbers in products.js:
- ✅ No JavaScript errors
- ✅ Cart calculations work correctly
- ✅ Prices display as: ₦35,000.00
- ✅ Totals calculate properly
- ✅ Checkout works smoothly

## 🚀 Quick Fix Script

If you want to fix all at once, here's the pattern:

**Find this pattern:**
```
price: '[0-9,]+\.00',
```

**Replace with:**
```
price: [number without quotes or commas],
```

Example:
- `price: '35,000.00',` → `price: 35000,`
- `originalPrice: '50,000.00',` → `originalPrice: 50000,`

## ⚡ After Fixing

1. Save `src/data/products.js`
2. The dev server will auto-reload
3. All prices will display correctly as ₦35,000.00
4. Cart and checkout will work perfectly

---

**Note:** The formatNaira() function automatically adds commas and decimals for display, so you only need plain numbers in the data file!
