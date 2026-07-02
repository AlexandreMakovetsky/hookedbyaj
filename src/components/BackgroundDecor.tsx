import Image from "next/image";

export default function BackgroundDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[560px] overflow-hidden"
    >
      <Image
        src="/images/logo-halftone.webp"
        alt=""
        width={960}
        height={640}
        priority
        className="absolute -left-24 -top-24 w-[560px] max-w-none opacity-90 xl:w-[640px]"
      />

      <svg
        className="absolute -right-20 -top-20 h-[420px] w-[420px] opacity-60"
        viewBox="0 0 200 200"
      >
        <defs>
          <pattern
            id="dot-gold-bg"
            width="9"
            height="9"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="4.5" cy="4.5" r="2" fill="var(--color-gold)" />
          </pattern>
          <radialGradient id="fade-gold-bg" cx="70%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="mask-gold-bg" maskUnits="userSpaceOnUse">
            <rect width="200" height="200" fill="url(#fade-gold-bg)" />
          </mask>
        </defs>
        <rect
          width="200"
          height="200"
          fill="url(#dot-gold-bg)"
          mask="url(#mask-gold-bg)"
        />
      </svg>
    </div>
  );
}
