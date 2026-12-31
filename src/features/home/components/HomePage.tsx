"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type TransitionEvent } from "react";
import styles from "./HomePage.module.css";
import { CursorGlow } from "./CursorGlow";
import { ESummitLogo } from "./ESummitLogo";
import { HomeHero, type ShutterState } from "./HomeHero";
import { HighlightsSection } from "./HighlightsSection";
import { IndustryPartnersSection } from "./IndustryPartnersSection";
import { ToolboxSection } from "./ToolboxSection";
import { WorkshopsSection } from "./WorkshopsSection";
import { hasEnteredHomeSession, markHomeEntered } from "@/features/home/state/shutter";
import SpeakersPage from "@/features/speakers/components/SpeakersPage";
import { speakers } from "@/features/speakers/data/speakers";

interface HomePageProps {
  eventCount?: number;
}

export default function HomePage({ eventCount = 8 }: HomePageProps) {
  const [shutterState, setShutterState] = useState<ShutterState>(() =>
    hasEnteredHomeSession() ? "open" : "closed",
  );
  const [isToolboxSpotlight, setIsToolboxSpotlight] = useState(false);
  const shutterAudio = useRef<HTMLAudioElement>(null);
  const homeHeading = useRef<HTMLHeadingElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const fallbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    startButton.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (shutterState !== "open") return;
    const hash = window.location.hash.slice(1);
    if (hash) {
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    homeHeading.current?.focus({ preventScroll: true });
  }, [shutterState]);

  useEffect(() => {
    if (shutterState === "open") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [shutterState]);

  useEffect(() => {
    if (shutterState === "open") return;
    document.body.dataset.homeShutter = "active";
    return () => { delete document.body.dataset.homeShutter; };
  }, [shutterState]);

  useEffect(() => {
    const audio = shutterAudio.current;
    return () => {
      if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
      audio?.pause();
    };
  }, []);

  function keepFocusInIntro(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)");
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  function openShutter() {
    if (shutterState !== "closed") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      markHomeEntered();
      setShutterState("open");
      return;
    }
    const audio = shutterAudio.current;
    if (audio) {
      audio.currentTime = 0.05;
      audio.volume = 0.72;
      // Playback is tied to this user gesture; audio failure must not block entry.
      void audio.play().catch(() => {});
    }
    setShutterState("opening");
    // Complete the reveal if a browser suppresses transitionend.
    fallbackTimer.current = setTimeout(() => {
      markHomeEntered();
      setShutterState("open");
    }, 2050);
  }

  function finishOpening(event: TransitionEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.propertyName !== "transform") return;
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current);
    markHomeEntered();
    setShutterState("open");
  }

  return (
    <>
      <CursorGlow />
      <audio ref={shutterAudio} src="/audio/garage-opening.mp3" preload="auto" aria-hidden="true" />
      <div
        className={styles.pageGarageBackdrop}
        data-spotlight={isToolboxSpotlight}
        aria-hidden="true"
      />
      <HomeHero shutterState={shutterState} headingRef={homeHeading} dimmed={isToolboxSpotlight} />
      <ToolboxSection
        shutterState={shutterState}
        eventCount={eventCount}
        onSpotlightChange={setIsToolboxSpotlight}
      />
      <IndustryPartnersSection shutterState={shutterState} />
      <WorkshopsSection shutterState={shutterState} />
      <HighlightsSection shutterState={shutterState} />
      <SpeakersPage speakers={speakers} home shutterState={shutterState} />

      {shutterState !== "open" && (
        <div className={styles.shutterStage} data-state={shutterState} role="dialog" aria-modal="true" aria-label="Welcome to E-Summit 2K27" onKeyDown={keepFocusInIntro}>
          <div className={styles.shutterViewport}>
            <div className={styles.roller} aria-hidden="true" />
            <div className={styles.shutter} onTransitionEnd={finishOpening}>
              <div className={styles.shutterTexture} aria-hidden="true" />
              <div className={styles.shutterContent}>
                <h1 className={styles.introTitle}>
                  <span className={styles.welcome}>WELCOME TO</span>
                  <span className="sr-only">ESUMMIT</span>
                </h1>
                <div className={styles.summit}>
                  <ESummitLogo variant="shutter" />
                </div>
                <button
                  autoFocus
                  ref={startButton}
                  className={styles.startButton}
                  type="button"
                  onClick={openShutter}
                  disabled={shutterState === "opening"}
                >
                  ENTER THE GARAGE
                </button>
              </div>
              <div className={styles.shutterEdge} aria-hidden="true" />
            </div>
            <div className={styles.railLeft} aria-hidden="true" />
            <div className={styles.railRight} aria-hidden="true" />
          </div>
        </div>
      )}
    </>
  );
}
