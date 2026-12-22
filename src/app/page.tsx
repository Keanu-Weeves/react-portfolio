import Link from "next/link";
import { BurglarDemo } from "@/components/BurglarDemo";
import { CopyButton } from "@/components/CopyButton";
import { HearthScene } from "@/components/HearthScene";
import { InspectLink } from "@/components/Inspector";
import { LocalTime } from "@/components/LocalTime";
import { SheetCheck } from "@/components/SheetCheck";
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="edge">
          <LocalTime />
          <div>
            Currently building<b>DivBurglar</b>
          </div>
        </div>
        <div>
          <h1>I build tools people use to get their work done.</h1>
          <div className="sub">
            <p>
              I’m Cody, a full-stack developer who leans frontend. I work mostly in TypeScript, React, Next.js and
              Postgres.
            </p>
            <div className="acts">
              <a className="btn f" href="#hearthos">
                See my work
              </a>
              <InspectLink />
            </div>
          </div>
        </div>
      </section>
      <HearthScene />
      <section className="band">
        <ul className="pts">
          <li className="r">
            <h3>Calm by design</h3>
            <p>
              The time, the weather and what’s next sit over looping video that changes from morning to night. Tasks and
              the full calendar are one tap away.
            </p>
          </li>
          <li className="r">
            <h3>Your calendar stays yours</h3>
            <p>Each household signs in with Google, and events added on the display land in the real calendar.</p>
          </li>
          <li className="r">
            <h3>Weather for planning</h3>
            <p>A seven-day forecast for your location sits alongside the calendar.</p>
          </li>
        </ul>
        <div className="foot">
          <span>React, Vite, Supabase, Google Calendar, Framer Motion. Shown with a made-up family.</span>
          <Link className="btn" href="/work/hearthos">
            Read the case study
          </Link>
          <a href="https://github.com/Keanu-Weeves/skylight-dashboard">Code on GitHub</a>
        </div>
      </section>

      <section className="band" id="platform">
        <div className="top r">
          <h2>Catching spreadsheet mistakes before they break the dashboard</h2>
          <p>
            An operations team runs its projects from shared spreadsheets, and an internal platform turns them into
            dashboards. I built the checks that find bad entries, and the performance pages that depend on them.
          </p>
        </div>
        <SheetCheck />
        <ul className="pts">
          <li className="r">
            <h3>One rule, not two</h3>
            <p>
              The check calls the same code the dashboard uses to read a sheet. A copy of the rule would drift and start
              giving wrong answers.
            </p>
          </li>
          <li className="r">
            <h3>Safe when two people save</h3>
            <p>
              Checking and then writing leaves a gap for someone else’s edit. A lock covers both steps, so neither
              change is lost.
            </p>
          </li>
          <li className="r">
            <h3>History that stays fast</h3>
            <p>
              Scores are copied from the sheets into Postgres, so people can compare projects over time without
              rereading every sheet.
            </p>
          </li>
        </ul>
        <div className="foot">
          <span>TypeScript, Next.js, React, Postgres, Tailwind. Private work, so there’s no live link.</span>
          <Link className="btn" href="/work/platform">
            Read the case study
          </Link>
        </div>
      </section>

      <section className="band" id="divburglar">
        <div className="top r">
          <h2>DivBurglar copies any component on the web</h2>
          <p>
            A Chrome extension I’m building. Click something on a page and it hands you the markup and styles as CSS,
            Tailwind or React. Try the idea here on three small components.
          </p>
        </div>
        <BurglarDemo />
        <ul className="pts">
          <li className="r">
            <h3>Only the styles that matter</h3>
            <p>
              Browsers report hundreds of values per element. The extension compares each one with a blank element’s
              defaults and keeps what changed.
            </p>
          </li>
          <li className="r">
            <h3>Stays out of the page’s way</h3>
            <p>Its overlay lives in a Shadow DOM, so the site’s styles can’t break it and it can’t break the site.</p>
          </li>
          <li className="r">
            <h3>Works on locked-down sites</h3>
            <p>
              Some sites block the hidden frame it uses to read defaults. When that happens, it measures in the page
              instead.
            </p>
          </li>
        </ul>
        <div className="foot">
          <span>JavaScript, React, Vite, Chrome Manifest V3. In development.</span>
          <Link className="btn" href="/work/divburglar">
            Read the case study
          </Link>
          <a href="https://github.com/Keanu-Weeves/DivBurglar">Code on GitHub</a>
        </div>
      </section>

      <section className="band more">
        <article className="r">
          <h2>brAIn-e</h2>
          <p>
            A tutoring app for children, built in React. It asks questions that lead a student toward the answer instead
            of handing it over.
          </p>
          <a className="btn" href="https://brain-e.netlify.app/">
            Visit brAIn-e
          </a>
        </article>
        <article className="r">
          <h2>Student records in Java</h2>
          <p>Earlier work: a JavaFX desktop app for adding, editing and organizing student records.</p>
          <a className="btn" href="https://github.com/Keanu-Weeves/student-management-system-java">
            Code on GitHub
          </a>
        </article>
      </section>

      <section className="band about" id="about">
        <div className="r">
          <h2>Ten years in kitchens, then software</h2>
          <p>
            I cooked professionally from 2015 to 2025. Kitchens teach you to stay calm when everything lands at once, to
            tell people early when something is wrong, and to leave your station ready for the next person.
          </p>
          <p>
            I taught myself frontend development while I was still cooking. I now build full-stack tools and I’m
            finishing a computer science degree at the University of the People.
          </p>
        </div>
        <dl className="r">
          <div>
            <dt>Use most</dt>
            <dd>TypeScript, JavaScript, React, Next.js, HTML, CSS</dd>
          </div>
          <div>
            <dt>Also build with</dt>
            <dd>Node, Express, Postgres, SQL, REST APIs, Python, Java, Vite, Framer Motion</dd>
          </div>
          <div>
            <dt>Can read</dt>
            <dd>C, C++, C#</dd>
          </div>
        </dl>
      </section>

      <section className="band contact" id="contact">
        <h2 className="r">Have something in mind? I’d like to hear about it.</h2>
        <a className="mail" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
        <div className="acts">
          <CopyButton className="btn f" label="Copy email" text={EMAIL} />
          <a className="btn" href={GITHUB}>
            GitHub
          </a>
          <a className="btn" href={LINKEDIN}>
            LinkedIn
          </a>
        </div>
        <footer>Cody Edwards, Georgia, USA</footer>
      </section>
    </main>
  );
}
