import { Fragment, useEffect, useRef } from "react";
import { motionOn } from "@/lib/motion";

interface StretchyProps {
  children: string;
  /** Line breaks after a word, by its position, for the wide or the narrow layout. */
  breaks?: Record<number, "wide" | "narrow">;
}

/**
 * Text whose letters swell under the pointer. The others on the line give up the
 * same amount of width, so the line keeps its length.
 */
const Stretchy = ({ children, breaks = {} }: StretchyProps) => {
  const box = useRef<HTMLSpanElement>(null);
  const words = children.split(" ");

  useEffect(() => {
    const el = box.current;
    const host = el?.parentElement;
    if (!el || !host || !motionOn()) return;

    const letters = [...el.querySelectorAll<HTMLElement>("i")];
    const now = letters.map(() => 1);
    let spots: { x: number; y: number; line: number }[] = [];
    let radius = 1;
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;

    const measure = () => {
      const lines: number[] = [];
      radius = parseFloat(getComputedStyle(host).fontSize) * 1.5;
      spots = letters.map((letter) => {
        const r = letter.getBoundingClientRect();
        const middle = r.top + r.height / 2;
        let line = lines.findIndex((y) => Math.abs(y - middle) < r.height / 2);
        if (line < 0) line = lines.push(middle) - 1;
        return { x: r.left + r.width / 2, y: middle, line };
      });
    };

    const step = () => {
      const want = spots.map(({ x, y }) =>
        pointer ? 1 + 0.9 * Math.exp(-(((x - pointer.x) / radius) ** 2) - ((y - pointer.y) / (radius * 0.8)) ** 2) : 1,
      );
      const sum: number[] = [];
      const count: number[] = [];
      spots.forEach(({ line }, i) => {
        sum[line] = (sum[line] ?? 0) + want[i];
        count[line] = (count[line] ?? 0) + 1;
      });
      let moving = false;
      letters.forEach((letter, i) => {
        const { line } = spots[i];
        const goal = (want[i] * count[line]) / sum[line];
        const next = now[i] + (goal - now[i]) * 0.16;
        if (Math.abs(goal - now[i]) > 0.004) moving = true;
        now[i] = moving ? next : goal;
        letter.style.setProperty("--k", now[i].toFixed(3));
      });
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    const enter = (event: PointerEvent) => {
      measure();
      pointer = { x: event.clientX, y: event.clientY };
      wake();
    };
    const move = (event: PointerEvent) => {
      if (!spots.length) measure();
      pointer = { x: event.clientX, y: event.clientY };
      wake();
    };
    const leave = () => {
      pointer = null;
      if (spots.length) wake();
    };

    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointercancel", leave);
    };
  }, [children]);

  return (
    <>
      <span className="sr-only">{children}</span>
      <span className="stretchy" aria-hidden="true" ref={box}>
        {words.map((word, w) => (
          <Fragment key={w}>
            <span>
              {[...word].map((letter, l) => (
                <i key={l}>{letter}</i>
              ))}
            </span>{" "}
            {breaks[w] && <br className={`when-${breaks[w]}`} />}
          </Fragment>
        ))}
      </span>
    </>
  );
};

export default Stretchy;
