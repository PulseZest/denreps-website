/**
 * Everything that is likely to change before launch lives here.
 * `null` means "not decided yet": the site then shows a yellow "to be added"
 * label, so nothing unfinished can go live unnoticed.
 */
type Site = {
  url: string;
  launchNote: string;
  supportEmail: string | null;
  operatorName: string | null;
  grievanceOfficer: string | null;
  minimumAge: number;
  legalUpdated: string;
  links: { appStore: string | null; playStore: string | null; beta: string | null };
};

export const site: Site = {
  url: "https://denreps.com",
  launchNote: "Beta coming early 2027",
  supportEmail: "chauhanrishab@pulsezest.com",
  /** The person or company named in the privacy policy. Must match the store account. */
  operatorName: "PulseZest",
  /** Full name. India's IT Rules ask apps with user content to publish it. */
  grievanceOfficer: "Rishab Chauhan",
  minimumAge: 18,
  legalUpdated: "30 December 2026",
  /** Paste a link here and its button appears in the header, hero and last section. */
  links: { appStore: null, playStore: null, beta: null },
};

/** Game numbers. Keep in step with the "Game Rules" sheet and the server config. */
export const rules = {
  checkIn: 20,
  post: 10,
  like: 2,
  week: 50,
  month: 200,
  played: 10,
  win: 30,
  draw: 5,
  loss: -10,
  radiusM: 150,
  membersToGoLive: 5,
  deleteAfterDays: 30,
};

export const levels = [
  { name: "Rookie", reps: 0, image: "/levels/rookie.webp" },
  { name: "Lifter", reps: 300, image: "/levels/lifter.webp" },
  { name: "Beast", reps: 1000, image: "/levels/beast.webp" },
  { name: "Titan", reps: 2100, image: "/levels/titan.webp" },
  { name: "Legend", reps: 3600, image: "/levels/legend.webp" },
];
