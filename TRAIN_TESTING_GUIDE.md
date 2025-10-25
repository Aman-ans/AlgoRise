# Train Experience - Testing Guide

## Quick Start

This guide helps you test the newly implemented animations, accessibility features, and responsive design for the Training Hub.

## 🚀 Running the Application

```bash
# Start the development server
npm run dev

# Open in browser
# Navigate to http://localhost:3000/train
```

## 🎨 Testing Animations

### 1. Page Load Animations
**What to test:** Sections should animate in sequentially when the page loads.

**Steps:**
1. Navigate to `/train`
2. Observe the header, then rows of components appearing in sequence
3. Each should fade in with a slight upward motion
4. Timing: 0.08s stagger between sections

**Expected:** Smooth, professional entrance with no jank.

### 2. Loading State Transitions
**What to test:** Skeleton loaders should transition smoothly to actual content.

**Steps:**
1. Open DevTools → Network tab
2. Throttle to "Slow 3G"
3. Refresh `/train` page
4. Observe skeleton loaders for each section
5. Watch them fade out and actual content fade in

**Expected:** No layout shift, smooth opacity transitions.

### 3. Problem List Stagger
**What to test:** Lists should animate items sequentially.

**Steps:**
1. Wait for Daily Challenge section to load
2. Observe each problem card appearing with stagger effect
3. Same for Topic Ladder cards and Contest listings

**Expected:** Cards appear one after another with 0.08s delay.

### 4. Speedrun Problem Switch
**What to test:** Current problem should smoothly transition when clicking "Next".

**Steps:**
1. Scroll to Speedrun Mode
2. Click "Start"
3. Wait for problems to load
4. Click "Next" button repeatedly
5. Watch problem name and badges transition

**Expected:** Smooth fade out/in with AnimatePresence.

## ♿ Testing Accessibility

### Keyboard Navigation
**What to test:** All interactive elements accessible via keyboard.

**Steps:**
1. Navigate to `/train`
2. Press `Tab` repeatedly to move through elements
3. Press `Shift + Tab` to move backwards
4. Press `Enter` or `Space` to activate buttons
5. Verify focus indicator is visible on each element

**Expected:** 
- Clear focus ring around focused element
- Logical tab order (top to bottom, left to right)
- All buttons activatable via keyboard
- No keyboard traps

### Screen Reader Testing

#### On macOS (VoiceOver)
```bash
# Enable VoiceOver
Cmd + F5

# Navigate
VO + Right Arrow (next element)
VO + Left Arrow (previous element)
```

**Steps:**
1. Navigate to `/train`
2. Use VO to read through the page
3. Verify announcements for:
   - "Loading daily challenge" (loading state)
   - Problem names and ratings
   - Button purposes ("Solve problem...")
   - Badge contents with context

**Expected:** All content announced with context.

