// Cinematic: the scene sticks to the screen (CSS position: sticky) and the scroll drives it.
// The curtains open slowly while the quote grows into focus, then it holds for a beat
// before the page moves on. Scrolling up plays it backwards.
const openCurtains = (tl) => {
  tl.to(".curtain-left", { scaleX: 0, duration: 1, ease: "power1.inOut" })
    .to(".curtain-right", { scaleX: 0, duration: 1, ease: "power1.inOut" }, "<")
    .fromTo(".quote-text", { scale: 0.9, opacity: 0.35 }, { scale: 1, opacity: 1, duration: 1, ease: "power1.out" }, "<")
    .to({}, { duration: 0.35 }); // hold the open scene
};

const revealAbout = (tl) => {
  // Header (lighter motion)
  tl.from(".aboutme-name", { opacity: 0, y: 30, duration: 0.6, ease: "power3.out" })
    // Cards (sequential + softer motion)
    .from(".card", { opacity: 0, y: 40, duration: 0.7, ease: "power3.out", stagger: 0.15 }, "-=0.2")
    // Image (slightly delayed + softer slide)
    .from(".aboutme-image", { opacity: 0, x: 30, duration: 0.7, ease: "power3.out" }, "-=0.4")
    .from(".aboutme-footer", { opacity: 0, y: 30, duration: 0.6, ease: "power3.out" }, "-=0.1");
};

const revealProjects = (tl) => {
  tl.from(".project-card", {
    opacity: 0,
    x: (i) => (i % 2 === 0 ? -200 : 200),
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.4,
  });
};

export const animations = {
  quote: {
    build: openCurtains,
    // The scroll track is 1.5 screens longer than the scene, so the scene plays slowly while
    // it sticks. Sticky positioning reserves that space in the layout up front, so nothing
    // jumps when GSAP loads (GSAP's own pin inserts a spacer and shifted the page on mobile).
    // scrub: 1.5 makes the curtains glide after the scroll position instead of following it.
    scrollTrigger: { start: "top top", end: "bottom bottom", scrub: 1.5 },
  },
  about: { build: revealAbout, skipIfVisible: true },
  projects: { build: revealProjects, skipIfVisible: true },
};
