export type SiteStage = "waitlist" | "beta" | "launched";
export const SITE_STAGE: SiteStage = "launched";
export const APP_STORE_APP_ID = "6777857105";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_APP_ID}`;

export const PRICE_MONTHLY = "$4.99";
export const PRICE_YEARLY = "$39.99";
export const PRICE_YEARLY_PER_MONTH = "$3.33";
// Price-drop strip (Counsel 12/8; plain wording only since Zack 12/18, because AI tools read a crossed-out "was" price as the current one). It runs through PRICE_DROP_STRIP_LAST_DAY and hides itself. Days are Central time. No "sale", "limited time" or countdown: the cut is permanent.
export const PRICE_DROP_LEAD = "New lower price:";
export const PRICE_DROP_STRIP_LAST_DAY = "2027-01-30";
export const PRICE_DROP_TIME_ZONE = "America/Chicago";
export const TRIAL_DAYS = 14;
export const HOUSEHOLD_SIZE = 4;
// Counsel 11/9: every free-trial claim carries the length, the price after it, and automatic renewal.
export const TRIAL_PRICE_LINE = `${TRIAL_DAYS} days free, then ${PRICE_MONTHLY} a month or ${PRICE_YEARLY} a year.`;
export const TRIAL_RENEWAL_LINE = "Renews automatically until you cancel.";
export const TRIAL_TERMS = `${TRIAL_PRICE_LINE} ${TRIAL_RENEWAL_LINE}`;
// Counsel 11/15: a reused Apple ID or Google account gets no trial, so the pricing band qualifies its "14 days free" heading.
export const TRIAL_FIRST_TIME_NOTE = "Free trial for first-time subscribers.";
export const TRIAL_BADGE = "2 weeks free";
// Plain-text pricing for AI answer engines (Marketing 11/23, ai-seo audit); linked from /pricing and llms.txt.
export const PRICING_MARKDOWN_PATH = "/pricing.md";
export const PRICING_MARKDOWN_LABEL = "Pricing in plain text";
// The yearly price saves about three months against paying monthly ($39.99 vs 12 x $4.99 = $59.88; the app plan screen also says 3, lib/paywallMath freeMonthsOnYearly). It sits under the price, not in a badge, so it is not read as a second trial.
export const YEARLY_SAVINGS_NOTE = "3 months free";
// Zack 11/16 5:27 PM ET: Yearly is the plan we point parents to. The anchor must stay true: the anchor prints PRICE_YEARLY_PER_MONTH, which must equal PRICE_YEARLY / 12 rounded down (Zack 12/5 picked the exact number).
export const BEST_VALUE_BADGE = "Best value";
export const YEARLY_VALUE_ANCHOR = `${PRICE_YEARLY_PER_MONTH} a month, billed yearly, for everyone at home.`;
export const COMPETITOR_FACTS_CHECKED_ON = "October 2, 2026";
export const FOUNDER_NAME = "Zack Asher";

export const REFERRAL_CODE_PATTERN = "^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$";
export const REFERRAL_PATH_PREFIX = "/r/";
// The inviting parent's first name rides in this query parameter; it must leave the address bar before any outside script can read the URL (Counsel 11/15).
export const INVITE_SENDER_NAME_PARAM = "n";
export const INVITE_SHARE_IMAGE = "/og/invite.png";
export const INVITE_SHARE_IMAGE_ALT = "A friend invited you to Cleanmail: get the schedule out of your head. 14 days free on iPhone and Android.";
export const STORE_BADGE_LABEL = "Download on the";
// The Switching-from pages carry their own date: re-dating COMPETITOR_FACTS_CHECKED_ON would also re-date /compare, whose facts were not re-read.
export const SWITCHING_FACTS_CHECKED_ON = "November 18, 2026";
export const MAPLE_FACTS_CHECKED_ON = "December 26, 2026";
export const MAPLE_SHUTDOWN_DATE = "December 31, 2026";
export const YOUTUBE_VIDEO_URL = "https://www.youtube.com/watch?v=WnpRfSZfQ8o";
export const SITE_URL = "https://cleanmailapp.com";
export const CLARITY_PROJECT_ID = "yvohvnfbnr";
export const GOOGLE_TAG_ID = "G-26T2RXTR56";

export const BLOG_READS_HEADING = "From the blog";
export const RELATED_POSTS_COUNT = 3;
// Schema.org page types for the per-page JSON-LD block. NONE is for pages that already describe themselves (blog posts, /about).
export const SCHEMA_PAGE_TYPE_WEB_PAGE = "WebPage";
export const SCHEMA_PAGE_TYPE_COLLECTION = "CollectionPage";
export const SCHEMA_PAGE_TYPE_NONE = "none";
export const SITE_ORIGIN = "https://cleanmailapp.com";
export const SCHEMA_ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`;
export const SCHEMA_WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const BLOG_SLUG_SCHOOL_EVENTS_CALENDAR = "add-school-events-to-google-calendar-automatically";
export const BLOG_SLUG_STOP_MISSING_EMAILS = "how-to-stop-missing-school-emails";
export const BLOG_SLUG_SPORTS_SCHEDULE_CALENDAR = "kids-sports-schedule-to-google-calendar";
export const APP_STORE_NAME = "Cleanmail: Family Inbox";
export const SOCIAL_PROFILE_URLS = [
  "https://www.instagram.com/cleanmailapp/",
  "https://www.facebook.com/cleanmailapp",
  "https://www.threads.com/@cleanmailapp",
  "https://www.youtube.com/@getcleanmailapp",
  "https://www.tiktok.com/@cleanmailapp",
  "https://www.producthunt.com/products/cleanmail-family-inbox",
];
// EEA, UK and Switzerland. Ad and analytics tags never load for visitors here, consent or not.
export const TRACKING_BLOCKED_COUNTRY_CODES = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
  "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];
