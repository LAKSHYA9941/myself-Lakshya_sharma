import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      data-theme="dark"
      className="flex min-h-screen items-center bg-[#0A0A0A] py-24 text-white"
    >
      <div className="wrap">
        <p className="mono-label text-[#A3A3A3]">Error 404</p>
        <h1 className="mt-6 max-w-[18ch] font-serif text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em]">
          ERROR: relation &apos;page&apos; does not exist
        </h1>
        <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-[#A3A3A3]">
          The address you asked for is not in this database.
        </p>
        <Link
          href="/"
          data-cursor="link"
          className="mono-label mt-10 inline-block border-b border-[#A3A3A3] pb-1 text-white transition-colors duration-500 hover:border-white"
        >
          Return home <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}
