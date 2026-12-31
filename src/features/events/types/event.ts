export interface EventTimelineItem {
  title: string;
  description: string;
}

export interface EventPrizePool {
  total: string;
  first?: string;
  second?: string;
  third?: string;
  note?: string;
}

export interface EventOrganizer {
  name: string;
  role: string;
  contact: string;
}

export interface SummitEvent {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  timeline: EventTimelineItem[];
  rules?: string[];
  highlights?: { label: string; value: string }[];
  details?: { title: string; points: string[] }[];
  prizePool?: EventPrizePool;
  organizers?: EventOrganizer[];
  poster?: string;
  bannerUrl?: string;
  posterSrc?: string;
  posterAlt?: string;
  registrationUrl: string | null;
  unstopUrl?: string | null;
  deadline?: string;
  teamSize?: string;
  eligibility?: string;
  duration?: string;
  asset: string;
  color: string;
  status: "draft" | "published";
  startDate?: string;
  timing?: string;
  venue?: string;
}
