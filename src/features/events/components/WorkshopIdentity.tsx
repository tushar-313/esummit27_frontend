import Image from "next/image";
import type { Workshop } from "../data/workshops";
import { OrganizerLogo } from "./OrganizerLogo";
import styles from "./WorkshopIdentity.module.css";

export function WorkshopIdentity({ workshop, compact = false, horizontal = false }: { workshop: Workshop; compact?: boolean; horizontal?: boolean }) {
  const hosts = workshop.hosts ?? (workshop.speakerImage && workshop.speakerName ? [{
    name: workshop.speakerName, role: workshop.speakerRole ?? "Workshop host", image: workshop.speakerImage,
  }] : []);
  return <div className={styles.identity} data-compact={compact} data-horizontal={horizontal}>
    <OrganizerLogo slug={workshop.slug} />
    <div className={styles.hosts}>
      {hosts.map((host) => <div className={styles.host} key={host.name}>
        <div className={styles.photo}><Image src={host.image} alt={host.name} fill sizes={compact ? "90px" : "150px"} /></div>
        <strong>{host.name}</strong>
        {!compact && <span>{host.role}</span>}
      </div>)}
    </div>
  </div>;
}
