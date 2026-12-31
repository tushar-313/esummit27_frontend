import { Anybody, Cuprum, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { JsonLd } from "@/components/shared/JsonLd";
import { absoluteUrl } from "@/config/site";
import { getEvents } from "@/features/events/api/events";
import type { SummitEvent } from "@/features/events/types/event";
import { eventPath } from "@/features/events/utils/event-path";
import { workshops, workshopPath, type Workshop } from "@/features/events/data/workshops";
import { EventDetailsContent } from "./EventDetailsContent";
import { getEventPoster } from "@/features/events/data/event-posters";
import { EventDetailsStage } from "./EventDetailsStage";
import EventsPage from "./EventsPage";
import { WorkshopsContent } from "./WorkshopsContent";
import { WorkshopDetails } from "./WorkshopDetails";
import styles from "./EventDetails.module.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-event-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-event-body",
  display: "swap",
});

const anybody = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-events",
  display: "swap",
});

const cuprum = Cuprum({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-events-caption",
  display: "swap",
});

export async function EventDetails({ event, workshop }: { event: SummitEvent; workshop?: Workshop }) {
  const events = await getEvents();
  const bayIndex = Math.max(
    1,
    events.findIndex((item) => item.slug === event.slug) + 1
  );
  const bayLabel = `BAY ${String(bayIndex).padStart(2, "0")}`;
  const detailFontClasses = `${spaceGrotesk.variable} ${plusJakartaSans.variable}`;
  const bgFontClasses = `${anybody.variable} ${cuprum.variable}`;

  return (
    <article className={`${styles.page} ${plusJakartaSans.className} ${detailFontClasses}`}>
      <div className={styles.background} inert aria-hidden="true">
        <EventsPage events={events} className={bgFontClasses} animateEntrance={false} />
      </div>
      <div className={styles.shade} aria-hidden="true" />

      {workshop ? (
        <WorkshopDetails workshop={workshop} index={workshops.findIndex((item) => item.slug === workshop.slug)} />
      ) : event.slug === "workshops" ? (
        <WorkshopsContent asset={event.asset} bayLabel={bayLabel} poster={getEventPoster(event)} />
      ) : (
        <EventDetailsStage asset={event.asset} title={event.title} color={event.color} poster={getEventPoster(event)}>
          <EventDetailsContent event={event} bayLabel={bayLabel} />
        </EventDetailsStage>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Event",
          name: workshop?.title ?? event.title,
          description: workshop?.summary ?? event.description,
          url: absoluteUrl(workshop ? workshopPath(workshop.slug) : eventPath(event.slug)),
          startDate: workshop?.startDate ?? event.startDate,
          location: workshop
            ? { "@type": "Place", name: workshop.venue ?? "IIIT Nagpur" }
            : event.venue
              ? { "@type": "Place", name: event.venue }
              : undefined,
        }}
      />
    </article>
  );
}
