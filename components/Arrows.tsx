import { Icon } from "./ui";
export function Arrows({ advance }: { advance: (delta: number) => void }) {
  return (
    <>
      <button
        type="button"
        className="round prev"
        aria-label="Previous image"
        onClick={() => advance(-1)}
      >
        <Icon />
      </button>
      <button
        type="button"
        className="round next"
        aria-label="Next image"
        onClick={() => advance(1)}
      >
        <Icon />
      </button>
    </>
  );
}
