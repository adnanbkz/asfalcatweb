"use client";

import "./Compare.css";
import "../bencho-tokens.css";
import { useEffect, useRef, useState } from "react";

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function Compare({
  labels = true,
  corner = 4,
  before,
  after,
  tags = ["Before", "After"],
  className = "",
  ariaLabel = "Image compare",
}: {
  labels?: boolean;
  corner?: number;
  before: React.ReactNode;
  after: React.ReactNode;
  tags?: [string, string];
  className?: string;
  ariaLabel?: string;
}) {
  const [p, setP] = useState(0.5);
  const [bend, setBend] = useState(0);
  const [dims, setDims] = useState<{ w: number; h: number } | null>(null);
  const cur = useRef(0.5);
  const target = useRef<number | null>(null);
  const ends = useRef({ x: 0.5, v: 0 });
  const raf = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ v: number; t: number; last: number } | null>(null);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setDims({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const loop = () => {
    if (raf.current) return;
    let prev = performance.now();
    const step = (t: number) => {
      const dt = Math.min(0.033, (t - prev) / 1000);
      prev = t;
      if (target.current !== null) {
        cur.current += (target.current - cur.current) * (1 - Math.pow(0.0004, dt));
        if (Math.abs(target.current - cur.current) < 0.0005) {
          cur.current = target.current;
          target.current = null;
        }
      }
      const e = ends.current;
      e.v += ((cur.current - e.x) * 620 - e.v * 44) * dt;
      e.x += e.v * dt;
      setP(cur.current);
      const curW = box.current?.getBoundingClientRect().width || dims?.w || 640;
      setBend(clamp((cur.current - e.x) * curW * 0.42, -12, 12));
      const still =
        target.current === null &&
        Math.abs(cur.current - e.x) < 0.0006 &&
        Math.abs(e.v) < 0.002;
      if (still) {
        e.x = cur.current;
        e.v = 0;
        setBend(0);
        raf.current = 0;
        return;
      }
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  const glide = (to: number) => {
    target.current = to;
    loop();
  };
  const place = (v: number) => {
    target.current = null;
    cur.current = v;
    setP(v);
    loop();
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const at = (cx: number) => {
    const r = box.current!.getBoundingClientRect();
    return clamp((cx - r.left) / r.width, 0, 1);
  };

  const r = clamp(corner, 0, 28);
  const w = dims?.w ?? 0;
  const h = dims?.h ?? 0;
  const x = dims ? p * w : 0;
  const top = x - bend;
  const curve = dims
    ? `M ${top.toFixed(2)} 0 Q ${(x + bend).toFixed(2)} ${h / 2} ${top.toFixed(2)} ${h}`
    : "";
  const cut = dims
    ? `path("M 0 0 L ${top.toFixed(2)} 0 Q ${(x + bend).toFixed(2)} ${h / 2} ${top.toFixed(2)} ${h} L 0 ${h} Z")`
    : `inset(0 ${((1 - p) * 100).toFixed(2)}% 0 0)`;

  return (
    <div
      ref={box}
      className={`cmp ${className}`}
      data-held={held || undefined}
      role="slider"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(p * 100)}
      style={{ borderRadius: r, "--p": p } as React.CSSProperties}
      onPointerDown={(e) => {
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
        const v = at(e.clientX);
        drag.current = { v: 0, t: performance.now(), last: v };
        setHeld(true);
        glide(v);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        const v = at(e.clientX);
        const now = performance.now();
        d.v = (v - d.last) / Math.max(1, now - d.t);
        d.t = now;
        d.last = v;
        place(v);
      }}
      onPointerUp={(e) => {
        const d = drag.current;
        drag.current = null;
        setHeld(false);
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch {
          /* ignore */
        }
        if (d && Math.abs(d.v) > 0.0025) {
          glide(d.v > 0 ? 0.92 : 0.08);
        }
      }}
      onPointerCancel={() => {
        drag.current = null;
        setHeld(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          glide(clamp((target.current ?? cur.current) - 0.1, 0, 1));
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          glide(clamp((target.current ?? cur.current) + 0.1, 0, 1));
        }
      }}
    >
      <div className="cmp-layer">{after}</div>
      <div className="cmp-before" style={{ clipPath: cut }}>
        <div className="cmp-layer">{before}</div>
      </div>
      {labels && (
        <>
          <span className="cmp-tag" data-off={p < 0.24 || undefined}>
            {tags[0]}
          </span>
          <span className="cmp-tag cmp-right" data-off={p > 0.76 || undefined}>
            {tags[1]}
          </span>
        </>
      )}
      {dims ? (
        <svg className="cmp-line" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
          <path d={curve} />
        </svg>
      ) : (
        <span
          className="pointer-events-none absolute top-0 bottom-0 w-[2.5px] -translate-x-1/2 bg-signal-500 shadow-[0_0_8px_rgba(245,168,20,0.45)]"
          style={{ left: `${(p * 100).toFixed(2)}%` }}
          aria-hidden="true"
        />
      )}
      <span className="cmp-grip" style={{ left: dims ? x : `${(p * 100).toFixed(2)}%` }}>
        <span className="cmp-knob">
          <svg width="16" height="10" viewBox="0 0 16 10" aria-hidden="true">
            <path
              d="M5 1 1 5l4 4M11 1l4 4-4 4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </div>
  );
}
