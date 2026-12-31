"use client";

import { Roboto_Slab } from "next/font/google";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { SpeakerProfileModal } from "./SpeakerProfileModal";
import type { Speaker } from "../data/speakers";
import { SpeakerFilmReel } from "./SpeakerFilmReel";
import { SpeakerWheelCard } from "./SpeakerWheelCard";
import styles from "./SpeakersPage.module.css";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

interface AllSpeakersPageProps {
  currentSpeakers: Speaker[];
  pastSpeakers: Speaker[];
}

export function AllSpeakersPage({ currentSpeakers, pastSpeakers }: AllSpeakersPageProps) {
  const leftSpeaker = currentSpeakers[0];
  const rightSpeaker = currentSpeakers[1];
  const workshopSpeakers = currentSpeakers.slice(2);
  const [selected, setSelected] = useState<Speaker | null>(null);
  const [revealedLeft, setRevealedLeft] = useState(false);
  const [revealedRight, setRevealedRight] = useState(false);
  const bothRevealed = revealedLeft && revealedRight;

  return (
    <section
      className={`${styles.page} ${robotoSlab.className}`}
      aria-labelledby="meet-speakers-heading"
    >
      <div className={styles.pageGridBackdrop} aria-hidden="true" />
      <div className={styles.backdropVignette} aria-hidden="true" />

      <div className={styles.allSection}>
        {/* ================= MEET OUR SPEAKERS (2027) ================= */}
        <header className={styles.meetHeader}>
          <h1 id="meet-speakers-heading" className={styles.redOutlineHeading}>
            MEET OUR SPEAKERS
          </h1>
        </header>

        {leftSpeaker && rightSpeaker && (
          <div className={styles.meetSpeakersStage}>
            <div
              className={`${styles.featuredSideInfo} ${styles.featuredSideLeft} ${
                revealedLeft ? styles.featuredSideRevealed : styles.featuredSideHidden
              }`}
              aria-hidden={!revealedLeft}
            >
              <h2 className={styles.featuredSpeakerName}>{leftSpeaker.name}</h2>
              <p className={styles.featuredSpeakerRole}>{leftSpeaker.role}</p>
              <p className={styles.featuredSpeakerCompany}>{leftSpeaker.company}</p>
              <p className={styles.featuredSpeakerDate}>30th Jan 2027</p>
              <Link
                href="/register"
                className={styles.featuredRegisterBtn}
                tabIndex={revealedLeft ? 0 : -1}
              >
                Register
              </Link>
            </div>

            <div className={styles.featuredCardsPair}>
              {revealedLeft ? (
                <button
                  type="button"
                  className={styles.featuredCardLink}
                  onClick={() => setSelected(leftSpeaker)}
                  aria-label={`Read about ${leftSpeaker.name}`}
                  aria-haspopup="dialog"
                >
                  <SpeakerWheelCard speaker={leftSpeaker} hideCaption />
                  <span className={styles.profileCue}>Explore profile ↗</span>
                </button>
              ) : (
                <button
                  type="button"
                  className={`${styles.featuredCardLink} ${styles.revealCardBtn}`}
                  onClick={() => setRevealedLeft(true)}
                  aria-label="Reveal keynote speaker 1"
                >
                  <SpeakerWheelCard speaker={leftSpeaker} hideCaption silhouette />
                  <span className={styles.revealPrompt}>CLICK TO REVEAL</span>
                </button>
              )}

              {revealedRight ? (
                <button
                  type="button"
                  className={styles.featuredCardLink}
                  onClick={() => setSelected(rightSpeaker)}
                  aria-label={`Read about ${rightSpeaker.name}`}
                  aria-haspopup="dialog"
                >
                  <SpeakerWheelCard speaker={rightSpeaker} hideCaption />
                  <span className={styles.profileCue}>Explore profile ↗</span>
                </button>
              ) : (
                <button
                  type="button"
                  className={`${styles.featuredCardLink} ${styles.revealCardBtn}`}
                  onClick={() => setRevealedRight(true)}
                  aria-label="Reveal keynote speaker 2"
                >
                  <SpeakerWheelCard speaker={rightSpeaker} hideCaption silhouette />
                  <span className={styles.revealPrompt}>CLICK TO REVEAL</span>
                </button>
              )}
            </div>

            <div
              className={`${styles.featuredSideInfo} ${styles.featuredSideRight} ${
                revealedRight ? styles.featuredSideRevealed : styles.featuredSideHidden
              }`}
              aria-hidden={!revealedRight}
            >
              <h2 className={styles.featuredSpeakerName}>{rightSpeaker.name}</h2>
              <p className={styles.featuredSpeakerRole}>{rightSpeaker.role}</p>
              <p className={styles.featuredSpeakerCompany}>{rightSpeaker.company}</p>
              <p className={styles.featuredSpeakerDate}>30th Jan 2027</p>
              <Link
                href="/register"
                className={styles.featuredRegisterBtn}
                tabIndex={revealedRight ? 0 : -1}
              >
                Register
              </Link>
            </div>
          </div>
        )}

        {bothRevealed && (
          <div className={styles.belowStageReveal}>
            {workshopSpeakers.length > 0 && (
              <div className={styles.featuredRowFour} aria-label="Featured workshop speakers">
                {workshopSpeakers.map((speaker) => (
                  <Link
                    key={speaker.slug}
                    href={`/speakers/${speaker.slug}`}
                    className={styles.featuredCardLink}
                    aria-label={`${speaker.name} — ${speaker.role}`}
                  >
                    <SpeakerWheelCard speaker={speaker} hideCaption={false} />
                  </Link>
                ))}
              </div>
            )}

            {/* ================= PAST SPEAKERS FILM REEL ================= */}
            <section className={styles.pastSpeakersSection} aria-labelledby="past-speakers-heading">
              <header className={styles.pastHeader}>
                <h2 id="past-speakers-heading" className={styles.redOutlineHeading}>
                  PAST SPEAKERS
                </h2>
                <p className={styles.pastSubline}>
                  Entrepreneurs, educators, and industry leaders who shaped earlier editions of E-Summit at IIIT Nagpur.
                </p>
              </header>

              <SpeakerFilmReel speakers={pastSpeakers} />
            </section>
          </div>
        )}
      </div>
      <AnimatePresence>{selected && <SpeakerProfileModal key={selected.slug} speaker={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
}
