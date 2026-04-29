# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### Installation Issues

#### Issue: npm install fails
**Symptoms:** Errors during `npm install`

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

#### Issue: Peer dependency warnings
**Symptoms:** Warnings about peer dependencies

**Solutions:**
```bash
# Install with legacy peer deps flag
npm install --legacy-peer-deps

# Or upgrade to latest Node.js version
node --version  # Should be 18+
```

---

## Development Issues

#### Issue: Port 5173 already in use
**Symptoms:** `Error: EADDRINUSE: address already in use :::5173`

**Solutions:**
```bash
# Specify different port
npm run dev -- --port 3000

# Or kill process using port 5173
# On macOS/Linux:
lsof -i :5173
kill -9 <PID>

# On Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

#### Issue: Module not found errors
**Symptoms:** `Cannot find module 'xyz'`

**Solutions:**
1. Verify import paths are correct
2. Check file names match (case-sensitive)
3. Ensure component has proper export
4. Clear `.venv` or build cache

```bash
rm -rf node_modules/.vite
npm run dev
```

#### Issue: CSS not loading
**Symptoms:** Styles not applied

**Solutions:**
1. Verify Tailwind CSS imports in `index.css`
2. Check `tailwind.config.js` has correct content paths
3. Rebuild:
```bash
npm run dev  # Will rebuild CSS
```

---

## Styling Issues

#### Issue: Dark mode not working
**Symptoms:** Dark mode toggle doesn't change theme

**Solutions:**
1. Check browser DevTools for `dark` class on `<html>`
2. Verify theme toggle button functionality
3. Clear localStorage:
```javascript
localStorage.removeItem('theme')
```

3. Restart dev server

#### Issue: Tailwind classes not applying
**Symptoms:** Custom Tailwind classes don't work

**Solutions:**
1. Ensure class names are in `tailwind.config.js` content patterns
2. Avoid dynamic class names:
```javascript
// ❌ Won't work
const color = 'red';
className={`bg-${color}-500`}

// ✅ Works
className={`bg-red-500`}
```

3. Use Tailwind's apply directive for complex styles:
```css
@layer components {
  .custom-class {
    @apply px-4 py-2 bg-primary ...;
  }
}
```

---

## State Management Issues

#### Issue: State not persisting after refresh
**Symptoms:** User logged out after page refresh

**Solutions:**
1. Implement localStorage persistence:
```javascript
// In store.js
const useAuthStore = create((set, get) => ({
  // ... existing code
  hydrate: () => {
    const stored = localStorage.getItem('auth');
    if (stored) set(JSON.parse(stored));
  }
}));

// In App.jsx useEffect
useEffect(() => {
  useAuthStore((state) => state.hydrate?.());
}, []);
```

2. Or use Zustand's persist middleware:
```javascript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      // store code
    }),
    { name: 'auth-store' }
  )
);
```

#### Issue: Components not re-rendering after store update
**Symptoms:** Data updates but UI doesn't reflect changes

**Solutions:**
1. Verify component is subscribed to store:
```javascript
// ✅ Correct - Selector persists
const user = useAuthStore((state) => state.user);

// ❌ Wrong - Creates new selector each render
const user = useAuthStore(state => state.user);
```

2. Check that store action actually updates state
3. Verify store is imported correctly

---

## Chart Issues

#### Issue: Charts not displaying
**Symptoms:** Chart area is empty

**Solutions:**
1. Verify data format matches chart requirements:
```javascript
// Correct format for LineChart
const data = [
  { date: '01/01', weight: 80 },
  { date: '01/02', weight: 79.5 }
];
```

2. Ensure chart container has height:
```jsx
<ResponsiveContainer width="100%" height={300}>
  <LineChart data={data}>
    {/* ... */}
  </LineChart>
</ResponsiveContainer>
```

3. Check data prop is passed correctly

#### Issue: Chart labels not showing
**Symptoms:** X-axis or Y-axis labels are missing

**Solutions:**
1. Add XAxis/YAxis components
2. Verify dataKey matches data property names
3. Check axis visibility in Recharts options

---

## Form Validation Issues

#### Issue: Form validation not working
**Symptoms:** Invalid inputs not being caught

**Solutions:**
```javascript
// Proper validation
const validateForm = () => {
  const errors = {};
  
  if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
    errors.email = 'Invalid email';
  }
  
  if (password.length < 6) {
    errors.password = 'Min 6 characters';
  }
  
  setErrors(errors);
  return Object.keys(errors).length === 0;
};
```

#### Issue: Form clearing not working
**Symptoms:** Form doesn't reset after submit

**Solutions:**
```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  // Submit logic
  
  // Clear form
  setValues({ name: '', email: '', password: '' });
  // or
  e.target.reset();
};
```

---

## Animation Issues

#### Issue: Animations stuttering/janky
**Symptoms:** Smooth animations appear choppy

**Solutions:**
1. Use GPU acceleration:
```javascript
<motion.div
  style={{ willChange: 'transform' }}
  animate={{ y: 20 }}
