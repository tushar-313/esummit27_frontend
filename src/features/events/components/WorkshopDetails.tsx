import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { Workshop } from "@/features/events/data/workshops";
import { EventDetailsStage } from "./EventDetailsStage";
import { WorkshopIdentity } from "./WorkshopIdentity";
import { EventRegistration } from "./EventRegistration";
import styles from "./EventEditorial.module.css";

export function WorkshopDetails({ workshop, index }: { workshop: Workshop; index: number }) {
  return <EventDetailsStage asset={workshop.containerAsset} title={workshop.title} backHref="/events/workshops" backLabel="All workshops"><div className={styles.surface}>
    <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/events">Events</Link><span>/</span><Link href="/events/workshops">Workshops</Link><span>/</span><span aria-current="page">{workshop.category}</span></nav>
    <div className={styles.detailGrid}><div className={styles.mainColumn}>
      <WorkshopIdentity workshop={workshop} />
      <div className={styles.metadata}><span><CalendarDays size={16} aria-hidden="true" />{workshop.date}</span>{workshop.venue && <span><MapPin size={16} aria-hidden="true" />{workshop.venue}</span>}<span>{workshop.format}</span></div>
      <header className={styles.intro}><span className={styles.eyebrow}>WORKSHOP {String(index + 1).padStart(2, '0')} / {workshop.category}</span><h1>{workshop.title}</h1><p>{workshop.summary}</p></header>
      <div className={styles.mobileRegistration}><Link href="#workshop-registration" className={styles.primary}>Registration & key details ↓</Link></div>
      <section className={styles.section} data-motion-reveal><h2>About the session</h2>{workshop.introduction.map((paragraph) => <p className={styles.bodyCopy} key={paragraph}>{paragraph}</p>)}</section>
      {workshop.sections.map((section) => <section key={section.heading} className={styles.section} data-motion-reveal><h2>{section.heading}</h2><ul className={styles.list}>{section.items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}
      {workshop.highlight && <section className={styles.section} data-motion-reveal><h2>{workshop.highlight.heading}</h2><p className={styles.bodyCopy}>{workshop.highlight.text}</p></section>}
      <section className={styles.section} data-motion-reveal><h2>Who should attend</h2><p className={styles.bodyCopy}>{workshop.audience}</p>{workshop.outcome && <p className={styles.bodyCopy}>{workshop.outcome}</p>}{workshop.disclaimer && <p className={styles.bodyCopy}>{workshop.disclaimer}</p>}</section>
    </div><div id="workshop-registration" className={styles.registrationColumn}><EventRegistration facts={[
      { label: 'Date', value: workshop.date }, { label: 'Time', value: workshop.time }, { label: 'Venue', value: workshop.venue }, { label: 'Registration fee', value: workshop.registrationFee }, { label: 'Speaker', value: workshop.speakerName ?? workshop.speaker ?? workshop.hosts?.map((host) => host.name).join(' & ') }, { label: 'Prize pool', value: workshop.prizePool },
    ]} /></div></div>
  </div></EventDetailsStage>;
}
