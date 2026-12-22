import { StyleCount } from "@/components/BurglarDemo";
import { CaseStudy, caseMetadata, Part } from "@/components/CaseStudy";

export const metadata = caseMetadata(
  "divburglar",
  "DivBurglar",
  "A Chrome extension that turns any element on a page into Tailwind, React or CSS.",
);

export default function Page() {
  return (
    <CaseStudy
      slug="divburglar"
      title="DivBurglar turns a click into a component"
      lead="Reusing a button or card you like usually means digging through browser tools and retyping its styles by hand. DivBurglar does it in one click, in a format you can paste into a project."
      part="Everything"
      stack="JavaScript, React, Vite, Chrome Manifest V3"
      status="In development, not in the Chrome Web Store yet"
    >
      <Part title="Most of the answer is noise" figure={<StyleCount />}>
        <p>
          Ask a browser how an element is styled and it lists every property it knows, set or not. Pasting that into a
          project is useless.
        </p>
        <p>
          DivBurglar makes a blank element of the same type, reads its defaults, and keeps only the values that differ.
          This is that comparison, run in your browser on the blue button from the demo.
        </p>
      </Part>
      <Part title="Live inside someone else’s page">
        <p>
          The overlay has to appear on any website without inheriting its styles. It sits in a Shadow DOM, which keeps
          the two apart, and its own styles are written inline because strict sites block added stylesheets.
        </p>
        <p>
          Strict sites can also block the hidden frame used to read defaults. The extension notices and measures in the
          page instead, which is less exact but still works.
        </p>
      </Part>
      <Part title="One capture, five formats">
        <p>
          A click saves the element and its children as a simple tree. Each format is a separate function that walks
          that tree: HTML with Tailwind, React with Tailwind, React with inline styles, Framer Motion, and plain CSS.
          Adding another format doesn’t touch the capture code.
        </p>
        <p>
          Layout styles become plain Tailwind classes, such as flex. Sizes and colors keep their exact values, such as
          p-[13px], so nothing gets rounded.
        </p>
      </Part>
      <Part title="The bug that was a typo">
        <p>
          For a while the results window refused to open after a click. I rewired the messaging more than once before
          finding a misspelled name. The commit message ends with :’)
        </p>
      </Part>
      <Part title="What’s next">
        <p>
          Capturing hover and focus styles, and building a Tailwind theme from a whole page. DivBurglar is for learning
          and for reusing your own work, so copy other people’s designs with their permission.
        </p>
        <p>
          <a href="https://github.com/Keanu-Weeves/DivBurglar">See the code on GitHub</a>
        </p>
      </Part>
    </CaseStudy>
  );
}
