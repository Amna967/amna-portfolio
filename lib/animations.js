// Shared Framer Motion settings so animation feels consistent everywhere.

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

// Animate once, slightly before the element fully enters the screen
export const viewportOnce = { once: true, amount: 0.2 };
