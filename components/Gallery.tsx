"use client";
import { useState, useRef } from "react";
import { photos, type Photo } from "@/lib/content";
import { Icon, PhotoImage, Frame } from "./ui";
import { Arrows } from "./Arrows";
import { Tabs } from "./Filter";

export function Gallery({ room, ids }: { room?: string; ids: Photo[] }) {
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const list = ids.filter(
    (id) => category === "All" || photos[id][2] === category,
  );
  const current = index === null ? null : list[index];
  const advance = (by: number) =>
    setIndex((i) => ((i ?? 0) + by + list.length) % list.length);
  const close = () => viewer.current?.close();
  return (
    <>
      {!room && (
        <>
          <Tabs
            active={category}
            select={setCategory}
            values={["All", "Landscape", "Stays", "Outdoors", "Rituals"]}
          />
          <p className="status" role="status">
            {list.length} images
          </p>
        </>
      )}
      <div
        data-results
        className={room ? "roomShots" : "photos"}
        role="group"
        aria-label={room ? room + " and surroundings" : "Retreat photographs"}
      >
        {list.map((id, i) => (
          <button
            key={id}
            type="button"
            aria-haspopup="dialog"
            data-photo={id}
            onClick={() => {
              setIndex(i);
              viewer.current?.showModal();
            }}
          >
            {room ? (
              <PhotoImage id={id} sizes="110px" />
            ) : (
              <Frame
                id={id}
                priority={!i}
                sizes={!i ? "90vw" : "(max-width:760px) 90vw, 43vw"}
              />
            )}
            <span>
              {photos[id][0]}
              {!room && <Icon name="diag" />}
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={viewer}
        className="viewer"
        aria-label="Photo viewer"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") advance(1);
          if (e.key === "ArrowLeft") advance(-1);
        }}
      >
        <button
          type="button"
          className="round close"
          aria-label="Close"
          onClick={close}
        >
          <Icon name="close" />
        </button>
        <div className="large">
          {current && (
            <PhotoImage key={current} id={current} priority sizes="90vw" />
          )}
        </div>
        <div className="split">
          <span aria-live="polite">
            {current &&
              index !== null &&
              `${index + 1} / ${list.length}   ${photos[current][0]}`}
          </span>
          <div className="slides">
            <Arrows advance={advance} />
          </div>
        </div>
      </dialog>
    </>
  );
}
