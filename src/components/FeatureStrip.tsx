import Image from "next/image";

export default function FeatureStrip() {
  return (
    <section
      id="features"
      className="relative mt-2 px-6 sm:px-10 lg:mt-3 lg:px-16"
      aria-label="What makes Hooked by AJ different"
    >
      <div className="relative mx-auto max-w-4xl">
        <Image
          src="/images/feature-strip.webp"
          alt="Original — created with care. Made for collectors and fans. Built to spark joy in everyday life."
          width={1345}
          height={251}
          className="mx-auto h-auto w-full max-h-[190px] object-contain lg:max-h-[140px]"
          sizes="(min-width: 1024px) 896px, 100vw"
        />
      </div>
    </section>
  );
}
