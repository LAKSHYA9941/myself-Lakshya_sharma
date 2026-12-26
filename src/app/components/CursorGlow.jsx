"use client";
import { useEffect } from "react";
import gsap from "gsap";

// Refined from the original CursorGlow. The trailing blob (quickTo 0.14s
// power2.out) and the squash and stretch loop use the original constants.
// Sizes now change with transform scale and the label fades with opacity.
const MODES = {
  default: { scale: 1, label: "" },
  link: { scale: 1.6, label: "" },
  view: { scale: 4.4, label: "VIEW" },
  open: { scale: 4.4, label: "OPEN" },
  drag: { scale: 4.4, label: "DRAG" },
  dot: { scale: 0.5, label: "" },
};

export default function CursorGlow() {
  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Touch devices and reduced motion keep the native cursor and mount nothing.
    if (!finePointer || reduceMotion) return undefined;

    // Clean up any stale cursor elements from prior mounts/HMR
    document
      .querySelectorAll(
        ".gelly-cursor-wrapper, .gelly-cursor-tag, .gelly-cursor-text"
      )
      .forEach((el) => el.remove());

    // 1. Inject cursor DOM nodes at root body
    const wrapper = document.createElement("div");
    wrapper.className = "gelly-cursor-wrapper";
    wrapper.setAttribute("aria-hidden", "true");

    const inner = document.createElement("div");
    inner.className = "gelly-cursor-inner";

    const blob = document.createElement("div");
    blob.className = "gelly-cursor-blob";

    inner.appendChild(blob);
    wrapper.appendChild(inner);

    // The label sits outside the blend group so its solid white plate keeps
    // the word readable over any content under the inverted blob.
    const tag = document.createElement("div");
    tag.className = "gelly-cursor-tag";
    tag.setAttribute("aria-hidden", "true");

    const plate = document.createElement("span");
    plate.className = "gelly-cursor-tag-plate";

    tag.appendChild(plate);
    document.body.appendChild(wrapper);
    document.body.appendChild(tag);

    const root = document.documentElement;
    root.classList.add("has-gelly-cursor");

    // Off-screen initial position
    gsap.set(wrapper, { x: -100, y: -100, opacity: 0 });
    gsap.set(tag, { x: -100, y: -100, opacity: 0 });

    // 2. High-performance quickTo coordinate tracking
    const xTo = gsap.quickTo(wrapper, "x", {
      duration: 0.14,
      ease: "power2.out",
    });
    const yTo = gsap.quickTo(wrapper, "y", {
      duration: 0.14,
      ease: "power2.out",
    });
    const tagXTo = gsap.quickTo(tag, "x", {
      duration: 0.14,
      ease: "power2.out",
    });
    const tagYTo = gsap.quickTo(tag, "y", {
      duration: 0.14,
      ease: "power2.out",
    });

    let mouseX = -100;
    let mouseY = -100;
    let prevX = -100;
    let prevY = -100;
    let lastEventX = -100;
    let lastEventY = -100;
    let isVisible = false;
    let activeMode = "default";
    let isResting = true;
    let rafId = 0;

    // 3. Monochrome context states. Only transform and opacity animate.
    const applyMode = (nextMode) => {
      if (nextMode === activeMode) return;
      activeMode = nextMode;
      const config = MODES[nextMode] || MODES.default;

      wrapper.dataset.cursorMode = nextMode;
      plate.textContent = config.label;

      gsap.to(blob, {
        scale: config.scale,
        duration: 0.25,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.to(tag, {
        opacity: config.label ? 1 : 0,
        duration: 0.2,
        ease: "power2.out",
        overwrite: "auto",
      });
    };

    const modeFromTarget = (target) => {
      if (!(target instanceof Element)) return "default";

      const tagged = target.closest("[data-cursor]");
      if (tagged) {
        const value = tagged.getAttribute("data-cursor");
        if (value && MODES[value]) return value;
      }

      if (target.closest("iframe")) return "dot";
      if (target.closest('[draggable="true"]')) return "drag";
      if (target.closest("a, button, [role='button'], .contact-giant")) {
        return "link";
      }
      return "default";
    };

    // Chrome does not send pointer events from a cross-origin iframe to the
    // page. Detect an entry into the frame from the last known move direction.
    const isHeadingIntoIframe = (x, y, dx, dy) => {
      const frames = document.querySelectorAll("iframe");
      for (let i = 0; i < frames.length; i += 1) {
        const rect = frames[i].getBoundingClientRect();
        if (!rect.width || !rect.height) continue;
        if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
          return true;
        }
        const aheadX = x + dx * 2;
        const aheadY = y + dy * 2;
        if (
          aheadX >= rect.left &&
          aheadX <= rect.right &&
          aheadY >= rect.top &&
          aheadY <= rect.bottom
        ) {
          return true;
        }
      }
      return false;
    };

    const handlePointerMove = (e) => {
      if (e.pointerType === "touch") return;

      const eventDx = e.clientX - lastEventX;
      const eventDy = e.clientY - lastEventY;
      lastEventX = e.clientX;
      lastEventY = e.clientY;

      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        gsap.to(wrapper, { opacity: 1, duration: 0.2 });
        if (MODES[activeMode]?.label) {
          gsap.to(tag, { opacity: 1, duration: 0.2 });
        }
      }

      xTo(mouseX);
      yTo(mouseY);
      tagXTo(mouseX);
      tagYTo(mouseY);

      const nextMode = isHeadingIntoIframe(mouseX, mouseY, eventDx, eventDy)
        ? "dot"
        : modeFromTarget(e.target);
      applyMode(nextMode);
    };

    const handleMouseOver = (event) => {
      const target = event.target;
      if (target instanceof Element && target.tagName === "IFRAME") {
        applyMode("dot");
      }
    };

    const handleMouseOut = (event) => {
      const target = event.target;
      if (target instanceof Element && target.tagName === "IFRAME") {
        applyMode("default");
      }
    };

    const handlePointerLeave = () => {
      isVisible = false;
      gsap.to(wrapper, { opacity: 0, duration: 0.2 });
      gsap.to(tag, { opacity: 0, duration: 0.2 });
    };

    // 4. Smooth Gelly Velocity Stretch physics loop on requestAnimationFrame.
    // Original constants: vel cap 0.45, scaleX 1 + vel * 0.6, scaleY 1 - vel * 0.25.
    const updatePhysics = () => {
      if (!isVisible) return;

      const dx = mouseX - prevX;
      const dy = mouseY - prevY;
      const speed = Math.hypot(dx, dy);

      if (speed > 0.1) {
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        const vel = Math.min(speed * 0.03, 0.45);
        const scaleX = 1 + vel * 0.6;
        const scaleY = 1 - vel * 0.25;

        gsap.to(inner, {
          rotation: angle,
          scaleX,
          scaleY,
          duration: 0.12,
          ease: "power2.out",
          overwrite: "auto",
        });
        isResting = false;
      } else if (!isResting) {
        gsap.to(inner, {
          rotation: 0,
          scaleX: 1,
          scaleY: 1,
          duration: 0.2,
          ease: "power3.out",
          overwrite: "auto",
        });
        isResting = true;
      }

      prevX = mouseX;
      prevY = mouseY;
    };

    const frame = () => {
      updatePhysics();
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    document.addEventListener("mouseover", handleMouseOver, true);
    document.addEventListener("mouseout", handleMouseOut, true);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("mouseover", handleMouseOver, true);
      document.removeEventListener("mouseout", handleMouseOut, true);
      gsap.killTweensOf([wrapper, tag, inner, blob, plate]);
      root.classList.remove("has-gelly-cursor");
      wrapper.remove();
      tag.remove();
    };
  }, []);

  return null;
}
