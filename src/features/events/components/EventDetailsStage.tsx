"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { posterCrops } from "@/features/events/data/event-posters";
import styles from "./EventDetails.module.css";

interface EventDetailsStageProps {
  asset: string;
  title: string;
  color?: string;
  poster?: { src: string; alt: string };
  children: ReactNode;
  backHref?: string;
  backLabel?: string;
}

export function EventDetailsStage({
  asset,
  title,
  color,
  poster,
  children,
  backHref = "/events",
  backLabel = "Back to events",
}: EventDetailsStageProps) {
  const containerTone = color?.trim().toLowerCase().replace(/\s+/g, "-");
  const crop = posterCrops[poster?.src.split("/").pop() ?? ""];
  const containerRef = useRef<HTMLElement | null>(null);
  const rafRef = useRef(0);

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = containerRef.current;
    if (!card) return;

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (clientY - rect.top) / rect.height));
      card.style.setProperty("--rx", `${((0.5 - py) * 2.4).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${((px - 0.5) * 3.0).toFixed(2)}deg`);
      card.style.setProperty("--spot-x", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--spot-y", `${(py * 100).toFixed(1)}%`);
    });
  };

  const handleLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const card = containerRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  return (
    <div className={styles.stageRoot}>
      <div className={styles.inner}>
        <div className={styles.topRow}>
          <Link className={styles.back} href={backHref}>
            <span aria-hidden="true">←</span>
            <span>{backLabel}</span>
          </Link>
        </div>

        <section
          ref={containerRef}
          className={styles.container}
          data-color={containerTone}
          aria-label={`${title} container`}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
        >
          <Image
            className={styles.art}
            src={asset}
            alt=""
            fill
            sizes="(min-width: 1100px) 84vw, 96vw"
            priority
          />
          <div className={styles.containerGlare} aria-hidden="true" />
          {poster && <div className={styles.posterZone} style={{ "--poster-position": crop?.position ?? "center", "--poster-ratio": crop?.ratio ?? 3.5 } as CSSProperties}>
            <Image src={poster.src} alt="" fill sizes="(min-width: 1100px) 1400px, 100vw" loading="eager" className={styles.posterImage} aria-hidden="true" />
            <Image src={poster.src} alt={poster.alt} fill sizes="(min-width: 1100px) 1400px, 100vw" loading="eager" className={styles.posterImageFull} />
          </div>}
          <div className={styles.containerInner}>{children}</div>
        </section>
      </div>
    </div>
  );
}
