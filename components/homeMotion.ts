import gsap from "gsap";

// The five vertices follow the glazing in the original 1672 × 941 photograph.
// Both the hairline and the photograph use the same coordinate system.
const sill = [
  [1219, 624],
  [1219, 624],
  [1308, 624],
  [1413, 624],
  [1413, 624],
];
const windowFrame = [
  [1219, 624],
  [1219, 539],
  [1308, 441],
  [1413, 536],
  [1413, 624],
];
const doorway = [
  [958, 824],
  [958, 489],
  [1308, 156],
  [1658, 489],
  [1658, 824],
];
const room = [
  [500, 1100],
  [500, 260],
  [1250, -435],
  [2000, 260],
  [2000, 1100],
];
const open = [
  [-20, 1100],
  [-20, -20],
  [990, -900],
  [2000, -20],
  [2000, 1100],
];

function aperture(vertices: number[][]) {
  return {
    clipPath: `polygon(${vertices.map(([x, y]) => `${(100 * x) / 1672}% ${(100 * y) / 941}%`).join(",")})`,
    points: vertices.map(([x, y]) => `${x},${y}`).join(" "),
  };
}

function crossing(root: HTMLElement, signal: AbortSignal) {
  const threshold = root.querySelector<HTMLElement>(".threshold")!;
  const inside = root.querySelector<HTMLElement>(".inside")!;
  const fire = new Image();
  fire.fetchPriority = "low";
  fire.src = "/assets/chair.webp";
  void fire
    .decode()
    .then(() => {
      if (signal.aborted) return;
      inside.style.background = `linear-gradient(90deg, #121c1b91, #1a171444 50%, transparent 76%),url("${fire.src}") right center / cover`;
      threshold.dataset.ready = "";
    })
    .catch(() => {
      // Leave the fjord in place if the optional second exposure is unavailable.
    });
  signal.addEventListener(
    "abort",
    () => {
      inside.style.removeProperty("background");
      delete threshold.dataset.ready;
    },
    { once: true },
  );

  const start = aperture(sill);
  gsap.set(".iris", { clipPath: start.clipPath });
  gsap.set(".roof", { attr: { points: start.points } });
  gsap.set(".landscape", { scale: 1 });
  const scene = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      id: "fjord-to-fireside",
      trigger: ".journey",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
    },
  });
  scene
    .addLabel("shore", 0)
    .addLabel("glass", 0.25)
    .addLabel("threshold", 0.5)
    .addLabel("hearth", 0.75)
    .to(".landscape", { scale: 1.034, duration: 1 }, "shore")
    .to(".water", { yPercent: -1.85, scale: 1.023, duration: 1 }, "shore")
    .to(".heroCopy", { yPercent: -4, duration: 1 }, "shore")
    .to(".verse:last-child", { xPercent: -6, duration: 0.72 }, "glass")
    .fromTo(
      inside,
      { opacity: 0, scale: 1.046, transformOrigin: "100% 50%" },
      { opacity: 1, scale: 1, duration: 0.54, ease: "power1.out" },
      0.145,
    )
    .to(".outsideName", { opacity: 0, duration: 0.12 }, 0.43)
    .to(".insideName", { opacity: 1, duration: 0.12 }, 0.55)
    .fromTo(".roof", { opacity: 0 }, { opacity: 0.93, duration: 0.12 }, 0.02)
    .to(".roof", { opacity: 0, duration: 0.33 }, 0.51);

  // Keep the fire at photographic scale as the outline travels past the viewer.

  [windowFrame, doorway, room, open].forEach((shape, index) => {
    const { clipPath, points } = aperture(shape);
    scene
      .to(".iris", { clipPath, duration: 0.25 }, index * 0.25)
      .to(".roof", { attr: { points }, duration: 0.25 }, index * 0.25);
  });
}

