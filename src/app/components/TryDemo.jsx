"use client";
import { useEffect, useState } from "react";

export default function TryDemo({ src }) {
  const [frameLoaded, setFrameLoaded] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!frameLoaded) return undefined;
    const timer = setTimeout(() => setLoaded(true), 1400);
    return () => clearTimeout(timer);
  }, [frameLoaded]);

  return (
    <div
      data-theme="dark"
      className="mt-8 border border-[#262626] bg-[#0A0A0A] text-white"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262626] px-4 py-3 md:px-6">
        <div>
          <p className="mono-label text-[#A3A3A3]">Try it</p>
          <p className="mt-1 text-[14px] leading-[1.5] text-[#E5E5E5]">
            Ask the demo database a question. The backend runs on a free Render
            tier.
          </p>
        </div>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="open"
          className="text-link"
        >
          Open demo <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="relative h-[540px] w-full bg-[#0A0A0A] sm:h-[620px]">
        {!loaded && (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 p-6 text-center"
          >
            <p className="font-serif text-[clamp(1.5rem,3vw,2.25rem)] leading-none">
              Waking the server, free tier.
            </p>
            <p className="max-w-[38ch] text-[14px] leading-[1.6] text-[#A3A3A3]">
              The first question can take up to a minute. The demo appears in
              this panel when it is ready.
            </p>
            {slow && (
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open"
                className="text-link mt-3"
              >
                Open demo in a new tab <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}

        <iframe
          src={src}
          title="Text-to-SQL Agent live demo: ask a question about the demo database and see the SQL"
          loading="lazy"
          data-cursor="none"
          onLoad={() => setFrameLoaded(true)}
          className={`h-full w-full border-0 grayscale contrast-125 transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] px-4 py-3 md:px-6">
        <p className="mono-label text-[#A3A3A3]">
          If the frame does not load, use the link.
        </p>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="open"
          className="text-link"
        >
          Open demo <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
