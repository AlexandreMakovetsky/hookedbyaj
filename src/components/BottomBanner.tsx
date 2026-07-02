import Image from "next/image";

export default function BottomBanner() {
  return (
    <section
      id="stay-hooked"
      className="relative mt-auto px-4 pb-4 pt-3 sm:px-8 lg:fixed lg:bottom-0 lg:inset-x-0 lg:z-40 lg:mt-0 lg:bg-cream lg:px-16 lg:py-2"
      aria-label="Stay hooked — small creations, big smiles"
    >
      <div className="relative mx-auto max-w-4xl">
        <Image
          src="/images/footer-banner.webp"
          alt="Stay Hooked. Small creations. Big smiles."
          width={1318}
          height={319}
          className="mx-auto h-auto w-full max-h-[240px] object-contain lg:max-h-[80px]"
          sizes="(min-width: 1024px) 896px, 100vw"
        />
      </div>
    </section>
  );
}
