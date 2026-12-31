import Link from "next/link";
import { workshops, workshopPath } from "@/features/events/data/workshops";
import { EventDetailsStage } from "./EventDetailsStage";
import { WorkshopIdentity } from "./WorkshopIdentity";
import styles from "./EventDetails.module.css";

export function WorkshopsContent({ asset, bayLabel, poster }: { asset: string; bayLabel: string; poster: { src: string; alt: string } }) {
  return (
    <div className={styles.workshopsExperience}>
      <EventDetailsStage asset={asset} title="Workshops" color="purple" poster={poster}>
        <div className={styles.workshopsShell}>
          <header className={styles.workshopsHeader}>
            <div className={styles.workshopsKicker}>
              <span className={styles.bayStamp}>{bayLabel} • E-SUMMIT ’27</span>
              <span>THE WORKSHOP SERIES</span>
            </div>
            <div className={styles.workshopsHeadingRow}>
              <div>
                <h1 className={styles.workshopsTitle}>Workshops<span>.</span></h1>
                <p className={styles.workshopsLead}>Three sessions. Real skills. Things you can actually build.</p>
              </div>
              <div className={styles.workshopsHeaderAside}>
                <strong>29—30 JAN 2027</strong>
                <span>IIIT NAGPUR / {String(workshops.length).padStart(2, "0")} SESSIONS</span>
              </div>
            </div>
          </header>

          <div className={styles.workshopGrid}>
            {workshops.map((workshop, index) => (
              <Link
                key={workshop.slug}
                href={workshopPath(workshop.slug)}
                className={styles.workshopCard}
              >
                <span className={styles.workshopCardTop}>
                  <span className={styles.workshopNumber}>SESSION / {String(index + 1).padStart(2, "0")}</span>
                  <span className={styles.workshopCardDate}>{workshop.date.toUpperCase()}</span>
                </span>
                <WorkshopIdentity workshop={workshop} compact />
                <strong className={styles.workshopCardTitle}>{workshop.shortTitle}</strong>
                <span className={styles.workshopCardSummary}>{workshop.summary}</span>
                {(workshop.time || workshop.venue) && (
                  <span className={styles.workshopCardSummary}>
                    {workshop.venue ? `Venue: ${workshop.venue}` : ""}
                    {workshop.venue && workshop.time && workshop.time !== "To be decided" ? " • " : ""}
                    {workshop.time && workshop.time !== "To be decided" ? workshop.time : ""}
                  </span>
                )}
                {workshop.registrationFee && <span className={styles.workshopCardSummary}>Registration: {workshop.registrationFee}</span>}
                <span className={styles.workshopCardFooter}>
                  <span>Explore session</span>
                  <span className={styles.workshopCardArrow} aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </EventDetailsStage>
    </div>
  );
}
