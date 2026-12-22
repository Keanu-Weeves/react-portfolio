import { CaseStudy, caseMetadata, Part } from "@/components/CaseStudy";

export const metadata = caseMetadata(
  "platform",
  "Operations platform",
  "Finding the spreadsheet mistakes that made projects vanish from a dashboard, and stopping two saves from colliding.",
);

const LANES = [
  {
    title: "Before",
    steps: [
      ["Ana", "Finds row 12 empty"],
      ["Ben", "Finds row 12 empty"],
      ["Ana", "Writes row 12"],
      ["Ben", "Writes row 12"],
      ["Result", "Ana’s sheet is gone"],
    ],
  },
  {
    title: "With the lease",
    steps: [
      ["Ana", "Takes the lease, finds row 12 empty"],
      ["Ben", "Waits"],
      ["Ana", "Writes row 12, gives the lease back"],
      ["Ben", "Takes the lease, writes row 13"],
      ["Result", "Both sheets are saved"],
    ],
  },
];

function Lanes() {
  return (
    <div className="wide lanes">
      {LANES.map(({ title, steps }) => (
        <div key={title}>
          <h3>{title}</h3>
          <ol>
            {steps.map(([who, what], i) => (
              <li key={i}>
                <b>{who}</b>
                <span>{what}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <CaseStudy
      slug="platform"
      title="When a typo makes a project disappear"
      lead="An operations team ran its projects from shared spreadsheets. A platform read those sheets and drew the dashboards. If someone misspelled a status or hid a tab, the project dropped out and nothing said why."
      part="Spreadsheet checks, performance pages, time tracker fixes"
      stack="TypeScript, Next.js, React, Postgres, Google Sheets API"
      status="In use. Private, so the examples here are redrawn."
    >
      <Part title="Make silence impossible">
        <p>
          The worst failures were the quiet ones. A missing project looks the same as a project with no work. I added a
          health check that goes through every registered sheet and lists what the dashboard would skip, with the reason
          and the row to fix.
        </p>
        <p>
          I also moved the check earlier. The form for adding a sheet now catches the common mistakes before they’re
          saved.
        </p>
      </Part>
      <Part title="Never copy the rule">
        <p>
          The obvious way is to write down what a valid sheet looks like and test against that. But the dashboard
          already had its own idea of valid: which header row counts, whether capitals matter, how far across it reads.
          Two versions of one rule will disagree sooner or later.
        </p>
        <p>
          So the check calls the dashboard’s own reading code. It compares what someone typed with what the dashboard
          made of it, and reports the difference.
        </p>
      </Part>
      <Part title="Two people, one empty row" figure={<Lanes />}>
        <p>
          Adding a sheet means looking for the last used row, then writing below it. When two saves overlapped, both
          found the same row, and one sheet vanished without an error.
        </p>
        <p>
          Google Sheets has no built-in way to prevent that, so I put a short lease in Postgres. One save holds it at a
          time. If the server running it dies, the lease runs out by itself, and a save that loses its lease isn’t
          allowed to write.
        </p>
      </Part>
      <Part title="The bug that came on the 24th">
        <p>
          On the 24th of the month, the time tracker’s daily, weekly and monthly totals turned into all-time totals. A
          date helper was turning hour 24 into hour 0, which was right, and doing the same to day 24, which wasn’t. The
          code then fell back to showing everything.
        </p>
        <p>
          I fixed the helper, then made the fallback raise an error. A wrong total that looks right is worse than a page
          that says it failed.
        </p>
      </Part>
      <Part title="What it added up to">
        <p>
          Sheet problems now show up as a list someone can work through. With the sheets reliable, I could build on
          them: performance pages per person and per project, history across finished work, and exports to CSV and
          Excel.
        </p>
      </Part>
    </CaseStudy>
  );
}