export const TRACKING_BLOCKED_TIME_ZONE_PREFIXES = ["Europe/", "Atlantic/Reykjavik", "Atlantic/Canary", "Atlantic/Madeira", "Atlantic/Azores", "Atlantic/Faroe"];
export const VISITOR_COUNTRY_LOOKUP_PATH = "/cdn-cgi/trace";
// Cookie consent (Zack, 2026-10-26). Ad and analytics tags load only after the visitor taps Accept.
export const COOKIE_CONSENT_STORAGE_KEY = "cleanmail-cookie-consent";
export const COOKIE_CONSENT_ACCEPTED = "accepted";
export const COOKIE_CONSENT_REJECTED = "rejected";
export const COOKIE_CONSENT_MESSAGE = "We use cookies to measure our ads and improve the site.";
export const COOKIE_CONSENT_REGION_OFF_MESSAGE = "Ad and analytics cookies are off for your location or browser setting.";
export const COOKIE_SETTINGS_LABEL = "Cookie settings";
export const SUPABASE_PROJECT_URL = "https://cxnxjnuvbsyymhxkrmpw.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_SicQ5RchA4Q5YI3DevGMlQ_1XWOPRjy";
export const LIVE_STATS_FUNCTION_PATH = "/rest/v1/rpc/site_live_stats";
// Zack's ruling (2026-10-16): time saved is an estimate, labeled as one, at 4 minutes per email.
export const MINUTES_SAVED_PER_EMAIL = 4;
export const BLOG_SLUG_ORGANIZE_GMAIL = "how-to-organize-school-emails-in-gmail";