function arrival(root: HTMLElement, wide: boolean, signal: AbortSignal) {
  const image = root.querySelector<HTMLImageElement>(".sky img")!;
  if (image.classList.contains("backup")) return;
  const scope = gsap.context(() => {}, root);
  let timeline: gsap.core.Timeline | undefined;
  let interrupted = false;
  const settle = () => {
    interrupted = true;
    timeline?.progress(1).pause();
  };
  for (const event of ["scroll", "pointerdown", "keydown", "focusin"])
    window.addEventListener(event, settle, {
      once: true,
      passive: true,
      signal,
    });
  void image
    .decode()
    .then(() => {
      if (
        interrupted ||
        signal.aborted ||
        scrollY > 0 ||
        document.hidden ||
        !image.isConnected ||
        !image.naturalWidth
      )
        return;
      const resource = performance.getEntriesByName(image.currentSrc)[0] as
        PerformanceResourceTiming | undefined;
      let warm = resource?.transferSize === 0 && resource.decodedBodySize > 0;
      try {
        warm = warm || sessionStorage.getItem("fjordline:arrival") === "seen";
        sessionStorage.setItem("fjordline:arrival", "seen");
      } catch {
        /* Storage can be disabled. Resource timing remains optional. */
      }
      if (warm) return;
      scope.add(() => {
        performance.clearMarks("fjordline:arrival");
        performance.mark("fjordline:arrival");
        timeline = gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .addLabel("light", 0)
          .addLabel("voice", 0.09)
          .addLabel("place", 0.24)
          .from(
            ".waterline i",
            { scaleX: 0, duration: 0.52, stagger: 0.07 },
            "light",
          )
          .from(
            ".exposure",
            {
              scale: wide ? 1.029 : 1.012,
              transformOrigin: "78% 66.7%",
              duration: wide ? 1.04 : 0.68,
            },
            "light",
          )
          .from(
            ".verse > span",
            {
              yPercent: wide ? 12 : 6,
              opacity: 0.8,
              duration: 0.59,
              stagger: 0.075,
            },
            "voice",
          )
          .from(".place", { x: -8, opacity: 0.74, duration: 0.42 }, "place")
          .from(
            ".hero .button svg path",
            { x: -7, duration: 0.33 },
            "place+=0.08",
          );
        if (wide)
          timeline
            .fromTo(
              ".firstLight",
              { scaleX: 0, opacity: 0.68 },
              { scaleX: 1, duration: 0.52, ease: "power2.inOut" },
              0,
            )
            .to(".firstLight", { opacity: 0, duration: 0.4 }, 0.44)
            .from(
              ".rail",
              { scaleX: 0, transformOrigin: "left", duration: 0.62 },
              0.16,
            );
      });
    })
    .catch(() => {
      /* The static heading, navigation and actions are already usable. */
    });
}

function chapters(wide: boolean) {
  const track = (trigger: string, end = "top 49%") =>
    gsap.timeline({
      defaults: { ease: "power1.out" },
      scrollTrigger: { trigger, start: "top 97%", end, scrub: true },
    });
  const distance = wide ? 46 : 17;
  track(".story .plates")
    .from(
      ".story .frame:first-child",
      { clipPath: "inset(0 0 16% 0)", duration: 1 },
      0,
    )
    .from(".story .frame:last-child", { y: distance, duration: 0.85 }, 0.24)
    .from(".story h2", { x: wide ? 18 : 0, duration: 0.7 }, 0.22);
  if (wide)
    track(".trio", "top 36%").from(
      ".trio .frame",
      { clipPath: "inset(0 0 20% 0)", stagger: 0.12, duration: 0.74 },
      0,
    );
  else
    gsap.utils.toArray<HTMLElement>(".trio .frame").forEach((frame) => {
      gsap.from(frame, {
        clipPath: "inset(0 6% 0 0)",
        scrollTrigger: {
          trigger: frame,
          start: "top 96%",
          end: "top 65%",
          scrub: true,
        },
      });
    });
  track(".tide", "bottom top")
    .fromTo(
      ".tide .frame",
      { yPercent: wide ? -4 : -2 },
      { yPercent: wide ? 4 : 2, ease: "none", duration: 1 },
      0,
    )
    .from(".tide h2 em", { x: wide ? -26 : -10, duration: 0.44 }, 0);
  track(".supper .plates")
    .from(
      ".supper .frame:first-child",
      { clipPath: "inset(0 9% 0 9%)", duration: 0.87 },
      0,
    )
    .from(
      ".supper .frame:last-child",
      { x: -distance * 0.48, y: distance * 0.52, duration: 0.85 },
      0.24,
    );
}

// Called inside the route's existing matchMedia context. It owns every tween
// and trigger, including the late arrival context created before decoding.
export function homeMotion(root: HTMLElement, wide: boolean, first: boolean) {
  const controller = new AbortController();
  if (first && scrollY === 0) arrival(root, wide, controller.signal);
  if (wide) crossing(root, controller.signal);
  else
    gsap.to(".landscape", {
      yPercent: 3.2,
      scale: 1.018,
      ease: "none",
      scrollTrigger: {
        id: "mobile-panorama",
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  chapters(wide);
  return () => controller.abort();
}
