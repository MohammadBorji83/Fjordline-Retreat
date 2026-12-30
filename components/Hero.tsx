"use client";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "./ui";
import { photos } from "@/lib/content";
import { Arrows } from "./Arrows";
const scenes = ["fjord", "summit", "aurora"] as const;
function Panorama({ reflection = false }: { reflection?: boolean }) {
  return (
    <picture className={reflection ? "water" : "sky"} aria-hidden={reflection}>
      <source media="(max-width:640px)" srcSet="/assets/fjord-phone.webp" />
      <img
        width={1672}
        height={941}
        alt={reflection ? "" : photos.fjord[1]}
        fetchPriority={reflection ? "auto" : "high"}
        src="/assets/fjord.webp"
        srcSet="/assets/fjord-mid.webp 1080w, /assets/fjord.webp 1672w"
        sizes="100vw"
      />
    </picture>
  );
}
export function Hero({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [visited, setVisited] = useState([0]);
  function advance(delta: number) {
    const index = (active + delta + scenes.length) % scenes.length;
    if (!visited.includes(index)) setVisited([...visited, index]);
    setActive(index);
  }
  return (
    <div className="journey">
      <section className="hero" aria-label="Retreat views">
        <div className="landscape">
          {scenes.map(
            (id, i) =>
              visited.includes(i) && (
                <div
                  key={id}
                  className={i === active ? "slide active" : "slide"}
                  data-id={id}
                  aria-hidden={active !== i}
                >
                  {i === 0 ? (
                    <>
                      <Panorama />
                      <Panorama reflection />
                    </>
                  ) : (
                    <img
                      src={`/assets/${id}.webp`}
                      alt={photos[id][1]}
                      width={762}
                      height={506}
                    />
                  )}
                </div>
              ),
          )}
          <div className="inside" aria-hidden="true" />
        </div>
        {children}
        <div className="heroFoot">
          <span className="place">
            <Icon name="pin" />
            Lyngen, Norway
          </span>
          <div className="slides">
            <span className="count" aria-live="polite">
              0{active + 1}
              <span className="sr"> of 3, {photos[scenes[active]][0]}</span>
            </span>
            <i style={{ "--index": active } as CSSProperties} />
            03 <Arrows advance={advance} />
          </div>
        </div>
      </section>
    </div>
  );
}
