// Laptop hero copy box (Marketing 11/10, held for Zack's OK).
// The middle word follows the phone screen (Zack 11/10): digest, schedule, calendar.
export const HERO_BOX_HEADING_START = "One";
export const HERO_BOX_HEADING_END = "for everyone at home.";
export const HERO_BOX_POINTS = [
  { text: "No forwarding. Cleanmail finds school and activity email in your Gmail." },
  { text: "School and activity email, sorted by kid." },
  { text: "Dates land on your shared Google Calendar automatically." },
  { text: "Summarizes only the senders you pick." },
];
// Zack 12/14, his words: the "what is this?" line under the headline.
export const HERO_PITCH_LEAD = "Less time sorting school emails. More time for family.";
export const HERO_PITCH_BODY = "Cleanmail summarizes school and activity updates into one easy digest and automatically puts important events on your calendar.";
export const HERO_TRIAL_LEAD = "Preview your digest before you pay.";
// Real app screenshots of the test account (invented family), all already public on the site.
// Same order as the app: Events (Month, List) to the left of Home (Digest), which shows first.
export const HERO_PREVIEW_SLIDES = [
  { label: "Month", headingWord: "calendar", src: "/cleanmail-family-calendar-month.webp", width: 520, height: 1127, alt: "The Cleanmail Events tab in Month view, with event dots on the calendar" },
  { label: "List", headingWord: "schedule", src: "/cleanmail-upcoming-list.webp", width: 520, height: 1127, alt: "The Cleanmail Events tab in List view, with each event tagged by person and activity" },
  { label: "Digest", headingWord: "digest", src: "/cleanmail-digest-sorted-by-kid.webp", width: 886, height: 1920, alt: "The Cleanmail app showing a digest sorted by kid, with school events for Sara", collapsedSrc: "/cleanmail-family-inbox-app-iphone.webp", collapsedAlt: "Cleanmail app: the same digest with every banner folded, showing Liam and Sara at a glance" },
];
export const HERO_PREVIEW_AUTO_ADVANCE_MS = 2000;
export const HERO_PREVIEW_PEEK_DELAY_MS = 1200;
export const HERO_PREVIEW_SWIPE_THRESHOLD_PX = 40;
export const HERO_HEADING_SWAP_EVENT = "cleanmail:hero-slide";
export const HERO_HEADING_FADE_MS = 220;
