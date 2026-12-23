// Intrinsic pixel sizes of the site's images, so every <img> can carry width and height and the page does not jump as images load.
export interface ImageSize {
  width: number;
  height: number;
}

const IMAGE_SIZES: Record<string, ImageSize> = {
  "/icon.webp": { width: 160, height: 160 },
  "/logo.webp": { width: 900, height: 900 },
  "/iphone-frame.webp": { width: 322, height: 674 },
  "/cleanmail-school-email-digest.webp": { width: 720, height: 1561 },
  "/cleanmail-digest-by-person.webp": { width: 520, height: 1127 },
  "/cleanmail-iphone-duo-open.webp": { width: 1400, height: 1003 },
  "/cleanmail-welcome-screen.webp": { width: 720, height: 1561 },
  "/cleanmail-setup-family.webp": { width: 720, height: 1561 },
  "/cleanmail-setup-activities.webp": { width: 720, height: 1561 },
  "/cleanmail-setup-pick-senders.webp": { width: 720, height: 1561 },
  "/cleanmail-setup-questions.webp": { width: 720, height: 1561 },
  "/cleanmail-parentsquare-sender.webp": { width: 720, height: 1561 },
  "/cleanmail-setup-building-digest.webp": { width: 720, height: 1561 },
  "/cleanmail-first-digest.webp": { width: 720, height: 1558 },
  "/cleanmail-setup-plan.webp": { width: 720, height: 1558 },
  "/cleanmail-family-calendar-month.webp": { width: 520, height: 1127 },
  "/cleanmail-add-event-menu.webp": { width: 520, height: 1127 },
  "/cleanmail-google-calendar-sync.webp": { width: 520, height: 1127 },
  "/cleanmail-cancelled-event-list.webp": { width: 520, height: 1127 },
  "/cleanmail-upcoming-list.webp": { width: 520, height: 1127 },
  "/cleanmail-household-sharing.webp": { width: 520, height: 1127 },
  "/cleanmail-event-notes.webp": { width: 520, height: 1127 },
  "/cleanmail-event-reminders.webp": { width: 520, height: 1127 },
  "/cleanmail-add-event-by-voice.webp": { width: 520, height: 1127 },
  "/cleanmail-digest-sorted-by-kid.webp": { width: 886, height: 1920 },
};

export function imageSize(path: string): ImageSize | undefined {
  return IMAGE_SIZES[path];
}
