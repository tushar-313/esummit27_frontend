"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { posterHeadingFractions } from "@/features/events/data/event-posters";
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
  const [phase, setPhase] = useState<"loading" | "reveal" | "docked">(poster ? "loading" : "docked");

  useEffect(() => {
    if (phase !== "reveal") return;
    const timer = window.setTimeout(() => setPhase("docked"), 1200);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const revealPoster = () => {
    setPhase(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "docked" : "reveal");
  };

  const headingFraction = posterHeadingFractions[poster?.src.split("/").pop() ?? ""] ?? 1;
  const containerTone = color?.trim().toLowerCase().replace(/\s+/g, "-");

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
          className={styles.container}
          data-color={containerTone}
          data-poster-phase={poster ? phase : undefined}
          aria-label={`${title} container`}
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
          {poster && (
            <div
              className={styles.posterZone}
              style={
                {
                  "--poster-fraction": headingFraction,
                  "--poster-docked-height": `${100 / headingFraction}%`,
                } as CSSProperties
              }
            >
              <Image
                src={poster.src}
                alt={poster.alt}
                fill
                sizes="100vw"
                loading="eager"
                className={styles.posterImage}
                onLoad={revealPoster}
                onError={() => setPhase("docked")}
              />
            </div>
          )}
          <div className={styles.containerInner} inert={Boolean(poster) && phase !== "docked"}>{children}</div>
        </section>
      </div>
    </div>
  );
}
