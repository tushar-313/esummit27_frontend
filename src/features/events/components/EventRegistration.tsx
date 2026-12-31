import Link from "next/link";
import styles from "./EventEditorial.module.css";

export function EventRegistration({ facts, contacts = [] }: {
  href?: string | null;
  facts: { label: string; value?: string }[];
  contacts?: { name: string; role: string; contact: string }[];
}) {
  return (
    <aside className={styles.sidebar} aria-label="Key details and event contacts">
      <div className={`${styles.registration} ${styles.sparkEdge}`}>
        <span className={styles.eyebrow}>KEY DETAILS</span>
        <h2>Event snapshot</h2>
        <dl className={styles.facts}>{facts.filter((fact) => fact.value && !/^(TBA|To be decided)$/i.test(fact.value)).map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
        {contacts.length > 0 && <div className={styles.contacts}><h3>Talk to the team</h3>{contacts.map((person) => <div key={person.name}><small>{person.role}</small><strong>{person.name}</strong><p>{person.contact}</p></div>)}</div>}
      </div>
      <Link href="/events" className={styles.back}>← Explore all events</Link>
    </aside>
  );
}
