"use client";
import { useState, type CSSProperties, type ReactNode } from "react";
import { Icon } from "./ui";
import { photos } from "@/lib/content";
import { Arrows } from "./Arrows";
const scenes = ["fjord", "summit", "aurora"] as const;
function Panorama({ reflection = false }: { reflection?: boolean }) {
  const [backup, setBackup] = useState(false);
  return (
    <picture className={reflection ? "water" : "sky"} aria-hidden={reflection}>
      {backup ? (
        <img
          className="backup"
          src="/assets/fjord-sm.webp"
          width={480}
          height={270}
          alt={reflection ? "" : photos.fjord[1]}
          onError={(event) => {
            event.currentTarget.hidden = true;
          }}
        />
      ) : (
        <>
          <source media="(max-width:640px)" srcSet="/assets/fjord-phone.webp" />
          <img
            ref={(img) => {
              if (img?.complete && !img.naturalWidth) setBackup(true);
            }}
            onError={() => setBackup(true)}
            width={1672}
            height={941}
            alt={reflection ? "" : photos.fjord[1]}
            fetchPriority={reflection ? "auto" : "high"}
            src="/assets/fjord.webp"
            srcSet="/assets/fjord-mid.webp 1080w, /assets/fjord.webp 1672w"
            sizes="100vw"
          />
        </>
      )}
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
                      <div className="exposure">
                        <Panorama />
                        <div className="firstLight" />
                      </div>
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
          <div className="threshold" aria-hidden="true">
            <div className="iris">
              <div className="inside" />
            </div>
            <svg viewBox="0 0 1672 941" fill="none">
              <polygon className="roof" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>
        {children}
        <div className="heroFoot">
          <span className="place">
            <Icon name="pin" />
            Lyngen, Norway
          </span>
          <span className="rail" aria-hidden="true" />
          <div className="slides">
            <span className="viewName" aria-hidden="true">
              <span className="outsideName">{photos[scenes[active]][0]}</span>
              <span className="insideName">{photos.chair[0]}</span>
            </span>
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
