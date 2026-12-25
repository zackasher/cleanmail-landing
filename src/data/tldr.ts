// Copy: Marketing, claude/marketing/tldr-summaries.md (12/14). Page facts win over a box.

export const TLDR_LABEL = "TL;DR";

const FEATURE_EMAIL_PATH = "/features/school-email-to-google-calendar";
const COMPARE_PATH = "/compare";
const SYNC_PATH = "/google-calendar-sync";
const PRICING_PATH = "/pricing";
const GET_PATH = "/get";

export const TLDR_LINK_LABELS: Record<string, string> = {
  [FEATURE_EMAIL_PATH]: "See how Cleanmail puts school and activity email on your calendar",
  [COMPARE_PATH]: "Compare Cleanmail, Skylight and Cozi",
  [SYNC_PATH]: "How Cleanmail syncs with Google Calendar",
  [PRICING_PATH]: "See Cleanmail pricing",
  [GET_PATH]: "Get Cleanmail",
};

export interface TldrSummary {
  // Replaces the TL;DR label with a real heading, in the words a parent asks.
  question?: string;
  text: string;
  link: string;
}

export const FAMILY_CALENDAR_SEO_TITLE = "Shared Family Calendar App That Fills Itself from Email";

export const PAGE_BOTTOM_LINES: Record<string, TldrSummary> = {
  "/family-calendar-app": {
    text: "Yes, there is a family calendar everyone at home can share that fills itself in. Cleanmail is a shared family calendar app for iPhone and Android: it reads the school and activity email you pick, puts the dates on one calendar sorted by kid, and syncs with Google Calendar. Up to 4 people at home share one plan, you included.",
    link: "/pricing",
  },
  "/switching-from/cozi": {
    text: "Looking for a Cozi alternative? Cozi is great for lists and meal plans, but school and activity dates still have to be typed in or forwarded. Cleanmail reads those emails in your Gmail, puts the dates on your Google Calendar and sorts them by kid, with nothing to forward.",
    link: "/get",
  },
  "/google-calendar-sync": {
    question: "Does Cleanmail work with Google Calendar?",
    text: "Yes, Cleanmail works with Google Calendar. It puts the dates from your school and activity email on your Google Calendar automatically, and when you change or delete an event in Google, Cleanmail changes too.",
    link: GET_PATH,
  },
  "/how-it-works": {
    text: "Take the 10 minutes to set it up once and see a sample digest before you pay. Making your life easier is worth that little bit of effort.",
    link: GET_PATH,
  },
  "/features": {
    text: "Cleanmail sorts your school and activity email into one digest by person and adds the events to your Google Calendar automatically. Everyone at home shares it, and you can add anything else by voice or by snapping a photo of a flyer.",
    link: GET_PATH,
  },
  "/maple-alternative": {
    text: "Maple shuts down on December 31, 2026, and its data is deleted after that date. If school and activity email was the part you leaned on, Cleanmail picks up that job and puts the dates on your Google Calendar. Set it up before the shutdown so nothing falls through the gap.",
    link: GET_PATH,
  },
  "/compare": {
    text: "Pick Skylight if you want a wall display in the kitchen, and Cozi if you want lists and meal planning next to your calendar. Pick Cleanmail if your schedule arrives by email and you want it on Google Calendar without retyping it. See how each one talks to Google Calendar below.",
    link: GET_PATH,
  },
  "/school-email-apps-compared": {
    text: "Cozi Max and Skylight's Calendar Plus can turn emails into events, and TimeTree is a shared calendar you fill in yourself. Cleanmail starts from the school and activity emails already in your Gmail, with nothing to forward, and fills in your Google Calendar for you. If email is where your week begins, start with Cleanmail.",
    link: GET_PATH,
  },
};

