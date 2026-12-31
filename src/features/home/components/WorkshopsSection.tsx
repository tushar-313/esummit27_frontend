"use client";
import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { workshops, workshopPath } from "@/features/events/data/workshops";
import { useScrollReveal } from "@/features/home/hooks/useScrollReveal";
import type { ShutterState } from "./HomeHero";
import { WorkshopIdentity } from "@/features/events/components/WorkshopIdentity";
import styles from "./WorkshopsSection.module.css";
export function WorkshopsSection({ shutterState = "open" }: { shutterState?: ShutterState }) {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollReveal(sectionRef);
  return (
    <section ref={sectionRef} id="workshops" className={styles.section} aria-labelledby="workshops-heading" aria-hidden={shutterState !== "open"} inert={shutterState !== "open"}>
      <header className={styles.header} data-reveal="">
        <div><span className={styles.eyebrow}>THE HANDS-ON SERIES</span><h2 id="workshops-heading" className={styles.heading}>WORKSHOPS</h2></div>
      </header>
      <div className={styles.viewport} role="region" aria-label="Workshop showcase">
        <div className={styles.track} data-paused={shutterState !== "open"}>
          {[0, 1].map((copy) => <div key={copy} className={styles.group} aria-hidden={copy === 1 || undefined}>
            {workshops.map((workshop) => <article key={workshop.slug} className={styles.card}>
              <WorkshopIdentity workshop={workshop} compact horizontal />
              <h3>{workshop.shortTitle}</h3>
              <Link href={workshopPath(workshop.slug)} tabIndex={copy === 1 ? -1 : undefined} aria-label={`Explore ${workshop.shortTitle}`}>Explore <ArrowUpRight size={19} aria-hidden="true" /></Link>
            </article>)}
          </div>)}
        </div>
      </div>
    </section>
  );
}
