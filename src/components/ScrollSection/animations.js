const openCurtains = (tl) => {
  tl.to(".curtain-left", { scaleX: 0, duration: 1, ease: "power3.out" })
    .to(".curtain-right", { scaleX: 0, duration: 1, ease: "power3.out" }, "<");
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
  quote: { build: openCurtains },
  about: { build: revealAbout, skipIfVisible: true },
  projects: { build: revealProjects, skipIfVisible: true },
};
