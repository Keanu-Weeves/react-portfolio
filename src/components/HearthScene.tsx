"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { clock, progressFor, sceneAt, STAGES, upcoming } from "@/lib/day";
import { REDUCED, useMedia, useSaveData } from "@/lib/useMedia";

/** HearthOS on a full screen. Scrolling through it moves the day from morning to night. */
export function HearthScene() {
  const section = useRef<HTMLElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [{ stage, minute }, setScene] = useState(() => sceneAt(0));
  const [near, setNear] = useState(false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const reduced = useMedia(REDUCED);
  const saveData = useSaveData();
  const paused = choice ?? (reduced || saveData);

  useEffect(() => {
    const el = section.current!;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const next = sceneAt(-top / (height - innerHeight));
      setScene((was) => (was.stage === next.stage && was.minute === next.minute ? was : next));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(update);
    };
    queue();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    const seen = new IntersectionObserver(
      // Several changes can arrive at once, oldest first. Only the last is still true.
      (changes) => setNear(changes[changes.length - 1].isIntersecting),
      { rootMargin: "30% 0px" },
    );
    seen.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      seen.disconnect();
    };
  }, []);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === stage && near && !paused)
        v.play().catch(() => {}); // The poster stays if playback is refused.
      else v.pause();
      if (i === stage + 1 && near && !paused) v.preload = "auto";
    });
  }, [stage, near, paused]);

  const jump = (to: number) => {
    const { top, height } = section.current!.getBoundingClientRect();
    scrollTo({
      top: top + scrollY + progressFor(to) * (height - innerHeight) + 1,
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const now = clock(minute);
  const sky = STAGES[stage];
  return (
    <section className="cal" id="hearthos" aria-label="HearthOS" ref={section}>
      <div className="scene">
        {STAGES.map((s, i) => (
          <video
            key={s.file}
            ref={(v) => {
              videos.current[i] = v;
            }}
            className={i === stage ? "now" : undefined}
            src={`/media/${s.file}.mp4`}
            // Stills load as they come up, since a browser fetches every poster it is given.
            poster={Math.abs(i - stage) <= 1 ? `/media/${s.file}.webp` : undefined}
            style={{ objectPosition: s.focus }}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            tabIndex={-1}
          />
        ))}
        <div className={stage ? "lay open" : "lay open now"}>
          <Image src="/media/hearthos-logo.svg" width={512} height={512} alt="HearthOS logo" unoptimized />
          <h2>HearthOS</h2>
          <p>
            The operating system for your family. I built it for ours: a kitchen display that shows the day at a glance,
            holds everyone’s tasks and saves new events to Google Calendar.
          </p>
        </div>
        <div className={stage ? "lay glance now" : "lay glance"}>
          <div>
            <p>Thursday</p>
            <time>
              {now.time}
              <small>{now.half}</small>
            </time>
          </div>
          <div className="wx">
            <b>{"temp" in sky && sky.temp}</b>
            <p>{"sky" in sky && sky.sky}</p>
          </div>
          <ul className="next">
            {upcoming(minute).map((e) => (
              <li key={e.at}>
                <span>
                  {e.time}
                  {e.tomorrow && (
                    <>
                      <br />
                      Friday
                    </>
                  )}
                </span>
                <span>{e.title}</span>
              </li>
            ))}
          </ul>
          <p className="greet">Good {sky.name.toLowerCase()}, Rivera family</p>
        </div>
        <div className="bar">
          {STAGES.map((s, i) => (
            <button type="button" key={s.name} aria-pressed={i === stage} onClick={() => jump(i)}>
              {s.name}
            </button>
          ))}
          <button type="button" className="pause" onClick={() => setChoice(!paused)}>
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </section>
  );
}
