/**
 * Animation Configuration for Train Experience
 * 
 * This module provides consistent animation patterns across the Training Hub.
 * It leverages framer-motion for smooth, performance-optimized transitions.
 * 
 * Animation Guidelines:
 * - Use staggered animations for lists/grids to enhance perceived performance
 * - Keep durations between 0.2-0.5s for optimal UX
 * - Use "reduced motion" preferences for accessibility
 * - Animate opacity and transforms together for smooth effects
 */

import type { Variants } from 'framer-motion';

// Reduced motion check
export const shouldReduceMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Fade in from top
export const fadeInUp: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    }
  },
  exit: { 
    opacity: 0, 
    y: -10,
    transition: { duration: 0.2 }
  }
};

// Fade in from left
export const fadeInLeft: Variants = {
  initial: { opacity: 0, x: -20 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    }
  }
};

// Fade in from right
export const fadeInRight: Variants = {
  initial: { opacity: 0, x: 20 },
  animate: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    }
  }
};

// Simple fade in
export const fadeIn: Variants = {
  initial: { opacity: 0 },
  animate: { 
    opacity: 1,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.2 }
  }
};

// Scale in
export const scaleIn: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    }
  }
};

// Container for staggered children
export const staggerContainer: Variants = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    }
  }
};

// Item in a staggered container
export const staggerItem: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut',
    }
  }
};

// Loading to loaded state
export const loadingToLoaded: Variants = {
  loading: { 
    opacity: 0.6,
    scale: 0.98,
  },
  loaded: { 
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
      ease: 'easeOut',
    }
  }
};

// Card hover effect (subtle)
export const cardHover = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.02,
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    }
  }
};

// Shimmer effect for skeletons
export const shimmer: Variants = {
  initial: {
    backgroundPosition: '-200% 0',
  },
  animate: {
    backgroundPosition: '200% 0',
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'linear',
    }
  }
};

// Spring config for interactive elements
export const springConfig = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 20,
};
