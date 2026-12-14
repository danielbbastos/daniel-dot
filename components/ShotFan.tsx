"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import DeviceFrame, { type Shot } from "@/components/DeviceFrame";

const INTERVAL_MS = 3500;
/** Under this many pixels of movement a press counts as a tap, not a swipe. */
const TAP_SLOP_PX = 6;
/** A swipe past this fraction of a phone's width moves at least one screen. */
const SWIPE_COMMIT = 0.15;

/**
 * Three phone screens fanned out like a hand of cards. The front one cycles on
 * its own; tapping beside it steps back or forward, and dragging moves the
 * whole fan with the finger before settling on the nearest screen.
 */
export default function ShotFan({ shots }: { shots: Shot[] }) {
  const count = shots.length;
  const [front, setFront] = useState(0);
  const [hovered, setHovered] = useState(false);
  /** Drag distance in phone widths; null when not dragging. */
  const [drag, setDrag] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const start = useRef({ x: 0, moved: false });
  const dragging = drag !== null;

  const step = (by: number) => setFront((i) => (((i + by) % count) + count) % count);

  useEffect(() => {
    if (hovered || dragging) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Keyed on `front`, so the wait restarts after every manual change.
    const id = window.setTimeout(() => setFront((i) => (i + 1) % count), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [front, hovered, dragging, count]);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, moved: false };
    setDrag(0);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragging || !stage.current) return;
    const dx = e.clientX - start.current.x;
    if (Math.abs(dx) > TAP_SLOP_PX) start.current.moved = true;
    setDrag(dx / stage.current.offsetWidth);
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    if (drag === null || !stage.current) return;
    if (start.current.moved) {
      // Dragging right pulls the previous screen in, so the index moves the other way.
      const whole = Math.round(drag);
      step(-(whole !== 0 ? whole : Math.abs(drag) > SWIPE_COMMIT ? Math.sign(drag) : 0));
    } else {
      // The stage is the front phone's box; the side phones overflow it.
      const { left, right } = stage.current.getBoundingClientRect();
      if (e.clientX < left) step(-1);
      else if (e.clientX > right) step(1);
    }
    setDrag(null);
  }

  const position = front - (drag ?? 0);

  return (
    <div
      className="shot-fan"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        ref={stage}
        className={dragging ? "shot-fan-stage dragging" : "shot-fan-stage"}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => setDrag(null)}
      >
        {shots.map((shot, i) => {
          // Signed distance from the front, wrapped into [-count/2, count/2) so the fan loops.
          const offset = ((((i - position) % count) + count + count / 2) % count) - count / 2;
          const depth = Math.abs(offset);
          return (
            <div
              key={shot.alt}
              className="shot-fan-card"
              aria-hidden={Math.round(depth) !== 0}
              style={{
                transform: `translateX(${offset * 18}%) rotate(${offset * 8}deg) scale(${1 - Math.min(depth, 2) * 0.08})`,
                zIndex: Math.round((count - depth) * 10),
                opacity: Math.max(0, Math.min(1, 2 - depth)),
                filter: `brightness(${1 - Math.min(depth, 1) * 0.18})`,
              }}
            >
              <DeviceFrame {...shot} />
            </div>
          );
        })}
      </div>
      <div className="shot-fan-dots" role="tablist" aria-label="Screens">
        {shots.map((shot, i) => (
          <button
            key={shot.alt}
            type="button"
            role="tab"
            aria-selected={i === front}
            aria-label={shot.alt}
            onClick={() => setFront(i)}
          />
        ))}
      </div>
    </div>
  );
}
