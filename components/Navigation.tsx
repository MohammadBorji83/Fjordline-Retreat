"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { pages, routes, pathFor } from "@/lib/routes";
import { Icon } from "./ui";

export function Navigation({
  label,
}: {
  label: "Primary" | "Footer" | "Mobile";
}) {
  const pathname = usePathname();
  const primary = label === "Primary";
  return (
    <nav aria-label={label}>
      {(primary ? pages.slice(1, -1) : pages).map((page) => (
        <Link
          prefetch={false}
          key={page}
          href={pathFor(page)}
          aria-current={pathname === pathFor(page) ? "page" : undefined}
        >
          {routes[page][0]}
        </Link>
      ))}
      {!primary && (
        <Link prefetch={false} href="/gallery#contact">
          {label === "Mobile" ? "Contact" : "Contact & FAQ"}
        </Link>
      )}
    </nav>
  );
}
export function Menu() {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        id="menu"
        aria-label="Open menu"
        aria-controls="drawer"
        aria-expanded={open}
        onClick={() => {
          ref.current?.showModal();
          setOpen(true);
        }}
      >
        <Icon name="menu" />
      </button>
      <dialog
        id="drawer"
        ref={ref}
        aria-label="Menu"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (
            event.target === event.currentTarget ||
            (event.target as Element).closest("a,button")
          )
            ref.current?.close();
        }}
      >
        <button className="round close" aria-label="Close">
          <Icon name="close" />
        </button>
        <Navigation label="Mobile" />
      </dialog>
    </>
  );
}
