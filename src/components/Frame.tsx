import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

const PHONE = 390;
const TABLET = 820;
const LAPTOP = 1280;

interface FrameProps {
  /** What the frame shows, for people using a screen reader. */
  label: string;
  /** Height of the page inside the frame, in its own pixels. */
  phoneHeight: number;
  laptopHeight: number;
  className?: string;
  /** Fill whatever room the stylesheet gives on wide screens instead of using laptopHeight. */
  fluid?: boolean;
  /** Width to move to when this value changes. */
  openAt?: "fit";
  children: ReactNode;
}

const ease = (t: number) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

/**
 * A browser window that can be pulled down to the width of a phone.
 * On screens too small for a laptop-sized page, the page is scaled to fit.
 */
const Frame = ({ label, phoneHeight, laptopHeight, className = "", fluid = false, openAt, children }: FrameProps) => {
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const run = useRef(0);
  const [width, setWidth] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const current = useRef(0);

  const room = () => stage.current?.clientWidth ?? LAPTOP;
  const widest = useCallback(() => (room() >= 900 ? room() : LAPTOP), []);
  const narrowest = useCallback(() => Math.min(PHONE, room()), []);

  /** Draw the frame at a given page width without going through React. */
  const draw = useCallback(
    (next: number) => {
      const box = frame.current;
      const page = view.current;
      if (!box || !page) return;
      const min = narrowest();
      const max = widest();
      const w = Math.min(max, Math.max(min, next));
      const p = (w - min) / (max - min);
      const scale = Math.min(1, room() / w);
      const fullHeight = fluid && room() >= 900 ? stage.current!.clientHeight : laptopHeight;
      const h = fluid && room() >= 900 ? fullHeight : phoneHeight + (fullHeight - phoneHeight) * p;

      box.style.animation = "none";
      box.style.setProperty("--p", String(p));
      box.style.width = `${w * scale}px`;
      box.style.height = `${h * scale}px`;
      page.style.width = `${w}px`;
      page.style.height = `${h}px`;
      page.style.transform = scale < 1 ? `scale(${scale})` : "";
      current.current = w;
      if (readout.current) readout.current.textContent = `${Math.round(w)} px`;
    },
    [fluid, laptopHeight, narrowest, phoneHeight, widest],
  );

  const moveTo = useCallback(
    (target: number) => {
      cancelAnimationFrame(run.current);
      const from = current.current || frame.current?.offsetWidth || PHONE;
      const end = Math.min(widest(), Math.max(narrowest(), target));
      setWidth(end);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        draw(end);
        return;
      }
      const started = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - started) / 700);
        draw(from + (end - from) * ease(t));
        if (t < 1) run.current = requestAnimationFrame(step);
      };
      run.current = requestAnimationFrame(step);
    },
    [draw, narrowest, widest],
  );

  // Until someone moves it, the stylesheet sizes the frame. A resized window goes back to that.
  useEffect(() => {
    const rest = () => {
      cancelAnimationFrame(run.current);
      for (const el of [frame.current, view.current]) {
        el?.style.removeProperty("width");
        el?.style.removeProperty("height");
        el?.style.removeProperty("transform");
      }
      frame.current?.style.removeProperty("--p");
      current.current = 0;
      const w = room();
      setWidth(w);
      if (readout.current) readout.current.textContent = `${Math.round(w)} px`;
    };
    rest();
    let known = room();
    const watcher = new ResizeObserver(() => {
      if (Math.abs(room() - known) < 2) return;
      known = room();
      rest();
    });
    watcher.observe(stage.current!);
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(run.current);
    };
  }, []);

  useEffect(() => {
    if (openAt === "fit") moveTo(room() >= 900 ? LAPTOP : PHONE);
  }, [openAt, moveTo]);

  const grab = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    cancelAnimationFrame(run.current);
    setDragging(true);
  };
  const pull = (event: PointerEvent<HTMLElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const box = stage.current!.getBoundingClientRect();
    draw(2 * Math.abs(event.clientX - (box.left + box.width / 2)));
  };
  const drop = () => {
    setDragging(false);
    setWidth(current.current || room());
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const now = width ?? room();
    const steps: Record<string, number> = {
      ArrowLeft: now - 80,
      ArrowDown: now - 80,
      ArrowRight: now + 80,
      ArrowUp: now + 80,
      Home: narrowest(),
      End: widest(),
    };
    if (!(event.key in steps)) return;
    event.preventDefault();
    moveTo(steps[event.key]);
  };

  const w = Math.round(width ?? LAPTOP);
  const size = w < 600 ? "phone" : w < 1000 ? "tablet" : "laptop";
  const sizes = [
    { id: "phone", name: "Phone", to: PHONE },
    { id: "tablet", name: "Tablet", to: TABLET },
    { id: "laptop", name: "Laptop", to: LAPTOP * 2 },
  ];

  return (
    <div className={`frame-block ${className}`} data-dragging={dragging || undefined}>
      <div className="stage" ref={stage}>
        <div className="frame" ref={frame}>
          <div className="view" ref={view}>
            <div className="frame-bar" aria-hidden="true">
              <i />
              <i />
              <span ref={readout} />
            </div>
            <div className="frame-page">{children}</div>
          </div>
          <span className="grip grip-left" aria-hidden="true" onPointerDown={grab} onPointerMove={pull} onPointerUp={drop} onPointerCancel={drop} />
          <span
            className="grip grip-right"
            role="slider"
            tabIndex={0}
            aria-label={`Width of ${label}`}
            aria-valuemin={PHONE}
            aria-valuemax={LAPTOP}
            aria-valuenow={Math.min(LAPTOP, Math.max(PHONE, w))}
            aria-valuetext={`${w} pixels, ${size}`}
            onKeyDown={onKeyDown}
            onPointerDown={grab}
            onPointerMove={pull}
            onPointerUp={drop}
            onPointerCancel={drop}
          />
        </div>
      </div>
      <div className="sizes" role="group" aria-label={`Show ${label} at`}>
        {sizes.map((option) => (
          <button key={option.id} type="button" aria-pressed={size === option.id} onClick={() => moveTo(option.to)}>
            {option.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Frame;
