import { Reveal } from "../components/Reveal";
import { SITE } from "../data/site";

export default function Contacts() {
  return (
    <footer className="wrap section-pad">
      <p className="mono-label text-tone">(04) Contact</p>

      <h2
        id="contact-title"
        className="mt-4 font-serif text-[clamp(3.5rem,12vw,10rem)] leading-[0.9] tracking-[-0.03em]"
      >
        <a href={`mailto:${SITE.email}`} data-cursor="link" className="contact-giant">
          Let&apos;s talk.
          <span className="sr-only"> Email {SITE.email}</span>
        </a>
      </h2>

      <Reveal className="mt-8 grid-12 gap-y-8">
        <div className="col-span-12 md:col-span-7">
          <p className="max-w-[46ch] text-[17px] leading-[1.6] text-fg md:text-[18px]">
            {SITE.availability}
          </p>
          <p className="mono-label mt-4 text-tone">
            Email: {SITE.email}
          </p>
        </div>

        <div className="col-span-12 md:col-span-5">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end">
            <li>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="text-link"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                className="text-link"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href={SITE.resume} download data-cursor="link" className="text-link">
                Resume <span aria-hidden="true">↓</span>
              </a>
            </li>
          </ul>
        </div>
      </Reveal>

      <div className="mt-16 grid-12 gap-y-8 border-t border-rule pt-6 md:mt-24">
        <div className="col-span-12 md:col-span-7">
          <p className="mono-label text-tone">Colophon</p>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.6] text-tone">
            Set in Instrument Serif, Inter Tight and JetBrains Mono. Built with
            Next.js, Tailwind CSS, GSAP, Framer Motion and Lenis. Hand-built, no
            template. Last updated {SITE.lastUpdated}.
          </p>
        </div>

        <div className="col-span-12 flex flex-col gap-2 md:col-span-5 md:items-end">
          <a
            href={`mailto:${SITE.email}`}
            data-cursor="link"
            className="mono-label text-tone transition-colors duration-500 hover:text-fg"
          >
            {SITE.email}
          </a>
          <p className="mono-label num text-tone">{SITE.phone}</p>
          <p className="mono-label text-tone">
            {SITE.location} / 2026 {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
