# Troubleshooting Guide

## ✅ Fixed: Tailwind CSS Error

### Issue:
```
The `hover:bg-primary-dark` class does not exist
```

### Solution:
Changed from using Tailwind's `@apply` with custom color names to using standard CSS for hover states.

---

## Common Issues & Solutions

### 1. Colors Not Updating

**Problem:** Changed colors in `tailwind.config.js` but site still shows old colors.

**Solution:**
1. Stop the dev server (Ctrl+C)
2. Delete `.cache` folder if it exists
3. Run `npm run dev` again
4. Hard refresh browser (Ctrl+Shift+R or Cmd+Shift+R)

---

### 2. Button Hover Color Wrong

**Problem:** Button hover color doesn't match your theme.

**Solution:**
Update the hover color in `src/index.css`:

```css
.btn-primary:hover {
  background-color: #600018; /* Change this */
}
```

Use these values:
- **Deep Burgundy:** `#600018`
- **Emerald Green:** `#27AE60`
- **Navy Blue:** `#1E40AF`
- **Plum Purple:** `#4B246C`

---

### 3. Images Not Loading

**Problem:** Product images show broken or don't load.

**Solution:**
- Images use Unsplash URLs - requires internet connection
- Check your internet connection
- Unsplash URLs are working and free to use
- If an image breaks, replace URL in `src/data/products.js`

---

### 4. Dev Server Won't Start

**Problem:** `npm run dev` fails or shows errors.

**Solution:**
1. Delete `node_modules` folder
2. Delete `package-lock.json`
3. Run `npm install` again
4. Run `npm run dev`

---

### 5. Build Errors

**Problem:** `npm run build` fails.

**Solution:**
1. Check for any console errors
2. Run `npm run dev` first to catch errors
3. Fix any TypeScript/JavaScript errors
4. Try build again

---

### 6. Styles Not Applying

**Problem:** Tailwind classes not working.

**Solution:**
1. Check `tailwind.config.js` is correct
2. Ensure `index.css` imports are at top of file
3. Restart dev server
4. Clear browser cache

---

### 7. Mobile Menu Not Working

**Problem:** Mobile menu doesn't open/close.

**Solution:**
- This is a React state issue
- Check browser console for errors
- Ensure JavaScript is enabled
- Try refreshing the page

---

### 8. Cart Not Updating

**Problem:** Adding items to cart doesn't work.

**Solution:**
- Cart uses React Context
- Check browser console for errors
- Cart resets on page refresh (no persistence)
- This is expected behavior for demo

---

### 9. Admin Pages Not Accessible

**Problem:** Can't access admin dashboard.

**Solution:**
- Login with email containing "admin"
- Example: `admin@boutique.com`
- Password can be anything (demo only)
- No real authentication in demo

---

### 10. Search Not Working

**Problem:** Search bar doesn't filter products.

**Solution:**
- Search redirects to products page with query
- Filtering logic needs backend implementation
- Currently UI-only feature
- Can be implemented with product data filtering

---

## Performance Issues

### Slow Loading

**Solutions:**
1. Optimize images (use smaller sizes)
2. Enable lazy loading for images
3. Reduce number of products on home page
4. Use production build: `npm run build`

### Large Bundle Size

**Solutions:**
1. Run production build: `npm run build`
2. Check bundle size: `npm run preview`
3. Remove unused dependencies
4. Enable code splitting

---

## Browser Compatibility

### Tested Browsers:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

### Known Issues:
- Internet Explorer: Not supported (use modern browser)
- Old mobile browsers: May have styling issues

---

## Development Tips

### Hot Reload Not Working

**Solution:**
1. Save file properly
2. Check file is in `src/` directory
3. Restart dev server
4. Check Vite config

### CSS Changes Not Showing

**Solution:**
1. Check `index.css` is imported in `main.jsx`
2. Restart dev server
3. Clear browser cache
4. Check Tailwind config

### Component Not Updating

**Solution:**
1. Check for syntax errors
2. Ensure proper imports
3. Check React DevTools
4. Restart dev server

---

## Quick Fixes

### Reset Everything:
```bash
# Stop server
Ctrl+C

# Clean install
rm -rf node_modules package-lock.json
npm install

# Start fresh
npm run dev
```

### Clear Cache:
```bash
# Windows
Ctrl+Shift+Delete (in browser)

# Mac
Cmd+Shift+Delete (in browser)
```

### Force Refresh:
```bash
# Windows
Ctrl+Shift+R

# Mac
Cmd+Shift+R
```

---

## Getting Help

### Check These First:
1. Browser console for errors (F12)
2. Terminal for build errors
3. Network tab for failed requests
4. React DevTools for component issues

### Debug Steps:
1. Identify the error message
2. Check which file/component
3. Review recent changes
4. Test in different browser
5. Check documentation files

---

## Error Messages Explained

### "Module not found"
- Missing import or wrong path
- Check file exists
- Check import statement

### "Unexpected token"
- Syntax error in code
- Check brackets, quotes, semicolons
- Use code formatter

### "Cannot read property of undefined"
- Accessing undefined variable
- Check data exists before using
- Add null checks

### "Failed to compile"
- Syntax error in code
- Check terminal for details
- Fix the indicated file/line

---

## Prevention Tips

### Before Making Changes:
1. ✅ Commit working code to git
2. ✅ Test in dev mode first
3. ✅ Make small changes
4. ✅ Test after each change

### Best Practices:
1. Keep dev server running
2. Check console regularly
3. Test on mobile devices
4. Use browser DevTools
5. Read error messages carefully

---

## Still Having Issues?

### Checklist:
- [ ] Node.js installed (v16+)
- [ ] npm install completed
- [ ] No errors in terminal
- [ ] No errors in browser console
- [ ] Internet connection working
- [ ] Using modern browser
- [ ] Dev server running
- [ ] Correct file paths

### Last Resort:
1. Download fresh copy
2. Install dependencies
3. Start from scratch
4. Compare with working version

---

## Success Indicators

Your site is working correctly when:
- ✅ Dev server starts without errors
- ✅ Site loads at localhost:5173
- ✅ Images display properly
- ✅ Navigation works
- ✅ Buttons respond to clicks
- ✅ Colors match your theme
- ✅ Mobile menu works
- ✅ No console errors

---

**Most issues are solved by restarting the dev server!** 🔄