#### On Windows (NVDA)
1. Download and install [NVDA](https://www.nvaccess.org/)
2. Press `NVDA + Down Arrow` to read next element
3. Verify same announcements as macOS

### Reduced Motion
**What to test:** Animations should be simplified/removed when user prefers reduced motion.

**Steps:**

#### On macOS:
1. System Preferences → Accessibility → Display
2. Enable "Reduce motion"
3. Refresh `/train` page
4. Observe animations become instant

#### On Windows:
1. Settings → Ease of Access → Display
2. Enable "Show animations"
3. Refresh `/train` page

**Expected:** Transitions become near-instant (0.01ms).

## 📱 Testing Responsive Design

### Mobile (375px - iPhone SE)
**What to test:** Layout stacks properly, touch targets adequate.

**Steps:**
1. Open DevTools → Toggle device toolbar
2. Select "iPhone SE" or set width to 375px
3. Navigate through page
4. Try interacting with all buttons
5. Verify spacing and readability

**Expected:**
- Single column layout
- All text readable
- Buttons minimum 44x44px
- No horizontal overflow
- Cards stack vertically

### Tablet (768px - iPad)
**What to test:** Intermediate layout with 2-column grids.

**Steps:**
1. Set viewport to 768px width
2. Check Topic Ladder → should show 2 columns
3. Check Problem Recos → should show 2 columns
4. Verify control layouts adapt

**Expected:**
- Topic Ladder: 2 columns
- Problem Recos: 2 columns
- Controls rearrange for better spacing

### Desktop (1024px+)
**What to test:** Full 3-column layout with proper spacing.

**Steps:**
1. Set viewport to 1920px width
2. Verify Topic Ladder → 3 columns
3. Check 2:1 ratio for main/sidebar layouts
4. Confirm all components have equal heights

**Expected:**
- Topic Ladder: 3 columns
- Main content spans 2 columns
- Sidebar spans 1 column
- Cards have equal heights

## 🔍 Visual Testing Checklist

### Loading States
- [ ] Each section shows appropriate skeleton
- [ ] Skeletons match final content structure
- [ ] No "flash" of wrong content
- [ ] Smooth transition from skeleton to content

### Empty States
- [ ] Proper messaging when no data
- [ ] Helpful guidance (e.g., "Link CF handle")
- [ ] Consistent styling with rest of page
- [ ] Proper animations on empty state

### Interactive States
- [ ] Hover effects on cards (subtle scale)
- [ ] Focus rings on keyboard navigation
- [ ] Button press feedback (scale down slightly)
- [ ] Toggle button visual state (filled vs outline)

### Typography
- [ ] All text readable at all sizes
- [ ] Proper hierarchy (h1, h2, p)
- [ ] Adequate line spacing
- [ ] No text overflow or truncation issues

## 🎯 Manual Test Scenarios

### Scenario 1: First-time User
1. Navigate to `/train` (not logged in or no CF handle)
2. Verify empty states display correctly
3. Check that guidance messages appear
4. Ensure all animations still work

### Scenario 2: Active User with Data
1. Navigate to `/train` (with CF handle linked)
2. Verify data loads in all sections
3. Check stagger animations work properly
4. Test all interactive elements

### Scenario 3: Slow Network
1. Throttle network to "Slow 3G"
2. Navigate to `/train`
3. Verify skeleton loaders appear immediately
4. Ensure smooth transition when data arrives
5. Check no layout shift occurs

### Scenario 4: Mobile User
1. Use actual mobile device or emulator
2. Navigate to `/train`
3. Test touch interactions
4. Verify scrolling is smooth
5. Check all buttons are easily tappable

## 🐛 Common Issues to Watch For

### Animations
- ❌ **Jank or stuttering** → Check if animating expensive properties
- ❌ **Delayed interactions** → Animations might be too long
- ❌ **Layout shift** → Skeleton doesn't match content size

### Accessibility
- ❌ **Missing focus indicator** → Check CSS overrides
- ❌ **Illogical tab order** → Verify DOM structure
- ❌ **Incomplete announcements** → Add more descriptive aria-labels

### Responsive
- ❌ **Horizontal scroll** → Check min-widths and overflows
- ❌ **Tiny touch targets** → Increase button padding
- ❌ **Overlapping content** → Adjust breakpoints or spacing

## 📊 Performance Benchmarks

Use Lighthouse to test (DevTools → Lighthouse):

**Target Scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 90+

**Key Metrics:**
- CLS (Cumulative Layout Shift): 0
- LCP (Largest Contentful Paint): < 2.5s
- FID (First Input Delay): < 100ms

## 🔧 Debugging Tips

### Animations Not Working
1. Check browser console for errors
2. Verify framer-motion imported correctly
3. Check AnimatePresence has proper key props
4. Ensure motion.div has variants prop

### Skeletons Not Showing
1. Check isLoading state in component
2. Verify skeleton component imported
3. Check AnimatePresence mode='wait'
4. Look for conditional rendering issues

### Focus Indicators Missing
1. Check if outline/ring styles overridden
2. Verify :focus-visible in globals.css
3. Test in different browsers
4. Check if other CSS is interfering

## ✅ Sign-off Checklist

Before marking testing complete:

- [ ] All animations run smoothly
- [ ] No layout shift observed
- [ ] Keyboard navigation works perfectly
- [ ] Screen reader announces all content
- [ ] Reduced motion is respected
- [ ] Responsive at all breakpoints
- [ ] Loading states display correctly
- [ ] Empty states show helpful messages
- [ ] All touch targets adequate on mobile
- [ ] Performance metrics meet targets
- [ ] No console errors or warnings

## 📞 Need Help?

If you encounter issues:

1. Check `/TRAIN_ANIMATIONS_GUIDE.md` for implementation details
2. Review `/TRAIN_UPDATES_SUMMARY.md` for what changed
3. Look at `/IMPLEMENTATION_CHECKLIST.md` for completeness
4. Check component source code for inline comments

## 🎉 Success Criteria

Testing is successful when:

✅ All animations feel natural and smooth  
✅ Page is fully keyboard navigable  
✅ Screen readers can access all content  
✅ Layout adapts gracefully to all screen sizes  
✅ Loading states prevent layout shift  
✅ Performance scores are green in Lighthouse  

---

**Happy Testing!** 🚀

_For questions or issues, refer to the comprehensive documentation in TRAIN_ANIMATIONS_GUIDE.md_
