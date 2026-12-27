"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { EASE } from "./Reveal";
import useReducedMotionSafe from "./useReducedMotionSafe";
import { SITE } from "../data/site";

const LINKS = [
  { path: "work", index: "01", label: "Work" },
  { path: "about", index: "02", label: "About" },
  { path: "stack", index: "03", label: "Stack" },
  { path: "contact", index: "04", label: "Contact" },
];

const HEADER_HEIGHT = 57;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState("dark");
  const [hidden, setHidden] = useState(false);
  const buttonRef = useRef(null);
  const reduce = useReducedMotionSafe();
  const pathname = usePathname();

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        buttonRef.current?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  // Header theme follows the section that sits under the header line.
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-theme]")).filter(
      (el) => !el.parentElement?.closest("[data-theme]")
    );
    if (!targets.length) return undefined;

    const rects = new Map();

    const pick = () => {
      let next = null;
      let nextTop = -Infinity;
      rects.forEach((rect, el) => {
        if (!rect) return;
        if (rect.bottom > 0 && rect.top < HEADER_HEIGHT && rect.top > nextTop) {
          nextTop = rect.top;
          next = el;
        }
      });
      if (next) {
        setTheme(next.getAttribute("data-theme") === "light" ? "light" : "dark");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          rects.set(
            entry.target,
            entry.isIntersecting ? entry.boundingClientRect : null
          );
        });
        pick();
      },
      {
        rootMargin: `0px 0px -${Math.max(
          window.innerHeight - HEADER_HEIGHT,
          0
        )}px 0px`,
        threshold: 0,
      }
    );
    targets.forEach((el) => observer.observe(el));

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        observer.disconnect();
        rects.clear();
        targets.forEach((el) => observer.observe(el));
      }, 150);
    };
    window.addEventListener("resize", onResize);

    return () => {
      observer.disconnect();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
    };
  }, [pathname]);

  // Hide on scroll down, show on scroll up. Always visible at the top.
  useEffect(() => {
    let lastY = window.scrollY;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      if (y <= HEADER_HEIGHT) {
        setHidden(false);
        lastY = y;
        return;
      }
      if (y > lastY + 6) {
        setHidden(true);
        lastY = y;
      } else if (y < lastY - 6) {
        setHidden(false);
        lastY = y;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const onNav = (event, path) => {
    setMobileOpen(false);
    const target = document.getElementById(path);
    if (!target) return;

    event.preventDefault();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (window.lenis?.scrollTo && !reduceMotion) {
      window.lenis.scrollTo(target, { offset: -56 });
    } else {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
    window.history.replaceState(null, "", `/#${path}`);
  };

  const dark = theme === "dark";
  const themeText = dark
    ? "border-[#262626] bg-[#0A0A0A] text-white"
    : "border-[#E5E5E5] bg-white text-[#0A0A0A]";
  const indexTone = dark ? "text-[#A3A3A3]" : "text-[#525252]";
  const linkHover = dark ? "hover:text-[#A3A3A3]" : "hover:text-[#525252]";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
        } ${themeText}`}
        style={{ transitionProperty: "transform, background-color, color, border-color" }}
      >
        <nav
          aria-label="Primary"
          className="wrap flex h-14 items-center justify-between gap-6"
        >
          <Link
            href="/"
            data-cursor="link"
            className="font-serif text-[22px] italic leading-none tracking-[-0.01em]"
          >
            Lakshya Sharma
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <li key={link.path}>
                <Link
                  href={`/#${link.path}`}
                  onClick={(event) => onNav(event, link.path)}
                  data-cursor="link"
                  className={`mono-label transition-colors duration-500 ${linkHover}`}
                >
                  <span className={`mr-1.5 ${indexTone}`}>{link.index}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            ref={buttonRef}
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            data-cursor="link"
            className="mono-label flex h-10 items-center px-1 md:hidden"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduce ? false : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={
              reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 100% 0%)" }
            }
            transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-[#0A0A0A] text-white md:hidden"
          >
            <div className="wrap flex h-14 shrink-0 items-center justify-between">
              <span className="font-serif text-[22px] italic leading-none">
                Lakshya Sharma
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                data-cursor="link"
                className="mono-label flex h-10 items-center px-1"
              >
                Close
              </button>
            </div>

            <nav aria-label="Mobile" className="wrap flex flex-1 items-center">
              <ul className="w-full border-t border-[#262626]">
                {LINKS.map((link) => (
                  <li key={link.path} className="border-b border-[#262626]">
                    <Link
                      href={`/#${link.path}`}
                      onClick={(event) => onNav(event, link.path)}
                      data-cursor="link"
                      className="flex items-baseline gap-4 py-4"
                    >
                      <span className="mono-label text-[#A3A3A3]">
                        {link.index}
                      </span>
                      <span className="font-serif text-[clamp(2.5rem,10vw,4rem)] leading-[0.95]">
                        {link.label}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="wrap flex shrink-0 flex-wrap gap-x-6 gap-y-2 pb-8">
              <a
                href={`mailto:${SITE.email}`}
                data-cursor="link"
                className="mono-label text-[#A3A3A3] hover:text-white"
              >
                {SITE.email}
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="mono-label text-[#A3A3A3] hover:text-white"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
