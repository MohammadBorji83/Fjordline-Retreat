import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
export function mount(root: HTMLElement) {
  const media = gsap.matchMedia();
  // Keep the latest diagnostic for each lifecycle phase in the Performance panel.
  function measure(phase: "ready" | "released") {
    const name = "fjordline:" + phase;
    const owned = ScrollTrigger.getAll().filter(
      (t) => t.trigger && root.contains(t.trigger),
    );
    performance.clearMarks(name);
    performance.mark(name, {
      detail: {
        owned: owned.length,
        detached: ScrollTrigger.getAll().filter((t) => !t.trigger?.isConnected)
          .length,
      },
    });
  }
  const query = <T extends HTMLElement = HTMLElement>(s: string) =>
    root.querySelector<T>(s);
  const all = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
  const journey = query(".journey");
  const hero = query(".hero");
  let entered = false;
  const ctx = gsap.context(() => {
    media.add(
      {
        wide: "(min-width: 900px) and (min-height: 690px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (state) => {
        if (!state.conditions?.motion) return;
        const wide = state.conditions.wide;
        if (scrollY < 10 && !entered) {
          entered = true;
          const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
          if (hero) {
            intro
              .from(
                ".sky",
                {
                  scale: wide ? 1.045 : 1.02,
                  clipPath: "inset(0% 1.1%)",
                  duration: 1.65,
                },
                0,
              )
              .from(
                ".verse > span",
                {
                  yPercent: wide ? 17 : 10,
                  opacity: 0.76,
                  clipPath: "inset(0 0 15% 0)",
                  duration: 0.85,
                  stagger: 0.105,
                },
                0.04,
              )
              .from(
                ".heroCopy .label",
                { x: -10, opacity: 0.78, duration: 0.72 },
                0,
              );
          } else {
            const titles = all(".lead h1,.booking h1");
            if (titles.length)
              intro.from(titles, { y: 10, opacity: 0.83, duration: 0.65 });
          }
        }
        if (journey && hero) {
          if (wide) {
            // A CSS sticky viewport supplies the one short hold. ScrollTrigger only
            // reads native scroll progress, with no spacers and no scroll handlers.
            const scene = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                id: "fjord-into-suite",
                trigger: journey,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
            scene
              .to(".landscape", { scale: 1.075, yPercent: 2, duration: 1 }, 0)
              .to(".water", { yPercent: -2.2, scale: 1.025, duration: 1 }, 0)
              .to(".heroCopy", { yPercent: -7, duration: 1 }, 0)
              .fromTo(
                ".inside",
                { opacity: 0, scale: 1.13, maskSize: "76% 100%" },
                {
                  opacity: 1,
                  scale: 1,
                  maskSize: "155% 100%",
                  duration: 0.84,
                  ease: "sine.inOut",
                },
                0.16,
              );
          } else {
            gsap.to(".landscape", {
              scrollTrigger: {
                id: "mobile-panorama",
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
              yPercent: 6,
              scale: 1.035,
              ease: "none",
            });
          }
        }
        const cards = all(".trio > a");
        if (cards.length && wide) {
          gsap.from(cards, {
            scrollTrigger: {
              id: "collection",
              trigger: ".trio",
              start: "top 96%",
              end: "top 52%",
              scrub: true,
            },
            y: 48,
            stagger: 0.13,
            opacity: 0.72,
            ease: "power1.out",
          });
        }
        // Recreate only the editorial tracks after filters replace their results.
        // Never animate the modal, a hidden image, or the user's focused controls.
        function chapters() {
          return gsap.context(() => {
            for (const frame of all(
              ".pair > .frame,.stay > .frame,.essay > .frame,.photos .frame",
            )) {
              const subject = frame.closest<HTMLElement>(".essay") || frame;
              const chapter = gsap.timeline({
                scrollTrigger: {
                  trigger: subject,
                  start: "top 98%",
                  end: "top 62%",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
                defaults: { ease: "power1.out" },
              });
              chapter.fromTo(
                frame,
                {
                  clipPath: wide ? "inset(0 4% 10% 0)" : "inset(0 0 4% 0)",
                  opacity: 0.8,
                },
                { clipPath: "inset(0 0% 0% 0)", opacity: 1, duration: 1 },
                0,
              );
              const prose = frame.parentElement?.querySelector(".prose");
              if (prose && wide)
                chapter.fromTo(
                  prose,
                  { y: 24, opacity: 0.7 },
                  { y: 0, opacity: 1, duration: 0.8 },
                  0.2,
                );
            }
          }, root);
        }
        let tracks = chapters();
        let raf = 0;
        const refresh = () => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            measure("ready");
          });
        };
        const observer = new MutationObserver(() => {
          tracks.revert();
          tracks = chapters();
          refresh();
        });
        all("[data-results]").forEach((grid) =>
          observer.observe(grid, { childList: true }),
        );
        root.addEventListener("toggle", refresh, true);
        refresh();
        return () => {
          observer.disconnect();
          root.removeEventListener("toggle", refresh, true);
          cancelAnimationFrame(raf);
          tracks.revert();
        };
      },
      root,
    );
  }, root);
  return () => {
    media.revert();
    ctx.revert();
    measure("released");
  };
}
