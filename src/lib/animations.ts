
// Define standard animation variants for framer-motion
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } }
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export const fadeInDown = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
};

export const staggerContainer = (staggerChildren: number = 0.1) => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren
    }
  }
});

export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4 }
};

// Slide variants
export const slideIn = (direction: 'left' | 'right' | 'up' | 'down', delay: number = 0) => {
  const directions = {
    left: { x: -50, y: 0 },
    right: { x: 50, y: 0 },
    up: { x: 0, y: 50 },
    down: { x: 0, y: -50 }
  };
  
  return {
    hidden: { 
      ...directions[direction], 
      opacity: 0 
    },
    visible: { 
      x: 0, 
      y: 0, 
      opacity: 1, 
      transition: { 
        duration: 0.4, 
        delay, 
        ease: [0.25, 0.1, 0.25, 1.0] 
      } 
    }
  };
};

// Scale variants
export const scaleIn = (delay: number = 0) => ({
  hidden: { scale: 0.9, opacity: 0 },
  visible: { 
    scale: 1, 
    opacity: 1, 
    transition: { 
      duration: 0.4, 
      delay, 
      ease: [0.25, 0.1, 0.25, 1.0] 
    } 
  }
});

// Hover animations
export const hoverScale = {
  scale: 1.03,
  transition: { duration: 0.3 }
};

export const hoverLift = {
  y: -5,
  transition: { duration: 0.3 }
};
