// The springy feel shared by the site's hover animations.
export const bounce = { type: "spring", bounce: 0.25, duration: 0.5 } as const;

// Lifts an element up and to the right to reveal the pattern behind it.
export const lift = (distance: number) => ({
  rest: { x: 0, y: 0 },
  hover: { x: distance, y: -distance },
});
