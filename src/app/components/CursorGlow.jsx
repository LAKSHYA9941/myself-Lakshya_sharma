"use client";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const noopSubscribe = () => () => {};

// Jelly cursor. A soft blob that lags behind the pointer and stretches along
// the direction of movement. It is rendered through a portal as a direct child
// of <body>, so mix-blend-mode: difference blends against the page and is not
// trapped inside a transformed or clipped ancestor.
const BASE = 28 / 128;

const MODES = {
  default: { grow: 1, label: "" },
  link: { grow: 1.8, label: "" },
  view: { grow: 3.2, label: "VIEW" },
  open: { grow: 3.2, label: "OPEN" },
  none: { grow: 0, label: "" },
};

function enable(blob, label) {
  const root = document.documentElement;
  root.classList.add("has-gelly-cursor");

  const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  const target = { x: pos.x, y: pos.y };
  let angle = 0;
  let sx = 1;
  let sy = 1;
  let grow = 1;
  let growT = 1;
  let mode = "default";
  let labelText = "";
  let visible = false;
  let raf = 0;

  const setLabel = (text) => {
    if (text === labelText) return;
    labelText = text;
    label.textContent = text;
  };

  const setMode = (next) => {
    if (next === mode) return;
    const config = MODES[next] || MODES.default;
    mode = next;
    growT = config.grow;
    setLabel(config.label);
    label.style.opacity = config.label && visible ? "1" : "0";
  };

  // Event delegation: read the nearest data-cursor value under the pointer.
  const modeFor = (node) => {
    if (!(node instanceof Element)) return "default";
    const tagged = node.closest("[data-cursor]");
    if (tagged) {
      const value = tagged.getAttribute("data-cursor");
      if (value === "none") return "none";
      if (value && MODES[value]) return value;
    }
    if (node.closest("a, button, [role='button']")) return "link";
    return "default";
  };

  const show = () => {
    if (visible) return;
    visible = true;
    blob.style.opacity = "1";
    if (labelText) label.style.opacity = "1";
  };

  const hide = () => {
    visible = false;
    blob.style.opacity = "0";
    label.style.opacity = "0";
  };

  const onMove = (event) => {
    if (event.pointerType === "touch") return;
    target.x = event.clientX;
    target.y = event.clientY;
    if (!visible) {
      // Start at the pointer on the first move.
      pos.x = target.x;
      pos.y = target.y;
    }
    show();
    setMode(modeFor(event.target));
  };

  const onOver = (event) => {
    setMode(modeFor(event.target));
  };

  const onOut = (event) => {
    setMode(modeFor(event.relatedTarget));
  };

  const onWindowBlur = () => hide();

  // One animation frame loop. Only transform is written to the DOM.
  const tick = () => {
    const dx = target.x - pos.x;
    const dy = target.y - pos.y;
    pos.x += dx * 0.18;
    pos.y += dy * 0.18;
    const speed = Math.hypot(dx, dy);
    const stretch = Math.min(speed / 120, 0.7);
    if (speed > 0.5) angle = Math.atan2(dy, dx);
    sx += (1 + stretch - sx) * 0.2;
    sy += (1 - stretch * 0.5 - sy) * 0.2;
    grow += (growT - grow) * 0.2;

    blob.style.transform =
      `translate3d(${pos.x}px,${pos.y}px,0) translate(-50%,-50%) ` +
      `rotate(${angle}rad) scale(${BASE * sx * grow},${BASE * sy * grow})`;
    label.style.transform = `translate3d(${pos.x}px,${pos.y}px,0) translate(-50%,-50%)`;
    raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("mouseover", onOver, { passive: true });
  document.addEventListener("mouseout", onOut, { passive: true });
  document.addEventListener("pointerleave", hide, { passive: true });
  window.addEventListener("blur", onWindowBlur);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("mouseover", onOver);
    document.removeEventListener("mouseout", onOut);
    document.removeEventListener("pointerleave", hide);
    window.removeEventListener("blur", onWindowBlur);
    root.classList.remove("has-gelly-cursor");
    blob.style.opacity = "0";
    blob.style.transform = "";
    label.style.opacity = "0";
    label.style.transform = "";
    label.textContent = "";
  };
}

export default function CursorGlow() {
  // False on the server and during hydration, true after; avoids a portal
  // mismatch without setting state in an effect.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  const blobRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (!mounted) return undefined;
    const blob = blobRef.current;
    const label = labelRef.current;
    if (!blob || !label) return undefined;

    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup = null;

    const stop = () => {
      if (cleanup) {
        cleanup();
        cleanup = null;
      }
    };

    const sync = () => {
      if (fine.matches && !reduce.matches) {
        if (!cleanup) cleanup = enable(blob, label);
      } else {
        stop();
      }
    };

    sync();
    fine.addEventListener("change", sync);
    reduce.addEventListener("change", sync);

    return () => {
      stop();
      fine.removeEventListener("change", sync);
      reduce.removeEventListener("change", sync);
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <>
      <div
        ref={blobRef}
        className="gelly-blob"
        data-gelly-cursor
        aria-hidden="true"
      />
      <div
        ref={labelRef}
        className="gelly-label"
        data-gelly-cursor
        aria-hidden="true"
      />
    </>,
    document.body
  );
}
