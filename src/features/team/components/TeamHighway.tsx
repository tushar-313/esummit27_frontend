"use client";

import { useEffect, useRef } from "react";
import {
  domainBranches,
  sojwalGawai,
  headMembers,
  leadershipPairs,
  presidentMember,
  type DomainBranch,
} from "../data/teamData";
import { SpeakerStyleMemberCard } from "./SpeakerStyleMemberCard";
import styles from "./TeamPage.module.css";

const SINGLE_CENTER_DOMAIN_ID = "domain-ca";

const PAIRED_DOMAIN_ORDER_IDS = [
  // 2-person domains
  "domain-corporate",
  "domain-design",
  // 3-person domains
  "domain-events",
  "domain-hospi",
  "domain-logi",
  "domain-marketing",
  "domain-pr",
  "domain-stage-tech",
  // 5-person domains (3 top + 2 centered below on both sides)
  "domain-web-app",
  "domain-decor",
];

const FINAL_DOMAIN_ID = "domain-multimedia";

import { HighwayCarSvg } from "./HighwayCarSvg";

function renderDomainMembers(domain: DomainBranch) {
  if (domain.members.length === 5) {
    return (
      <div className={styles.domainStaggeredWrap}>
        <div className={styles.domainCardsRow}>
          {domain.members.slice(0, 3).map((member) => (
            <SpeakerStyleMemberCard key={member.id} member={member} size="domain" />
          ))}
        </div>
        <div className={styles.domainCardsSubRow}>
          {domain.members.slice(3).map((member) => (
            <SpeakerStyleMemberCard key={member.id} member={member} size="domain" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.domainCardsRow}>
      {domain.members.map((member) => (
        <SpeakerStyleMemberCard key={member.id} member={member} size="domain" />
      ))}
    </div>
  );
}

export function TeamHighway() {
  const highwaySectionRef = useRef<HTMLDivElement>(null);

  const singleCenterDomain = domainBranches.find(
    (d) => d.id === SINGLE_CENTER_DOMAIN_ID,
  );

  const orderedPairedDomains: DomainBranch[] = PAIRED_DOMAIN_ORDER_IDS.map((id) =>
    domainBranches.find((d) => d.id === id),
  ).filter((d): d is DomainBranch => Boolean(d));

  // 2-person domains first, then 3-person domains alternate Left / Right across the highway.
  const pairedDomainRows: Array<{ left: DomainBranch; right: DomainBranch }> = [];
  for (let i = 0; i < orderedPairedDomains.length; i += 2) {
    pairedDomainRows.push({
      left: orderedPairedDomains[i],
      right: orderedPairedDomains[i + 1],
    });
  }
  const finalDomain = domainBranches.find((d) => d.id === FINAL_DOMAIN_ID);

  useEffect(() => {
    const highwayEl = highwaySectionRef.current;
    if (!highwayEl) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    // Reveal rows smoothly sideways from the center highway as they enter the viewport.
    const revealTargets = Array.from(
      highwayEl.querySelectorAll<HTMLElement>("[data-side-row]"),
    );

    if (motionQuery.matches) {
      revealTargets.forEach((el) => {
        el.dataset.revealed = "true";
      });
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              (entry.target as HTMLElement).dataset.revealed = "true";
              io.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      revealTargets.forEach((el) => io.observe(el));

      const updateCarMotion = () => {
        rafId = 0;
        if (!highwayEl) return;
        const rect = highwayEl.getBoundingClientRect();
        const totalTravel = Math.max(1, rect.height - window.innerHeight * 0.4);
        const progress = Math.min(
          1,
          Math.max(0, (-rect.top + window.innerHeight * 0.35) / totalTravel),
        );
        const swayPx = Math.sin(progress * Math.PI * 10) * 6;
        const steerDeg = Math.cos(progress * Math.PI * 10) * 3.2;
        const roadShift = -(window.scrollY * 0.55);

        highwayEl.style.setProperty("--car-sway-x", `${swayPx.toFixed(2)}px`);
        highwayEl.style.setProperty("--car-steer", `${steerDeg.toFixed(2)}deg`);
        highwayEl.style.setProperty("--road-shift", `${roadShift.toFixed(1)}px`);
      };

      const onScroll = () => {
        if (!rafId) rafId = window.requestAnimationFrame(updateCarMotion);
      };

      updateCarMotion();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });

      return () => {
        io.disconnect();
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      };
    }
  }, []);

  return (
    <div className={styles.page}>
      <div className={styles.gridBackdrop} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      <div className={styles.inner}>
        {/* ================= MEET OUR TEAM (MATCHING MEET OUR SPEAKERS) ================= */}
        <header className={styles.meetHeader}>
          <h1 className={styles.redOutlineHeading}>MEET OUR TEAM</h1>
        </header>

        {/* ================= PRESIDENT & EXECUTIVE HEADS ================= */}
        <section className={styles.topLeadership} aria-label="President and Heads">
          <div className={styles.presidentWrap}>
            <SpeakerStyleMemberCard member={presidentMember} size="apex" />
          </div>

          <div className={styles.presidentFork} aria-hidden="true">
            <span className={styles.forkStem} />
            <span className={styles.forkBar} />
            <div className={styles.forkDrops}>
              <span />
              <span />
            </div>
          </div>

          <div className={styles.headsRow}>
            {headMembers.map((head) => (
              <SpeakerStyleMemberCard key={head.id} member={head} size="head" />
            ))}
          </div>

          <div className={styles.headsMerge} aria-hidden="true">
            <div className={styles.mergeDrops}>
              <span />
              <span />
            </div>
            <span className={styles.mergeBar} />
            <span className={styles.mergeStem} />
          </div>
        </section>

        {/* ================= HIGHWAY WITH SCROLLING CAR & SIDEWAYS CARDS ================= */}
        <div ref={highwaySectionRef} className={styles.highwaySection}>
          {/* Continuous center asphalt highway lane with sticky scroll-driven car */}
          <div className={styles.highwayLane} aria-hidden="true">
            <div className={styles.highwayRoad}>
              <div className={styles.highwayDashes} />
            </div>
            <div className={styles.carStickySlot}>
              <div className={styles.carMotionWrap}>
                <HighwayCarSvg className={styles.carSvg} />
              </div>
            </div>
          </div>

          {/* SECTION 1: E-CELL CORE (7 LEAD & CO-LEAD PAIRS ACROSS THE HIGHWAY) */}
          <section className={styles.highwayGroup} aria-labelledby="ecell-core-heading">
            <div className={styles.acrossHeadingBar}>
              <h2 id="ecell-core-heading" className={styles.sectionHeading}>
                E-CELL CORE
              </h2>
            </div>

            <div className={styles.sideRowsStack}>
              {leadershipPairs.map((pair) => (
                <div key={pair.id} className={styles.pairSplitRow} data-side-row="">
                  <div className={styles.leftLaneSlot}>
                    <SpeakerStyleMemberCard member={pair.lead} size="pair" />
                  </div>

                  <div className={styles.highwayCrossLink} aria-hidden="true">
                    <span />
                  </div>

                  <div className={styles.rightLaneSlot}>
                    <SpeakerStyleMemberCard member={pair.coLead} size="pair" />
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.centerHighwayDomain}>
              <div className={styles.centerHighwayCards}>
                <SpeakerStyleMemberCard member={sojwalGawai} size="pair" />
              </div>
            </div>
          </section>

          {/* SECTION 2: DOMAINS (1-PERSON CENTER -> 2-PERSON PAIRS -> 3-PERSON PAIRS -> 5-PERSON END) */}
          <section className={styles.highwayGroup} aria-labelledby="domains-heading">
            <div className={styles.acrossHeadingBar}>
              <h2 id="domains-heading" className={styles.sectionHeading}>
                DOMAINS
              </h2>
            </div>

            {singleCenterDomain && (
              <div className={styles.centerHighwayDomain}>
                <h3 className={styles.domainTitleCenter}>{singleCenterDomain.name}</h3>
                <div className={styles.centerHighwayCards}>
                  {singleCenterDomain.members.map((member) => (
                    <SpeakerStyleMemberCard
                      key={member.id}
                      member={member}
                      size="domain"
                    />
                  ))}
                </div>
              </div>
            )}

            <div className={styles.sideRowsStack}>
              {pairedDomainRows.map(({ left, right }) => (
                <div
                  key={`${left.id}-${right.id}`}
                  className={styles.domainSplitRow}
                  data-side-row=""
                >
                  <div className={styles.leftLaneDomain}>
                    <h3 className={styles.domainTitle}>{left.name}</h3>
                    {renderDomainMembers(left)}
                  </div>

                  <div className={styles.highwaySpacer} aria-hidden="true" />

                  <div className={styles.rightLaneDomain}>
                    <h3 className={styles.domainTitle}>{right.name}</h3>
                    {renderDomainMembers(right)}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* FINAL DOMAIN AT END OF HIGHWAY */}
        {finalDomain && (
          <section className={styles.finalDomainSection} aria-label={finalDomain.name}>
            <div className={styles.highwayFinishCap} aria-hidden="true" />
            <h3 className={styles.domainTitleCenter}>{finalDomain.name}</h3>
            <div className={styles.finalDomainCards}>
              {finalDomain.members.map((member) => (
                <SpeakerStyleMemberCard key={member.id} member={member} size="domain" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