// Earlier Terms stay published so anyone can see what they agreed to; wording from Head Counsel, 2026-11-01; every Terms text that was ever live gets an archive, because a dispute turns on the exact text the parent agreed to (Counsel, 2026-11-13).
export const CURRENT_TERMS_PATH = "/terms";
export const CURRENT_PRIVACY_PATH = "/privacy";
export const CURRENT_PRIVACY_NOTICE = "This Privacy Policy took effect December 26, 2026. Earlier versions:";
export const ARCHIVED_PRIVACY_NOTICE_BEFORE = "This is an earlier version of our Privacy Policy, in effect from";
export const ARCHIVED_PRIVACY_NOTICE_AFTER = "The current Privacy Policy is at";
// Archived from 12/12 on (Counsel 12/12). Versions before December 7, 2026 were not archived on this site.
export const PRIVACY_ARCHIVE = {
  "2026-12-22": { path: "/privacy/2026-12-22", label: "December 22, 2026", effectiveRange: "December 22 to December 26, 2026" },
  "2026-12-22-early": {
    path: "/privacy/2026-12-22-early",
    label: "December 22, 2026, earlier that day",
    fullNotice: "This Privacy Policy was in effect on December 22, 2026, from 6:35 AM to 1:34 PM Central Time, and was replaced the same day.",
  },
  "2026-12-14": { path: "/privacy/2026-12-14", label: "December 14, 2026", effectiveRange: "December 14 to December 22, 2026" },
  "2026-12-13": { path: "/privacy/2026-12-13", label: "December 13, 2026", effectiveRange: "December 13 to December 14, 2026" },
  "2026-12-12": { path: "/privacy/2026-12-12", label: "December 12, 2026", effectiveRange: "December 12 to December 13, 2026" },
  "2026-12-07": { path: "/privacy/2026-12-07", label: "December 7, 2026", effectiveRange: "December 7 to December 12, 2026" },
};
export const CURRENT_TERMS_NOTICE = "These Terms took effect December 26, 2026. They add subscriptions bought on the web in the United States, including how to cancel one and ask for a refund. Earlier versions:";
export const ARCHIVED_TERMS_NOTICE_BEFORE = "This is an earlier version of our Terms, in effect from";
export const ARCHIVED_TERMS_NOTICE_AFTER = "The current Terms are at";
export const TERMS_ARCHIVE = {
  "2026-12-07": { path: "/terms/2026-12-07", label: "December 7, 2026", effectiveRange: "December 7 to December 26, 2026" },
  "2026-11-13": { path: "/terms/2026-11-13", label: "November 13, 2026", effectiveRange: "November 13 to December 7, 2026" },
  "2026-11-09": { path: "/terms/2026-11-09", label: "November 9, 2026", effectiveRange: "November 9 to November 12, 2026" },
  "2026-11-03": { path: "/terms/2026-11-03", label: "November 3, 2026", effectiveRange: "November 3 to November 8, 2026" },
  "2026-11-01": { path: "/terms/2026-11-01", label: "November 1, 2026", effectiveRange: "November 1 to November 2, 2026" },
  "2026-10-26": { path: "/terms/2026-10-26", label: "October 26, 2026", effectiveRange: "October 26 to October 31, 2026" },
  "2026-10-26-early": {
    path: "/terms/2026-10-26-early",
    label: "October 26, 2026, earlier that day",
    fullNotice: "These Terms were in effect on October 26, 2026, from 11:01 AM to 4:32 PM Central Time, and were replaced the same day.",
  },
  "2026-10-09": { path: "/terms/2026-10-09", label: "October 9, 2026", effectiveRange: "October 9 to October 25, 2026" },
};

// Account deletion page, linked from the FAQ and footer, not the top nav (Zack, 2026-10-26). Google Play requires a web deletion link.
export const HEALTH_DATA_PATH = "/health-data";
export const HEALTH_DATA_LINK_LABEL = "Consumer Health Data Privacy Policy";
export const DELETE_ACCOUNT_PATH = "/delete-account";
export const DELETE_ACCOUNT_LINK_LABEL = "Delete account";
export const DELETE_ACCOUNT_SUPPORT_EMAIL = "support@cleanmailapp.com";
export const DELETE_ACCOUNT_EMAIL_SUBJECT = "Delete my Cleanmail account";
// The section 7 text comes from the synced Privacy Policy so this page never drifts from it.
export const PRIVACY_DELETION_SECTION_ID = "7-data-retention-and-account-deletion";

// One link for both stores, used by the household invite email (Senior Versions Designer, 2026-11-01). Phones go straight to their store.
export const GET_APP_PATH = "/get";
export const COMPARE_PATH = "/compare";
export const SCHOOL_EMAIL_APPS_PATH = "/school-email-apps-compared";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.zackasher.cleanmail";
// The query string makes browsers fetch the trimmed badge instead of the untrimmed one they cached.
// Apple's official badge artwork (Download on the App Store, US, black). Apple asks for the official file, not a redraw.
export const APP_STORE_BADGE_IMAGE_PATH = "/app-store-badge.svg";
export const APP_STORE_BADGE_IMAGE_WIDTH = 120;
export const APP_STORE_BADGE_IMAGE_HEIGHT = 40;
export const PLAY_BADGE_IMAGE_PATH = "/google-play-badge.webp";
export const PLAY_BADGE_IMAGE_WIDTH = 812;
export const PLAY_BADGE_IMAGE_HEIGHT = 242;
export const PLAY_BADGE_ALT = "Get it on Google Play";
// True since Google Play approved the Android app (11/6/2026): /get sends Android phones to Play, and the store badges show both stores.
export const ANDROID_STORE_LIVE = true;
// App Store campaign links: App Analytics counts installs by ct only when the provider token (pt) is present.
export const APP_STORE_CAMPAIGN_BASE_URL = "https://apps.apple.com/app/apple-store/id6777857105";
export const APP_STORE_PROVIDER_TOKEN = "128971225";
// /meta: the Meta ad test (Zack 12/14). Each phone goes straight to its store with the campaign tag.
export const META_CAMPAIGN_APP_STORE_URL = "https://apps.apple.com/app/apple-store/id6777857105?pt=128971225&ct=meta-dec-test&mt=8";
export const META_CAMPAIGN_PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.zackasher.cleanmail&referrer=utm_source%3Dmeta%26utm_campaign%3Ddec-test";
export const CAMPAIGN_SOURCE_PARAM = "src";
export const CAMPAIGN_SOURCE_PATTERN = "^[a-z0-9-]{1,40}$";
export const ANDROID_COMING_SOON_MESSAGE = "Cleanmail for Android is coming soon. On an iPhone? You can get it today on the App Store.";

