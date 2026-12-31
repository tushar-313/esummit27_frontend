"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

export function MoreMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  return (
    <div ref={root} className={styles.moreRoot} onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={(event) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
      if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        setOpen(true);
        requestAnimationFrame(() => {
          const items = Array.from(root.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ?? []);
          const index = items.indexOf(document.activeElement as HTMLElement);
          const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (index + (event.key === "ArrowUp" ? -1 : 1) + items.length) % items.length;
          items[next]?.focus();
        });
      }
    }}>
      <button ref={trigger} type="button" className={`${styles.navLink} ${styles.moreTrigger}`} aria-haspopup="menu" aria-expanded={open} aria-controls="more-menu" onClick={() => setOpen(!open)}>
        More <ChevronDown size={13} aria-hidden="true" />
      </button>
      <div id="more-menu" role="menu" aria-label="More" className={styles.moreMenu} data-open={open} inert={!open}>
        <button type="button" role="menuitem" aria-disabled="true">Itinerary <span>Coming Soon</span></button>
        <button type="button" role="menuitem" aria-disabled="true">Merch <span>Coming Soon</span></button>
        <Link role="menuitem" href="/team" aria-current={pathname === "/team" ? "page" : undefined} onClick={() => setOpen(false)}>Team <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  );
}
