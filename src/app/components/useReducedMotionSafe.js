"use client";
import { useEffect, useState } from "react";

// framer-motion's useReducedMotion reads matchMedia during render. The server
// has no matchMedia, so server HTML and the first client render can disagree
// and hydration fails. Start false on both sides and update after mount.
export default function useReducedMotionSafe() {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduce;
}