export const BLOG_SHORT_ANSWERS: Record<string, TldrSummary> = {
  "2-2-5-5-parenting-schedule": {
    text: "A 2-2-5-5 schedule splits the week so each parent has the same two weekdays every week and the weekends alternate. It works when both homes see the same school and activity dates, so nobody relies on the other parent to forward them.",
    link: FEATURE_EMAIL_PATH,
  },
  "add-school-events-to-google-calendar-automatically": {
    text: "Subscribe to your school's calendar link and the official dates land on Google Calendar on their own. Picture days, early dismissals and moved practices usually arrive only by email, so those need a second step.",
    link: FEATURE_EMAIL_PATH,
  },
  "app-for-school-and-activity-emails": {
    text: "School, sports and the pediatrician all email one parent, and that parent becomes the family's only calendar. When those emails land in one place that both parents see, the schedule stops living in one head.",
    link: FEATURE_EMAIL_PATH,
  },
  "best-app-for-shared-family-calendar": {
    text: "The right shared calendar depends on your phones: Apple's calendar for all-iPhone homes, Google Calendar for Android or mixed homes. Any of them still needs someone to type the school and activity dates in.",
    link: FEATURE_EMAIL_PATH,
  },
  "best-family-calendar-app": {
    text: "The best family calendar app depends on where your schedule starts. If most of it arrives by email, pick one that fills your calendar from those emails instead of one you have to type into.",
    link: COMPARE_PATH,
  },
  "busy-parents-get-the-schedule-out-of-your-head": {
    text: "If you're the one who knows every pickup time, the schedule lives in your head. A shared Google Calendar and a one-week plan move it out, so everyone at home can see what's next.",
    link: FEATURE_EMAIL_PATH,
  },
  "cozi-vs-familywall": {
    text: "Cozi and FamilyWall are both shared family organizers, and they differ on price, sync and family size. If your dates come from school and activity emails, compare how each one gets them onto the calendar.",
    link: COMPARE_PATH,
  },
  "field-trip-permission-slip-sample": {
    text: "A field trip permission slip needs the date, the destination, transport, cost and a signature, with extra clauses for overnight or international trips. The slip is the easy part; the due date buried in an email is the part parents miss.",
    link: FEATURE_EMAIL_PATH,
  },
  "google-calendar-make-changes-and-manage-sharing": {
    text: "Give the other parent \"Make changes to events\" so they can add and edit, and give a babysitter \"See all event details\" so they can only look. You can change or remove access anytime from the calendar's settings.",
    link: SYNC_PATH,
  },
  "google-calendar-sharing-options-greyed-out": {
    text: "Sharing is greyed out when you don't own the calendar, when it's a subscribed calendar, when an admin blocks it, or when you're in the phone app. Open Google Calendar on a computer as the owner and the options come back.",
    link: SYNC_PATH,
  },
  "how-to-choose-a-family-calendar-app": {
    text: "Test a family calendar app for one week with one kid and one activity before moving everything over. If it saves you typing that week, it's worth switching.",
    link: COMPARE_PATH,
  },
  "how-to-keep-track-of-school-emails": {
    text: "You can read every school and activity email and still miss a date, because the details end up stored in your memory instead of on a calendar. Getting those dates onto a shared calendar as they arrive is what stops the misses.",
    link: FEATURE_EMAIL_PATH,
  },
  "how-to-organize-school-emails-in-gmail": {
    text: "Give each kid a Gmail label, add filters that sort school and activity mail as it lands, and spend ten minutes a week moving the dates to your calendar. That last step is the one that slips.",
    link: FEATURE_EMAIL_PATH,
  },
  "how-to-stop-missing-school-emails": {
    text: "School and activity emails get missed because the important line is buried in a long message. Filters, labels and a weekly check help, and moving the dates straight onto a calendar helps most.",
    link: FEATURE_EMAIL_PATH,
  },
  "is-a-family-calendar-app-worth-it": {
    text: "A plain shared calendar is enough if someone enjoys typing in every date. If you're copying school and activity dates by hand every week, an app that does it for you is worth paying for.",
    link: PRICING_PATH,
  },
  "kids-sports-schedule-to-google-calendar": {
    text: "Most team apps can export a calendar link you subscribe to in Google Calendar, and a paper list can be typed in once. Watch for game changes sent by email in the last 24 hours, because a subscribed calendar can miss them.",
    link: FEATURE_EMAIL_PATH,
  },
  "manage-multiple-kids-schedules": {
    text: "Give each kid their own color-coded calendar, share one household view, and check it for ten minutes on Sunday. Their school and activity emails need a home too, or dates still slip.",
    link: FEATURE_EMAIL_PATH,
  },
  "mental-load-what-it-is-and-how-to-put-it-down": {
    text: "Mental load is the invisible work of tracking what the family needs and when, and it usually lands on one parent. Sharing it starts with putting the schedule somewhere everyone can see.",
    link: FEATURE_EMAIL_PATH,
  },
  "turn-email-into-google-calendar-event": {
    text: "In Gmail, open the email, tap the three dots and choose Create event, and Google Calendar fills in the subject. It works one email at a time, so a busy week of school and activity emails still means a lot of tapping.",
    link: FEATURE_EMAIL_PATH,
  },
  "weekly-activity-schedule-template": {
    text: "Use one weekly grid for school, practices and pickups, and put a name on every line so each job has an owner. Copy the template, fill it in, and keep it where everyone can see it.",
    link: FEATURE_EMAIL_PATH,
  },
};
