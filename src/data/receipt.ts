// Settings for the receipt home page.
// All the wording still comes from site.ts; this file only holds what the receipt adds.

/** The figure in the price column, by project title. A project that isn't listed shows its year. */
export const prices: Record<string, string> = {
  "Tactile ORCA hand": "17 joints",
  "Language-driven manipulation on a low-cost robot arm": "5+1 DoF",
  "ECHO": "1st place",
  "glzer: simulating how ceramic glazes melt": "112k points",
  "Body Notebook": "36 topics",
  "Forms: a CT scan for pottery, using just a camera": "1 camera",
  "Offshore rig inspection": "93%",
  "Helmholtz resonators for noise control": "Quieter",
  "Structural design coursework": "2.11 kN",
  "The Cat Cycle": "1 app",
  "Harmonograph": "3 axes",
  "Houseplant self-irrigation system": "A*",
};

/** Projects whose side slip is a photo-booth strip: three or four frames each. The rest show their main picture. */
export const photoBooth: Record<string, string[]> = {
  "ECHO": ["/projects/echo.jpg", "/awards/edux-demo.jpg", "/awards/edux-trophy.jpg", "/awards/edux-team.jpg"],
  "The Cat Cycle": ["/projects/cat-cycle-3.jpg", "/projects/cat-cycle-1.jpg", "/projects/cat-cycle-2.jpg", "/projects/cat-cycle-4.jpg"],
  "Harmonograph": ["/projects/harmonograph.jpg", "/gallery/g39.jpg", "/awards/golden-spanner.jpg"],
  "Houseplant self-irrigation system": ["/projects/irrigation.jpg", "/projects/irrigation-wiring.jpg", "/projects/irrigation-oled.jpg"],
};

/** Gallery photos printed on the receipt. After changing these, run `npm run prints`. */
export const receiptPhotos = [
  "/gallery/g52.jpg",
  "/gallery/g56.jpg",
  "/gallery/g54.jpg",
  "/gallery/g36.jpg",
  "/gallery/g48.jpg",
  "/gallery/g29.jpg",
];

/** Where the black-dot print of a photo lives. */
export const printPath = (src: string) =>
  "/receipt/" + src.slice(1).replace(/\//g, "-").replace(/\.\w+$/, ".png");

/** The small square print beside a project's name on phones. */
export const thumbPath = (src: string) => printPath(src).replace(/\.png$/, "-thumb.png");

/** The still image for a photo or video path. */
export const stillPath = (src: string) => src.replace(/\.mp4$/, ".jpg");
