"use client";

import { useRef } from "react";
import { HighwayCarSvg } from "@/features/team/components/HighwayCarSvg";
import { SpeakerStyleMemberCard } from "@/features/team/components/SpeakerStyleMemberCard";
import { useHighwayScroll } from "@/features/team/hooks/useHighwayScroll";
import type { TeamMember } from "@/features/team/data/teamData";
import styles from "@/features/team/components/TeamPage.module.css";

interface DevEntry {
  member: TeamMember;
  linkedin: string;
  github: string;
}

const topLeads: DevEntry[] = [
  {
    member: {
      id: "dev-lakshit",
      name: "Lakshit",
      roleLabel: "Lead",
      rank: "Lead",
      image: "/team/lakshit.webp",
      initials: "LA",
      tag: "DEV",
      tier: "heads",
      objectPosition: "center 20%",
    },
    linkedin: "https://www.linkedin.com/in/lakshit-verma-933a56379/",
    github: "https://github.com/yummyPancake2607",
  },
  {
    member: {
      id: "dev-tushar",
      name: "Tushar",
      roleLabel: "Co-lead",
      rank: "Co-Lead",
      image: "/team/Tushar%20Agarwal.webp",
      initials: "TU",
      tag: "DEV",
      tier: "heads",
      objectPosition: "center 18%",
    },
    linkedin: "https://www.linkedin.com/in/tushar-agarwal-205b01374/",
    github: "https://github.com/tushar-313",
  },
];

const srcDev: DevEntry = {
  member: {
    id: "dev-aviral",
    name: "Aviral",
    roleLabel: "SRC",
    rank: "SRC",
    image: "/team/aviral.webp",
    initials: "AV",
    tag: "DEV",
    tier: "pairs",
    objectPosition: "center 18%",
  },
  linkedin: "https://www.linkedin.com/in/aviral-joshi-a98a67373/",
  github: "https://github.com/aviraL27",
};

const memberPair: [DevEntry, DevEntry] = [
  {
    member: {
      id: "dev-bishal",
      name: "Bishal Dey",
      roleLabel: "Senior Member",
      rank: "Lead",
      image: "/team/bishal-portrait.webp",
      initials: "BI",
      tag: "DEV",
      tier: "pairs",
      objectPosition: "center 14%",
    },
    linkedin: "https://www.linkedin.com/in/bishal-dey11/",
    github: "https://github.com/11deybishal-commits",
  },
  {
    member: {
      id: "dev-aditya",
      name: "Aditya Singh",
      roleLabel: "Senior Member",
      rank: "Co-Lead",
      image: "/team/aditya%20Singh.webp",
      initials: "AS",
      tag: "DEV",
      tier: "pairs",
      objectPosition: "center 18%",
    },
    linkedin: "https://www.linkedin.com/in/aditya-singh-80827935a/",
    github: "https://github.com/adiscripts03",
  },
];

const juniorPair: [DevEntry, DevEntry] = [
  {
    member: {
      id: "dev-aaditya",
      name: "Aaditya Chouhan",
      roleLabel: "Junior Member",
      rank: "Lead",
      image: "/team/aaditya%20choudhary.webp",
      initials: "AC",
      tag: "DEV",
      tier: "pairs",
      objectPosition: "center 18%",
    },
    linkedin: "https://www.linkedin.com/in/aaditya-chouhan-28329b432",
    github: "https://github.com/Aaditya-Chouhan",
  },
  {
    member: {
      id: "dev-kunal",
      name: "Kunal Harshad Rathi",
      roleLabel: "Junior Member",
      rank: "Co-Lead",
      image: "/team/Kunal.webp",
      initials: "KR",
      tag: "DEV",
      tier: "pairs",
      objectPosition: "center 18%",
    },
    linkedin: "https://www.linkedin.com/in/kunalrathi0143/",
    github: "https://github.com/kunalrathi17",
  },
];

export default function DevelopersPage() {
  const highwaySectionRef = useRef<HTMLDivElement>(null);

  useHighwayScroll(highwaySectionRef);

  return (
    <div className={styles.page}>
      <div className={styles.gridBackdrop} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      <div className={styles.inner}>
        <header className={styles.meetHeader}>
          <h1 className={styles.redOutlineHeading}>MEET OUR DEVELOPERS</h1>
        </header>

        {/* LEAD & CO-LEAD -> CENTERED SRC -> HIGHWAY */}
        <section className={styles.topLeadership} aria-label="Lead, Co-lead, and SRC">
          <div className={styles.headsRow}>
            {topLeads.map((dev) => (
              <SpeakerStyleMemberCard
                key={dev.member.id}
                member={dev.member}
                size="head"
                links={{ linkedin: dev.linkedin, github: dev.github }}
              />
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

          <div className={styles.presidentWrap}>
            <div className={styles.centerHighwayCards}>
              <SpeakerStyleMemberCard
                member={srcDev.member}
                size="head"
                links={{ linkedin: srcDev.linkedin, github: srcDev.github }}
              />
            </div>
          </div>

          <div className={styles.presidentFork} aria-hidden="true">
            <span className={styles.forkStem} />
          </div>
        </section>

        {/* HIGHWAY WITH SCROLLING CAR & SIDEWAYS DEVELOPER CARDS */}
        <div ref={highwaySectionRef} className={styles.highwaySection}>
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

          {/* SENIOR MEMBERS */}
          <section className={styles.highwayGroup} aria-labelledby="members-heading">
            <div className={styles.acrossHeadingBar}>
              <h2 id="members-heading" className={styles.sectionHeading}>
                SENIOR MEMBERS
              </h2>
            </div>

            <div className={styles.sideRowsStack}>
              <div className={styles.pairSplitRow} data-side-row="">
                <div className={styles.leftLaneSlot}>
                  <SpeakerStyleMemberCard
                    member={memberPair[0].member}
                    size="pair"
                    links={{ linkedin: memberPair[0].linkedin, github: memberPair[0].github }}
                  />
                </div>
                <div className={styles.highwayCrossLink} aria-hidden="true">
                  <span />
                </div>
                <div className={styles.rightLaneSlot}>
                  <SpeakerStyleMemberCard
                    member={memberPair[1].member}
                    size="pair"
                    links={{ linkedin: memberPair[1].linkedin, github: memberPair[1].github }}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* JUNIOR MEMBERS */}
          <section className={styles.highwayGroup} aria-labelledby="juniors-heading">
            <div className={styles.acrossHeadingBar}>
              <h2 id="juniors-heading" className={styles.sectionHeading}>
                JUNIOR MEMBERS
              </h2>
            </div>

            <div className={styles.sideRowsStack}>
              <div className={styles.pairSplitRow} data-side-row="">
                <div className={styles.leftLaneSlot}>
                  <SpeakerStyleMemberCard
                    member={juniorPair[0].member}
                    size="pair"
                    links={{ linkedin: juniorPair[0].linkedin, github: juniorPair[0].github }}
                  />
                </div>
                <div className={styles.highwayCrossLink} aria-hidden="true">
                  <span />
                </div>
                <div className={styles.rightLaneSlot}>
                  <SpeakerStyleMemberCard
                    member={juniorPair[1].member}
                    size="pair"
                    links={{ linkedin: juniorPair[1].linkedin, github: juniorPair[1].github }}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className={styles.finalDomainSection}>
          <div className={styles.highwayFinishCap} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
