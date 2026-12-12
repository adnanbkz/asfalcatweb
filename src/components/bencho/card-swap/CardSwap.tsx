"use client";

import "./CardSwap.css";
import "../bencho-tokens.css";
import { useEffect, useRef, useState } from "react";

export interface CardSwapItem {
  id: string;
  title: string;
  location: string;
  metric?: string;
  src: string;
}

const STEP_X = 28;
const STEP_Y = 22;
const STEP_Z = 65;

const slot = (k: number) =>
  `translate3d(${k * STEP_X}px, ${-k * STEP_Y}px, ${-k * STEP_Z}px) skewY(4.5deg)`;

export function CardSwap({
  items,
  auto = true,
  every = 4.8,
  width = 370,
  height = 370,
  cardWidth = 248,
  cardHeight = 296,
}: {
  items: CardSwapItem[];
  auto?: boolean;
  every?: number;
  width?: number;
  height?: number;
  cardWidth?: number;
  cardHeight?: number;
}) {
  const [order, setOrder] = useState(items.map((c) => c.id));
  const els = useRef<Record<string, HTMLDivElement | null>>({});
  const st = useRef({
    hover: false,
    drag: null as null | {
      id: string;
      real: boolean;
      pid: number;
      x: number;
      y: number;
      dx: number;
      dy: number;
      t: number;
    },
  });

  const settle = () => {
    for (const el of Object.values(els.current)) {
      if (el) {
        el.style.transition = "";
        el.style.transform = "";
      }
    }
  };

  const swap = () => {
    settle();
    setOrder((o) => (o.length > 1 ? [...o.slice(1), o[0]] : o));
  };

  const unhook = useRef(() => {});
  useEffect(() => () => unhook.current(), []);

  const grab = (e: React.PointerEvent<HTMLDivElement>, id: string, front: boolean) => {
    const s = st.current;
    if (s.drag && e.nativeEvent.isTrusted && !s.drag.real) {
      unhook.current();
      s.drag = null;
      settle();
    }
    if (!front || s.drag || e.button !== 0) return;
    const el = e.currentTarget;
    s.drag = {
      id,
      real: e.nativeEvent.isTrusted,
      pid: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      dx: 0,
      dy: 0,
      t: performance.now(),
    };
    el.style.transition = "none";
    const rub = (d: number) => 160 * Math.tanh(d / 160);
    const mine = (ev: PointerEvent) =>
      !!s.drag && ev.pointerId === s.drag.pid && ev.isTrusted === s.drag.real;

    const mv = (ev: PointerEvent) => {
      if (!mine(ev) || !s.drag) return;
      const d = s.drag;
      d.dx = ev.clientX - d.x;
      d.dy = ev.clientY - d.y;
      const x = rub(d.dx);
      const y = rub(d.dy);
      el.style.transform = `${slot(0)} translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(x * 0.05).toFixed(2)}deg)`;
    };

    const up = (ev: PointerEvent) => {
      if (!mine(ev) || !s.drag) return;
      const d = s.drag;
      s.drag = null;
      unhook.current();
      const far = Math.hypot(d.dx, d.dy);
      const quick = far / Math.max(1, performance.now() - d.t) > 0.6;
      if (ev.type !== "pointercancel" && (far < 6 || far > 64 || (quick && far > 22))) {
        swap();
        return;
      }
      settle();
    };

    window.addEventListener("pointermove", mv);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    unhook.current = () => {
      window.removeEventListener("pointermove", mv);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      unhook.current = () => {};
    };
  };

  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      if (!st.current.hover && !st.current.drag && !document.hidden) swap();
    }, Math.max(2, every) * 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto, every, order]);

  const frontIndex = items.findIndex((i) => i.id === order[0]);

  return (
    <div
      className="csw"
      style={{ width, height }}
      onPointerEnter={() => {
        st.current.hover = true;
      }}
      onPointerLeave={() => {
        st.current.hover = false;
      }}
    >
      <div className="csw-stage" style={{ width: cardWidth, height: cardHeight }}>
        {items.map((c) => {
          const k = order.indexOf(c.id);
          const front = k === 0;
          return (
            <div
              key={c.id}
              ref={(el) => {
                els.current[c.id] = el;
              }}
              className="csw-card"
              data-front={front || undefined}
              style={{
                zIndex: items.length - k,
                ["--t" as string]: slot(k),
              }}
              onPointerDown={(e) => grab(e, c.id, front)}
            >
              <img className="csw-photo" src={c.src} alt={c.title} draggable={false} />
              <div className="csw-scrim" aria-hidden="true" />
              {c.metric && <div className="csw-metric">{c.metric}</div>}
              <div className="csw-meta">
                <span className="csw-loc">{c.location}</span>
                <span className="csw-title">{c.title}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Discrete index pips */}
      <div className="csw-dots" aria-hidden="true">
        {items.map((item, idx) => (
          <span key={item.id} className={idx === frontIndex ? "csw-dot is-active" : "csw-dot"} />
        ))}
      </div>
    </div>
  );
}
