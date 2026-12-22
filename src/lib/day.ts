/** The sample day behind the HearthOS scene. Times are minutes after midnight on Thursday. */
export const STAGES = [
  { name: "Hearth", file: "hearth", focus: "50%" },
  { name: "Morning", file: "morning", focus: "76%", at: 420, temp: "58°", sky: "Clear, high of 74°" },
  { name: "Afternoon", file: "afternoon", focus: "48%", at: 840, temp: "74°", sky: "Light wind" },
  { name: "Evening", file: "evening", focus: "80%", at: 1110, temp: "63°", sky: "Rain until late" },
  { name: "Night", file: "night", focus: "50%", at: 1320, temp: "55°", sky: "Clear, low of 49°" },
] as const;

const EVENTS: [number, string][] = [
  [495, "Drop-off, Mia"],
  [750, "Dentist, Sam"],
  [910, "Pickup, Mia"],
  [990, "Swimming, Leo"],
  [1080, "Taco night"],
  [1170, "Bath, Leo"],
  [1215, "Bins out, Sam"],
  [1860, "Early run, Ana"],
  [1935, "Drop-off, Mia"],
  [2460, "Vet, Biscuit"],
];

const DAY = 1440;
const START = 360;
const END = 1410;
/** Share of the scroll spent on the opening screen before the day begins. */
const INTRO = 0.16;

/** Where the scene is after scrolling `progress` (0 to 1) of the way through it. */
export function sceneAt(progress: number): { stage: number; minute: number } {
  const p = Math.min(1, Math.max(0, progress || 0));
  const minute = Math.round(START + (END - START) * (Math.max(0, p - INTRO) / (1 - INTRO)));
  // The hours match the app's own: afternoon at 12, evening at 5, night at 9.
  const stage = p < INTRO ? 0 : minute < 720 ? 1 : minute < 1020 ? 2 : minute < 1260 ? 3 : 4;
  return { stage, minute };
}

/** How far to scroll, from 0 to 1, to land on a stage. */
export function progressFor(stage: number): number {
  const s = STAGES[stage];
  return s && "at" in s ? INTRO + ((1 - INTRO) * (s.at - START)) / (END - START) : 0;
}

export function clock(minute: number) {
  const m = minute % DAY;
  const h = Math.floor(m / 60);
  return { time: `${h % 12 || 12}:${String(m % 60).padStart(2, "0")}`, half: m < 720 ? "am" : "pm" };
}

export function upcoming(minute: number, count = 3) {
  return EVENTS.filter(([at]) => at >= minute)
    .slice(0, count)
    .map(([at, title]) => ({ at, title, time: clock(at).time, tomorrow: at >= DAY }));
}
