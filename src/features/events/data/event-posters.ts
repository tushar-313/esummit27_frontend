import type { SummitEvent } from "@/features/events/types/event";

// Title-safe framing for the supplied artwork, after the full-poster reveal.
export const posterCrops: Record<string, { position: string; ratio: number }> = {
  "forge-a-thon.webp": { position: "center 36%", ratio: 7 },
  "ipl-auction.webp": { position: "center 43%", ratio: 4.2 },
  "pitchers.webp": { position: "center 30%", ratio: 5.6 },
  "merger.webp": { position: "center 30%", ratio: 6 },
  "rebranding-wars.webp": { position: "center 39%", ratio: 3.5 },
  "startup-street.webp": { position: "center 34%", ratio: 4.2 },
  "arthniti.webp": { position: "center 30%", ratio: 5 },
  "case-study.webp": { position: "center 30%", ratio: 6 },
  "ai-workshop.webp": { position: "center 35%", ratio: 4.2 },
  "finance-workshop.webp": { position: "center 35%", ratio: 4.2 },
};

export const fallbackPoster = {
  src: "/images/events/posters/event-fallback.webp",
  alt: "E-Summit 2027 event banner",
};

export const eventPosters: Record<string, { src: string; alt: string }> = {
  hackathon: { src: "/images/events/posters/forge-a-thon.webp", alt: "Forge-a-thon event poster" },
  "ipl-auction": { src: "/images/events/posters/ipl-auction.webp", alt: "IPL Auction event poster" },
  pitchers: { src: "/images/events/posters/pitchers.webp", alt: "Pitchers event poster" },
  merger: { src: "/images/events/posters/merger.webp", alt: "MergeX event poster" },
  "rebranding-wars": { src: "/images/events/posters/rebranding-wars.webp", alt: "Rebranding Wars event poster" },
  "startup-street": { src: "/images/events/posters/startup-street.webp", alt: "Startup Street event poster" },
  workshops: { src: "/images/events/posters/ai-workshop.webp", alt: "AI content creation workshop poster" },
  arthniti: { src: "/images/events/posters/arthniti.webp", alt: "Arthniti event poster" },
  "case-study": { src: "/images/events/posters/case-study.webp", alt: "Case Zero event poster" },
};

export function getEventPoster(event: SummitEvent) {
  const mapped = eventPosters[event.slug];
  return {
    src: event.bannerUrl ?? event.posterSrc ?? event.poster ?? mapped?.src ?? fallbackPoster.src,
    alt: event.posterAlt ?? mapped?.alt ?? `${event.title} event banner`,
  };
}

export const workshopPosters: Record<string, { src: string; alt: string }> = {
  finance: { src: "/images/events/posters/finance-workshop.webp", alt: "Finance and Stock Market workshop poster" },
  "ai-content": { src: "/images/events/posters/ai-workshop.webp", alt: "AI Content Creation and Monetisation workshop poster" },
};
