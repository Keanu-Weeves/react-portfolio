import Image from "next/image";
import { CaseStudy, caseMetadata, Part } from "@/components/CaseStudy";

export const metadata = caseMetadata(
  "hearthos",
  "HearthOS",
  "A family display for the kitchen wall, built with React, Supabase and Google Calendar.",
);

const SIZES = [
  { label: "First two clips, original", mb: 142 },
  { label: "All five clips, now", mb: 9.7 },
];

function Sizes() {
  return (
    <div className="wide bars">
      {SIZES.map(({ label, mb }, i) => (
        <div key={label} className={i ? "now" : undefined}>
          <p>
            <span>{label}</span>
            <b>{mb} MB</b>
          </p>
          <i style={{ width: `${(100 * mb) / SIZES[0].mb}%` }} />
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <CaseStudy
      slug="hearthos"
      title="HearthOS puts a family’s day on the wall"
      lead="I wanted a shared kitchen screen that anyone could read while walking past. Ready-made ones exist. I built ours so I could decide how it looks and where the data lives."
      part="Design, logo and code"
      stack="React, Vite, Supabase, Google Calendar, Open-Meteo, Framer Motion"
      status="Works, still being finished"
    >
      <div className="pic">
        <Image
          src="/media/evening.webp"
          width={1120}
          height={630}
          preload
          alt="The evening background: a living room with a lit fireplace and rain outside the windows"
        />
      </div>
      <Part title="Start from across the room">
        <p>
          A phone app assumes you’re holding it. A wall screen gets a glance from someone carrying groceries. So the
          first screen has the time, the weather and the next few events, over slow video that follows the day from
          morning to night.
        </p>
        <p>
          Everything else sits one swipe to either side: tasks, meals and groceries on the left, the full calendar on
          the right.
        </p>
      </Part>
      <Part title="Keep Google Calendar in charge">
        <p>
          The events already live in Google Calendar, and a second copy would soon go stale. HearthOS reads the real one
          and writes new events straight back to it. Supabase holds only what Google has no place for, such as chores,
          meals and the grocery list.
        </p>
        <p>
          Events are matched to people by the name in the title, so “Dentist, Sam” takes Sam’s color with no extra
          setup.
        </p>
      </Part>
      <Part title="The videos that wouldn’t ship" figure={<Sizes />}>
        <p>
          The backgrounds nearly sank it. My first two clips came to 142 MB. I tried Git Large File Storage, then moved
          them to a storage bucket, which ran through its free limit.
        </p>
        <p>
          I was solving the wrong problem. The files didn’t need a better home, they needed to be smaller. All five
          backgrounds are now re-encoded at 1080p and ship with the app.
        </p>
      </Part>
      <Part title="What’s next">
        <p>
          The food recall screen is still a mock-up, and I want a demo mode so people can try HearthOS without signing
          in.
        </p>
        <p>
          <a href="https://github.com/Keanu-Weeves/skylight-dashboard">See the code on GitHub</a>
        </p>
      </Part>
    </CaseStudy>
  );
}
