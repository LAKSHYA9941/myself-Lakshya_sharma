"use client";
import { useEffect, useState } from "react";
import { FiExternalLink } from "react-icons/fi";

export default function TryDemo({ src }) {
  const [loaded, setLoaded] = useState(false);
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      aria-labelledby="try-demo-title"
      className="mt-10 overflow-hidden rounded-2xl border border-glass-border bg-white/[0.02]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-glass-border px-4 py-3 md:px-6">
        <div>
          <h4 id="try-demo-title" className="text-sm font-semibold text-highlight">
            Try it
          </h4>
          <p className="text-xs text-muted">
            Ask the demo database a question. The backend runs on a free Render tier.
          </p>
        </div>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline decoration-glass-border underline-offset-4 transition-colors hover:text-accent"
        >
          Open demo
          <FiExternalLink size={13} aria-hidden="true" />
        </a>
      </div>

      <div className="relative h-[540px] w-full bg-base-bg sm:h-[620px]">
        {!loaded && (
          <div
            role="status"
            aria-live="polite"
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 p-6 text-center"
          >
            <span
              className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-primary">
              Waking up the server (free tier).
            </p>
            <p className="max-w-[360px] text-xs leading-relaxed text-muted">
              The first request can take up to a minute. The demo loads in this
              panel when the server answers.
            </p>
            {slow && (
              <a
                href={src}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-1"
              >
                Open demo in a new tab
              </a>
            )}
          </div>
        )}
        <iframe
          src={src}
          title="Text-to-SQL Agent live demo: ask a question about the demo database and see the SQL"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full border-0 transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <p className="border-t border-glass-border px-4 py-3 text-xs leading-relaxed text-muted md:px-6">
        If the demo does not load, use the Open demo link above or{" "}
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary underline decoration-glass-border underline-offset-4 hover:text-accent"
        >
          open it in a new tab
        </a>
        .
      </p>
    </section>
  );
}
