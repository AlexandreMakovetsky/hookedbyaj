import Image from "next/image";
import HeroArt from "@/components/HeroArt";
import Logo from "@/components/Logo";

export default function Hero() {
  return (
    <section className="relative px-6 pb-0 pt-4 sm:px-10 lg:px-16 lg:pt-0">
      <div className="mx-auto max-w-6xl">

        {/* ── DESKTOP (lg+): logo above grid, then headline+card | characters ── */}
        <div className="hidden lg:block">
          <Logo className="mb-1 w-[135px] xl:w-[140px]" />
          <h1 className="sr-only">Imagine. Create. Play.</h1>
          <div className="grid grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] items-center gap-4">
            <div className="flex flex-col items-start gap-2">
              <Image
                src="/images/hero-headline.webp"
                alt=""
                width={920}
                height={793}
                priority
                aria-hidden="true"
                className="h-auto w-[275px] xl:w-[295px]"
              />
              <TaglineHighlight />
              <Image
                src="/images/original-card.webp"
                alt="Original — Unique 3D printed toys & fidgets made for collectors, built for everyone."
                width={1536}
                height={1024}
                className="h-auto w-[295px] xl:w-[320px] mix-blend-multiply"
              />
            </div>
            <div className="flex items-center justify-end">
              <HeroArt />
            </div>
          </div>
        </div>

        {/* ── MOBILE (< lg): logo → headline+characters row → tagline → card ── */}
        <div className="lg:hidden">
          <Logo className="w-[140px] sm:w-[160px]" />
          <h1 className="sr-only">Imagine. Create. Play.</h1>

          {/* Headline left, characters right — both visible on initial load */}
          <div className="mt-2 grid grid-cols-[3fr_2fr] items-center gap-2 sm:gap-3">
            <Image
              src="/images/hero-headline.webp"
              alt=""
              width={920}
              height={793}
              priority
              aria-hidden="true"
              className="h-auto w-full"
            />
            <HeroArt />
          </div>

          <TaglineHighlight className="mt-1" />

          <Image
            src="/images/original-card.webp"
            alt="Original — Unique 3D printed toys & fidgets made for collectors, built for everyone."
            width={1536}
            height={1024}
            className="mt-3 h-auto w-full max-w-[360px] sm:max-w-[420px] mix-blend-multiply"
          />
        </div>

      </div>
    </section>
  );
}

function TaglineHighlight({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/tagline-brush.webp"
      alt="Bring more play into everyday life."
      width={622}
      height={199}
      priority
      className={`h-auto w-[280px] sm:w-[340px] lg:w-[260px] xl:w-[278px] ${className}`}
    />
  );
}
