# Train Experience: Animations, Accessibility & Responsive Design

## Overview

This guide documents the animation patterns, accessibility features, and responsive design principles implemented across the Training Hub (`/train`) experience.

## 📐 Animation Architecture

### Core Animation Library

All animation patterns are centralized in `/lib/animation-config.ts`, which provides:

- **Consistent motion language** across the Train experience
- **Performance-optimized** transitions using `framer-motion`
- **Reduced motion support** for accessibility
- **Reusable animation variants** to avoid repetition

### Animation Variants

#### 1. **fadeIn** - Simple opacity transition
```typescript
// Used for: Loading state transitions, empty states
initial: { opacity: 0 }
animate: { opacity: 1, duration: 0.3s }
exit: { opacity: 0, duration: 0.2s }
```

#### 2. **fadeInUp** - Fade with upward motion
```typescript
// Used for: Header sections, primary content blocks
initial: { opacity: 0, y: 20 }
animate: { opacity: 1, y: 0, duration: 0.4s }
exit: { opacity: 0, y: -10, duration: 0.2s }
```

#### 3. **staggerContainer + staggerItem** - Sequential list animations
```typescript
// Used for: Problem lists, topic cards, contest listings
staggerContainer: { staggerChildren: 0.08, delayChildren: 0.1 }
staggerItem: { opacity: 0 → 1, y: 12 → 0, duration: 0.4s }
```

#### 4. **scaleIn** - Scale with fade
```typescript
// Used for: Interactive cards, modal content
initial: { opacity: 0, scale: 0.95 }
animate: { opacity: 1, scale: 1, duration: 0.3s }
```

### Performance Guidelines

1. **Duration**: Keep animations between 0.2-0.5s
2. **Stagger delay**: Use 0.08s between items for optimal perceived performance
3. **GPU acceleration**: Animate `opacity`, `transform` properties only
4. **Avoid layout shifts**: Use skeleton loaders to prevent CLS (Cumulative Layout Shift)

## 🎨 Skeleton Loading States

### Implementation

Skeleton components are defined in `/components/train/skeletons.tsx`:

- `DailyChallengeSkeleton` - 3 problem card placeholders
- `TopicLadderSkeleton` - 9 topic progress bars
- `ProblemRecosSkeleton` - 6 problem cards in grid
- `SpeedrunSkeleton` - Difficulty controls + current problem
- `ContestsSkeleton` - 3 contest card placeholders

### Benefits

- **Reduces perceived load time** by showing structure immediately
- **Prevents layout shift** (CLS = 0) by reserving space
- **Improves UX** with clear visual feedback
- **Matches content structure** exactly for seamless transition

### Usage Pattern

```tsx
<AnimatePresence mode='wait'>
  {isLoading ? (
    <motion.div variants={fadeIn}>
      <ComponentSkeleton />
    </motion.div>
  ) : (
    <motion.div variants={staggerContainer}>
      {/* Actual content */}
    </motion.div>
  )}
</AnimatePresence>
```

## ♿ Accessibility Features

### ARIA Labels & Roles

All interactive elements include descriptive `aria-label` attributes:

```tsx
// Example: Daily Challenge problem
<Badge aria-label={`Difficulty rating ${p.rating}`}>
  CF {p.rating}
</Badge>

<Button aria-label={`Solve problem ${p.title}`}>
  Solve now
</Button>
```

### Screen Reader Support

1. **Live regions**: Loading states use `role="status"` and `aria-live="polite"`
2. **Button states**: Toggle buttons use `aria-pressed` for state indication
3. **Form labels**: All inputs have associated `<label>` with `htmlFor` or `aria-label`
4. **Timers**: Countdown timers use `role="timer"` with `aria-live="off"` to avoid constant announcements

### Keyboard Navigation

- All buttons are keyboard accessible (`tab` + `enter`/`space`)
- Focus states use `:focus-visible` for keyboard-only indication
- Button groups use `role="group"` with descriptive labels
- No keyboard traps in modal/sheet components

### Reduced Motion Support

The animation system respects `prefers-reduced-motion`:

```typescript
export const shouldReduceMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};
```

When enabled:
- Transitions become instant or near-instant
- Complex animations are simplified
- Stagger effects are disabled

## 📱 Responsive Design

### Breakpoints

Following Tailwind's default breakpoints:

- **Mobile**: `< 640px` - Single column, collapsed controls
- **Tablet**: `640px - 1024px` - 2-column grids where applicable
- **Desktop**: `≥ 1024px` - Full 3-column layout with sticky behaviors

### Responsive Patterns

#### Grid Layouts

```tsx
// Topic Ladder - Responsive grid
<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
  {/* Cards adapt from 1 → 2 → 3 columns */}
</div>
```

#### Flex Wrapping

```tsx
// Header badges - Wrap on small screens
<div className='flex flex-wrap items-center gap-2'>
  {/* Badges wrap naturally */}
</div>
```

#### Column Spanning

```tsx
// Row layout - 2:1 ratio on desktop, stacked on mobile
<div className='grid grid-cols-1 lg:grid-cols-3 gap-4'>
  <div className='lg:col-span-2'>{/* Main content */}</div>
  <div className='lg:col-span-1'>{/* Sidebar */}</div>
</div>
```

