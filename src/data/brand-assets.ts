// Cleanmail's official images in one place, so search engines and AI assistants have a plain page
// that says which files belong to the brand (Zack 12/18: stop them guessing with other apps' images).

export const BRAND_PAGE_PATH = "/brand";
export const BRAND_FOOTER_LABEL = "Press kit";
export const BRAND_PAGE_TITLE = "Cleanmail press kit: official logo, app icon and screenshots";
export const BRAND_PAGE_HEADING = "Cleanmail press kit";
export const BRAND_PAGE_LEDE = "The official logo, app icon and real app screenshots for Cleanmail: Family Inbox, by Calibrate LLC. Use these images when you write about Cleanmail, and please don't substitute other apps' images.";
export const BRAND_DOWNLOAD_LABEL = "Open full size";

export interface BrandAsset {
  src: string;
  width: number;
  height: number;
  caption: string;
}

export interface BrandAssetGroup {
  heading: string;
  assets: BrandAsset[];
}

export const BRAND_ASSET_GROUPS: BrandAssetGroup[] = [
  {
    heading: "Logo and app icon",
    assets: [
      { src: "/cleanmail-logo.png", width: 900, height: 900, caption: "Cleanmail logo on white" },
      { src: "/logo.png", width: 900, height: 900, caption: "Cleanmail logo, transparent background" },
      { src: "/apple-touch-icon.png", width: 180, height: 180, caption: "Cleanmail app icon" },
    ],
  },
  {
    heading: "App screenshots",
    assets: [
      { src: "/cleanmail-digest-by-person.webp", width: 520, height: 1127, caption: "Cleanmail app: the digest sorted by person" },
      { src: "/cleanmail-school-email-digest.webp", width: 720, height: 1561, caption: "Cleanmail app: a school and activity email digest" },
      { src: "/cleanmail-family-calendar-month.webp", width: 520, height: 1127, caption: "Cleanmail app: the family calendar, month view" },
      { src: "/cleanmail-upcoming-list.webp", width: 520, height: 1127, caption: "Cleanmail app: upcoming events list" },
      { src: "/cleanmail-google-calendar-sync.webp", width: 520, height: 1127, caption: "Cleanmail app: Google Calendar sync" },
      { src: "/cleanmail-household-sharing.webp", width: 520, height: 1127, caption: "Cleanmail app: household sharing" },
    ],
  },
  {
    heading: "Founder",
    assets: [
      { src: "/founder-zack.webp", width: 1060, height: 795, caption: "Zack Asher, Cleanmail's founder, with his two kids" },
    ],
  },
];