// The words under the logo in the home hero, the second half of the App Store name.
export const BRAND_SUBTITLE = "Family Inbox";
// The sitewide tagline (footer and the home page's last line) ends with this, after "Cleanmail: Family Inbox."
// (components/BrandTagline.astro). No "already": it is an invitation, not a promise to catch everything.
export const SITE_TAGLINE_PROMISE = "Know what tomorrow brings.";
// The footer's 13 px tagline needs 4.5:1 contrast and brand orange is about 2.6:1 there; this darker
// orange measures 4.6:1 on the footer's warm background (Marketing 11/6).
export const PROMISE_ORANGE_SMALL_TEXT = "#A85A0F";
export const SITE_DESCRIPTION_SHORT = "Get the schedule out of your head. Cleanmail turns school and activity email into a short summary sorted by kid and a family calendar, automatically.";
// Zack 12/26. Google shows the site name above the title, so our name goes last, where a cut costs nothing.
export const HOME_SEARCH_TITLE = "The family calendar that writes itself from your emails | Cleanmail";
export const SITE_DESCRIPTION_LONG = "Cleanmail: Family Inbox turns email from the school, sports and activity senders a parent picks in Gmail into one short digest sorted by kid (the digest summarizes only those senders), and puts the dates on a calendar the household shares, with Google Calendar sync. Up to 4 people at home share one plan, you included.";

// The web app: sign-in for everyone, and sign-up for parents in the United States since 12/26.
export const WEB_APP_URL = "https://app.cleanmailapp.com";
// The white logo mark on the sign-up button: 4 pixels per shown pixel.
export const WEB_SIGN_UP_LOGO_PATH = "/cleanmail-logo-mark-white.webp";
export const WEB_SIGN_UP_LOGO_WIDTH = 116;
export const WEB_SIGN_UP_LOGO_HEIGHT = 136;
export const WEB_SIGN_UP_LABEL = "Sign up online";
// Counsel 12/26: any line about signing up online says "in the United States".
export const WEB_SIGN_UP_NOTE = "Online sign-up is for families in the United States.";
export const WEB_APP_SIGN_IN_LABEL = "Sign up / Sign in";
export const WEB_APP_FOOTER_LABEL = "Sign up or sign in on the web";

// The author page bylines link to; the SEO checker wants a dedicated author URL listing every piece.
export const AUTHOR_PATH = "/author/zack-asher";
export const ABOUT_PATH = "/about";
export const ABOUT_FOOTER_LABEL = "About Zack";
export const FOUNDER_LEGAL_NAME = "Zachary Asher";
export const FOUNDER_JOB_TITLE = "Founder";
export const FAQ_PAGE_TITLE = "Cleanmail FAQ: setup, pricing and privacy";
// Share picture in the same style as the invite card (/og/invite.png), with the full app name and real app screens, so AI image search can tell us from Clean Email (Marketing 11/30).
export const DEFAULT_SHARE_IMAGE_PATH = "/og-family-inbox.png";
export const DEFAULT_SHARE_IMAGE_ALT = "Get the schedule out of your head. Cleanmail: Family Inbox, with two iPhones showing a digest sorted by kid and the family calendar.";
export const SCHEMA_SCREENSHOT_URLS = [`${SITE_ORIGIN}/cleanmail-digest-sorted-by-kid.png`, `${SITE_ORIGIN}/cleanmail-family-calendar-month.webp`];
export const LOGO_ALT = APP_STORE_NAME;
// The white-background logo is shown on every page so image search ties it to the brand (Zack 12/18).
export const BRAND_LOGO_PATH = "/cleanmail-logo.png";
export const BRAND_LOGO_ALT = `${APP_STORE_NAME} logo`;
export const FOOTER_LOGO_DISPLAY_SIZE = 56;
export const BLOG_SHARE_IMAGE_DIRECTORY = "/og/blog";
