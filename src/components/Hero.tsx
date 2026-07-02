import Image from "next/image";
import HeroArt from "@/components/HeroArt";
import Logo from "@/components/Logo";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pb-0 pt-4 sm:px-10 lg:px-16 lg:pt-0">
      <div className="mx-auto grid max-w-6xl gap-3 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:items-center lg:gap-4">
        <div className="flex flex-col items-start gap-2 lg:-mt-2">
          <Logo className="mb-1 w-[180px] sm:w-[220px] lg:mb-3 lg:w-[220px] xl:w-[250px]" />

          <h1 className="sr-only">Imagine. Create. Play.</h1>
          <Image
            src="/images/hero-headline.webp"
            alt=""
            width={920}
            height={793}
            priority
            aria-hidden="true"
            className="h-auto w-[280px] sm:w-[330px] lg:w-[350px] xl:w-[390px]"
          />

          <TaglineHighlight />

          <p className="mt-2 max-w-[34rem] text-lg leading-snug text-ink/80 lg:text-base xl:text-lg">
            Unique 3D printed toys &amp; fidgets made for collectors, built
            for everyone.
          </p>

          <div className="mt-2 w-full self-stretch lg:hidden">
            <HeroArt />
          </div>
        </div>

        <div className="hidden lg:flex lg:justify-end">
          <HeroArt />
        </div>
      </div>
    </section>
  );
}

function TaglineHighlight() {
  return (
    <Image
      src="/images/tagline-brush.webp"
      alt="Bring more play into everyday life."
      width={622}
      height={199}
      priority
      className="-mt-1 h-auto w-[270px] sm:w-[315px] lg:w-[340px] xl:w-[370px]"
    />
  );
}
