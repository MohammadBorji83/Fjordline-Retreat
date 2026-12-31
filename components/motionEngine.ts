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
        if (journey && hero) {
          let current = true;
          let frame = 0;
          void import("./homeMotion")
            .then(({ homeMotion }) => {
              if (!current) return;
              state.add(() => homeMotion(root, wide, !entered));
              entered = true;
              frame = requestAnimationFrame(() => {
                ScrollTrigger.refresh();
                measure("ready");
              });
            })
            .catch(() => {
              if (current) journey.dataset.still = "";
            });
          return () => {
            current = false;
            cancelAnimationFrame(frame);
            delete journey.dataset.still;
          };
        }
        if (scrollY < 10 && !entered) {
          entered = true;
          const titles = all(".lead h1,.booking h1");
          if (titles.length)
            gsap.from(titles, {
              y: 10,
              opacity: 0.83,
              duration: 0.65,
              ease: "power3.out",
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