### Mobile Optimizations

1. **Touch targets**: Minimum 44x44px for all interactive elements
2. **Input types**: `inputMode='numeric'` for number fields on mobile keyboards
3. **Scroll areas**: Use `overflow-x-auto` with minimum widths to enable horizontal scroll
4. **Spacing**: Increased gap on mobile for easier tapping

### Height Management

All card components use `h-full` to ensure equal heights in grid layouts:

```tsx
<Card className='border h-full'>
  {/* Content stretches to match siblings */}
</Card>
```

## 🏗️ Component Structure

### Train Page Layout

```
/train
├── TrainHeader - Greeting, stats, session controls
├── Row 1 (lg:grid-cols-3)
│   ├── TopicLadder (col-span-2)
│   └── DailyChallenge (col-span-1)
├── Row 2 (lg:grid-cols-3)
│   ├── ProblemRecos (col-span-2)
│   └── Speedrun (col-span-1)
└── Row 3 (full-width)
    └── UpcomingContests
```

### Animation Sequence

1. **Page load**: Stagger container animates all sections sequentially
2. **Data fetch**: Each component shows skeleton immediately
3. **Data loaded**: Fade out skeleton, fade in + stagger actual content
4. **User interaction**: Instant feedback with scale/fade transitions

## 🔧 Development Guidelines

### Adding New Animated Components

1. Import animation variants from `/lib/animation-config.ts`
2. Wrap component in `motion.div` with `variants`
3. Use `AnimatePresence` for conditional rendering
4. Add appropriate `aria-` attributes
5. Create skeleton loader in `/components/train/skeletons.tsx`

### Example Template

```tsx
import { motion, AnimatePresence } from 'framer-motion';
import { fadeIn, staggerContainer, staggerItem } from '@/lib/animation-config';
import { YourSkeleton } from './skeletons';

export function YourComponent() {
  const { data, isLoading } = useSWR('/api/endpoint', fetcher);

  return (
    <Card className='border h-full'>
      <CardHeader>
        <CardTitle>Your Title</CardTitle>
      </CardHeader>
      <CardContent>
        <AnimatePresence mode='wait'>
          {isLoading ? (
            <motion.div key='loading' variants={fadeIn}>
              <YourSkeleton />
            </motion.div>
          ) : data.length === 0 ? (
            <motion.div key='empty' variants={fadeIn} role='status'>
              No data yet.
            </motion.div>
          ) : (
            <motion.div key='content' variants={staggerContainer}>
              {data.map(item => (
                <motion.div key={item.id} variants={staggerItem}>
                  {/* Content with aria-labels */}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
```

## 🎯 Best Practices

### Do's ✅

- Use centralized animation variants for consistency
- Add skeleton loaders for all async data
- Include descriptive `aria-label` on all interactive elements
- Test with keyboard navigation
- Test with screen reader (VoiceOver/NVDA)
- Use semantic HTML (`<button>`, `<label>`, etc.)
- Respect `prefers-reduced-motion`

### Don'ts ❌

- Don't create ad-hoc animation objects inline
- Don't skip loading states (causes layout shift)
- Don't use generic labels like "Click here"
- Don't forget focus states
- Don't animate expensive properties (width, height, etc.)
- Don't use animations longer than 0.5s

## 🧪 Testing Checklist

Before shipping animated components:

- [ ] Animations run smoothly (no jank)
- [ ] Loading → Loaded transition is smooth
- [ ] No layout shift (CLS = 0)
- [ ] Works with `prefers-reduced-motion`
- [ ] All buttons keyboard accessible
- [ ] All inputs have labels
- [ ] Screen reader announces content correctly
- [ ] Touch targets ≥ 44x44px on mobile
- [ ] Responsive at all breakpoints (375px, 768px, 1024px, 1920px)

## 📦 Files Modified/Created

### Created
- `/lib/animation-config.ts` - Central animation variants
- `/components/train/skeletons.tsx` - Loading state components
- `/components/ui/skeleton.tsx` - Base skeleton utilities
- `/TRAIN_ANIMATIONS_GUIDE.md` - This documentation

### Modified
- `/app/train/page.tsx` - Added page-level stagger animation
- `/components/train/header.tsx` - Animations + accessibility
- `/components/train/daily-challenge.tsx` - Full animation + skeleton + a11y
- `/components/train/topic-ladder.tsx` - Full animation + skeleton + a11y
- `/components/train/problem-recos.tsx` - Full animation + skeleton + a11y
- `/components/train/speedrun.tsx` - Full animation + a11y
- `/components/train/contests.tsx` - Full animation + skeleton + a11y

## 📚 Related Documentation

- [Framer Motion Docs](https://www.framer.com/motion/)
- [WAI-ARIA Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)
- [Tailwind CSS Responsive Design](https://tailwindcss.com/docs/responsive-design)

---

**Last Updated**: Implementation of Train experience animations, accessibility, and responsive design
**Maintained By**: Development team
**Questions?**: Check component source or create a discussion thread
