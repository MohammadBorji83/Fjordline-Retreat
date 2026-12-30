import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { photos, type Photo } from "@/lib/content";

const paths = {
  arrow: "M2 12h19m-7-7 7 7-7 7",
  diag: "M5 19 19 5M6 5h13v13",
  down: "M12 2v20m-7-7 7 7 7-7",
  close: "M5 5l14 14m0-14L5 19",
  menu: "M1 8h22M1 16h22",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
};
export function Icon({ name = "arrow" }: { name?: keyof typeof paths }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
export function Brand() {
  return (
    <Link
      prefetch={false}
      className="brand"
      href="/"
      aria-label="Fjordline home"
    >
      <svg
        viewBox="0 0 56 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        aria-hidden="true"
      >
        <path d="M1 29 20 7l12 14M12 29 34 3l21 26M23 29l11-13 11 13M34 22v8M4 33h48M15 38h26" />
      </svg>
      FJORDLINE
    </Link>
  );
}
export function Action({
  href,
  children,
  solid = false,
}: {
  href: string;
  children: ReactNode;
  solid?: boolean;
}) {
  return (
    <Link className={solid ? "button" : "line"} href={href}>
      {children} <Icon />
    </Link>
  );
}
export function PhotoImage({
  id,
  priority = false,
  sizes = "(max-width:760px) 90vw, 46vw",
  decorative = false,
}: {
  id: Photo;
  priority?: boolean;
  sizes?: string;
  decorative?: boolean;
}) {
  return (
    <Image
      src={`/assets/${id}.webp`}
      alt={decorative ? "" : photos[id][1]}
      width={id === "fjord" ? 1672 : 762}
      height={id === "fjord" ? 941 : 506}
      quality={85}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
export function Frame(props: Parameters<typeof PhotoImage>[0]) {
  return (
    <div className="frame">
      <PhotoImage {...props} />
    </div>
  );
}
export function Label({ children }: { children: ReactNode }) {
  return <div className="label">{children}</div>;
}
export function Lead({
  label,
  title,
  children,
}: {
  label: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="wrap lead">
      <Label>{label}</Label>
      <div className="split">
        <h1>{title}</h1>
        <p>{children}</p>
      </div>
    </section>
  );
}
export function Pair({
  photo,
  reverse,
  priority,
  children,
}: {
  photo: Photo;
  reverse?: boolean;
  priority?: boolean;
  children: ReactNode;
}) {
  return (
    <section className={reverse ? "pair reverse" : "pair"}>
      <Frame id={photo} priority={priority} />
      <div className="prose">{children}</div>
    </section>
  );
}
export function Invitation() {
  return (
    <section className="cta wrap">
      <h2>
        Find your <em>quiet.</em>
      </h2>
      <Action solid href="/book">
        Book your stay
      </Action>
    </section>
  );
}
