import Image from "next/image";
import GithubContributions from "../components/GithubContributions";
import { Reveal } from "../components/Reveal";

const paragraphs = [
  "I am Lakshya Sharma, an AI Full Stack Engineer based in Delhi.",
  "I finished my BCA at Maharaja Surajmal Institute in 2024 and I build AI products on my own, from the database to the UI.",
  "I care about evals and guardrails, because an AI product is only useful when it is reliable.",
  "I measure what I build, show the numbers, and ship it.",
];

export default function About() {
  return (
    <div className="wrap section-pad">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
        <h2
          id="about-title"
          className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.02em] text-fg"
        >
          <span className="mono-label mr-4 align-middle text-tone">(02)</span>
          About
        </h2>
        <p className="mono-label text-tone">Delhi, IN / BCA 2024</p>
      </div>

      <div className="mt-12 grid-12 gap-y-10 md:mt-16">
        <Reveal className="col-span-12 md:col-span-5 lg:col-span-4">
          <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden border border-rule bg-[#141414]">
            <Image
              src="/myphoto.jpeg"
              alt="Portrait of Lakshya Sharma, AI Full Stack Engineer"
              fill
              sizes="(min-width: 768px) 360px, 90vw"
              className="object-cover grayscale contrast-125"
            />
          </div>
          <p className="mono-label mt-4 text-tone">
            Lakshya Sharma / Delhi, IN
          </p>
        </Reveal>

        <div className="col-span-12 md:col-span-7 lg:col-span-7 lg:col-start-6">
          {paragraphs.map((text, index) => (
            <Reveal key={text} delay={index * 0.04}>
              <p className="max-w-[62ch] text-[17px] leading-[1.6] text-fg md:text-[18px] [&:not(:first-child)]:mt-5">
                {text}
              </p>
            </Reveal>
          ))}

          <div className="mt-8 border-t border-rule pt-4">
            <p className="mono-label text-tone">Education</p>
            <p className="mt-2 max-w-[52ch] font-serif text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.2]">
              BCA, Maharaja Surajmal Institute, 2024, CGPA 8.1
            </p>
          </div>
        </div>
      </div>

      <GithubContributions username="LAKSHYA9941" />
    </div>
  );
}