>
  {/* content */}
</motion.div>
```

2. Reduce animation complexity
3. Use `reduce-motion` for accessibility:
```javascript
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;
```

#### Issue: Animations not triggering
**Symptoms:** Framer Motion animations don't work

**Solutions:**
1. Verify `initial` prop is set correctly
2. Use `animate` prop with values to animate to
3. Wrap with AnimatePresence for exit animations:
```jsx
<AnimatePresence>
  {isOpen && <motion.div>...</motion.div>}
</AnimatePresence>
```

---

## Browser Compatibility

#### Issue: App doesn't work on older browsers
**Symptoms:** Console errors, functionality broken

**Solutions:**
1. Add polyfills for older browser support
2. Update babel configuration
3. Check browser support: https://caniuse.com

#### Issue: Mobile responsive broken
**Symptoms:** Layout broken on mobile

**Solutions:**
1. Check viewport meta tag in index.html
2. Verify Tailwind breakpoints
3. Test in DevTools device emulation
4. Check for hardcoded pixel values

---

## Build Issues

#### Issue: Build fails
**Symptoms:** `npm run build` produces errors

**Solutions:**
```bash
# Check for syntax errors
npm run lint

# Clear cache and rebuild
rm -rf dist node_modules/.vite
npm run build

# Check build output
npm run preview
```

#### Issue: Build is too large
**Symptoms:** dist/ folder is very large

**Solutions:**
1. Analyze bundle:
```bash
npm install -g vite-plugin-visualizer
```

2. Enable tree-shaking in vite.config.js
3. Remove unused dependencies
4. Use dynamic imports for code splitting

---

## Performance Issues

#### Issue: Page loads slowly
**Symptoms:** Slow initial load time

**Solutions:**
1. Check network tab in DevTools
2. Enable gzip compression
3. Optimize images
4. Lazy load components:
```javascript
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
```

#### Issue: High memory usage
**Symptoms:** App becomes sluggish over time

**Solutions:**
1. Check for memory leaks:
```javascript
useEffect(() => {
  return () => {
    // Cleanup code
  };
}, []);
```

2. Clear unnecessary event listeners
3. Profile with DevTools Performance tab

---

## Deployment Issues

#### Issue: CORS errors in production
**Symptoms:** API calls fail with CORS error

**Solutions:**
1. Configure CORS on backend
2. Use proxy in development:
```javascript
// vite.config.js
export default defineConfig({
  server: {
    proxy: {
      '/api': 'http://backend-url'
    }
  }
})
```

#### Issue: Routes not working after deployment
**Symptoms:** Page refreshes result in 404

**Solutions:**
1. Vercel/Netlify: Add `_redirects` file
2. Traditional hosting: Configure server rewrites
3. Check production build with `npm run preview`

---

## Git & Version Control

#### Issue: Merge conflicts
**Solutions:**
```bash
# View conflicts
git status

# Resolve conflicts manually, then
git add .
git commit -m "Resolve merge conflicts"
```

#### Issue: Accidental commits
**Solutions:**
```bash
# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1
```

---

## Getting Help

### Resources
- [React Documentation](https://react.dev)
- [Vite Documentation](https://vite.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion)
- [Zustand GitHub](https://github.com/pmndrs/zustand)

### Debug Mode
Enable detailed console logging:
```javascript
// In store.js
const log = (action, newState) => {
  console.group(`🟦 Store Update`);
  console.log('Action:', action);
  console.log('New State:', newState);
  console.groupEnd();
};
```

### Browser DevTools Tips
1. **React DevTools** - Inspect component props/state
2. **Redux DevTools** - Time-travel debug (works with Zustand)
3. **Network Tab** - Check API calls and responses
4. **Console** - Check for errors and warnings
5. **Performance** - Profile rendering performance

---

## Preventive Measures

### Code Quality
```bash
# Run linter before committing
npm run lint

# Format code consistently
npm install -D prettier
npx prettier --write src/
```

### Testing Setup (Future)
```bash
npm install -D vitest @testing-library/react
npm run test
```

### Pre-commit Hooks
```bash
npm install -D husky lint-staged
npx husky install
```

---

## Still Having Issues?

1. Check the error message carefully
2. Search GitHub Issues
3. Ask on Stack Overflow
4. Check project documentation
5. Create a minimal reproduction

