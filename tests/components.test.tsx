import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import { BurglarDemo } from "@/components/BurglarDemo";
import { HearthScene } from "@/components/HearthScene";
import { InspectProvider, InspectToggle } from "@/components/Inspector";
import { SheetCheck } from "@/components/SheetCheck";
import { media, observers } from "./setup";

let path = "/";
vi.mock("next/navigation", () => ({ usePathname: () => path }));
beforeEach(() => {
  path = "/";
});

const page = (onLink = vi.fn()) => (
  <InspectProvider>
    <InspectToggle />
    <main>
      <h1>Title</h1>
      <a href="#x" onClick={onLink}>
        Link
      </a>
    </main>
  </InspectProvider>
);

it("holds a clicked link without following it, copies the chosen format, then lets go and stops on Escape", async () => {
  const user = userEvent.setup();
  const onLink = vi.fn();
  render(page(onLink));
  await user.click(screen.getByRole("button", { name: "Inspect" }));
  await user.click(screen.getByRole("link"));
  expect(onLink).not.toHaveBeenCalled();
  expect(await navigator.clipboard.readText()).toBe("");

  const panel = within(screen.getByRole("complementary"));
  await user.hover(screen.getByRole("heading"));
  await user.click(panel.getByRole("button", { name: "React" }));
  await user.click(panel.getByRole("button", { name: "Copy" }));
  expect(await navigator.clipboard.readText()).toMatch(/^<a className=/);

  await user.keyboard("{Escape}");
  await user.hover(screen.getByRole("heading"));
  expect(panel.getByText("h1")).toBeTruthy();
  await user.keyboard("{Escape}");
  expect(screen.queryByRole("complementary")).toBeNull();
  expect(document.body.classList.contains("on")).toBe(false);
  await user.click(screen.getByRole("link"));
  expect(onLink).toHaveBeenCalledOnce();
});

it("moves the hold to another element, and lets go when it's clicked again", async () => {
  const user = userEvent.setup();
  render(page());
  await user.click(screen.getByRole("button", { name: "Inspect" }));
  const panel = within(screen.getByRole("complementary"));
  await user.click(screen.getByRole("link"));
  await user.click(screen.getByRole("heading"));
  expect(panel.getByText("h1")).toBeTruthy();
  expect(panel.getByText(/^Held/)).toBeTruthy();
  await user.click(screen.getByRole("heading"));
  expect(panel.queryByText(/^Held/)).toBeNull();
});

it("turns Inspect mode off on a new page", async () => {
  const user = userEvent.setup();
  const { rerender } = render(page());
  await user.click(screen.getByRole("button", { name: "Inspect" }));
  path = "/work/hearthos";
  rerender(page());
  expect(screen.getByRole("button", { name: "Inspect" }).getAttribute("aria-pressed")).toBe("false");
  expect(screen.queryByRole("complementary")).toBeNull();
});

it("says so when the browser blocks copying", async () => {
  const user = userEvent.setup();
  render(<BurglarDemo />);
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));
  await user.click(screen.getByRole("button", { name: "Copy" }));
  expect(await screen.findByRole("button", { name: "Copy blocked" })).toBeTruthy();
});

it("shows the code of the component that was picked", async () => {
  const user = userEvent.setup();
  const { container } = render(<BurglarDemo />);
  await user.click(screen.getByRole("button", { name: "React" }));
  await user.click(screen.getByRole("button", { name: "Badge" }));
  expect(container.querySelector("pre")!.textContent).toContain("Payment received");
});

it("explains the mistake that was picked", async () => {
  const user = userEvent.setup();
  render(<SheetCheck />);
  await user.click(screen.getByRole("button", { name: "Meridan scores" }));
  expect(screen.getByText("Tab can’t be found")).toBeTruthy();
});

it("outlines each mistake as the scan passes, and ends with all of them", () => {
  vi.useFakeTimers();
  const { container } = render(<SheetCheck />);
  const hits = () => container.querySelectorAll("tr.hit").length;
  expect(hits()).toBe(5);
  act(() => observers[0].fire(true));
  expect(hits()).toBe(0);
  act(() => vi.advanceTimersByTime(1000));
  expect(hits()).toBeGreaterThan(0);
  act(() => vi.advanceTimersByTime(2000));
  expect(hits()).toBe(5);
});

it("doesn't scan or autoplay for people who prefer less motion", () => {
  media.matches = true;
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  render(<SheetCheck />);
  expect(observers).toHaveLength(0);
  render(<HearthScene />);
  act(() => observers[0].fire(true));
  expect(play).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Play" })).toBeTruthy();
});

it("trusts the latest change when several arrive at once", () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  render(<HearthScene />);
  play.mockClear();
  act(() => observers[0].fire(false, true));
  expect(play).toHaveBeenCalledOnce();
  pause.mockClear();
  act(() => observers[0].fire(true, false));
  expect(pause).toHaveBeenCalledTimes(5);
});

it("waits for Play when the visitor is saving data", async () => {
  const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockReturnValue();
  vi.stubGlobal("navigator", Object.create(navigator, { connection: { value: { saveData: true } } }));
  const user = userEvent.setup();
  render(<HearthScene />);
  act(() => observers[0].fire(true));
  expect(play).not.toHaveBeenCalled();
  await user.click(screen.getByRole("button", { name: "Play" }));
  expect(play).toHaveBeenCalled();
});
