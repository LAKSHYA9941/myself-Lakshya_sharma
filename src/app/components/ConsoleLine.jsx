"use client";
import { useEffect } from "react";
import { SITE } from "../data/site";

export default function ConsoleLine() {
  useEffect(() => {
    console.log(
      `${SITE.name} / ${SITE.role} / ${SITE.github}`
    );
  }, []);

  return null;
}
