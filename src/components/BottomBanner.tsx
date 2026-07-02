import Image from "next/image";

export default function BottomBanner() {
  return (
    <section
      id="stay-hooked"
      className="relative mt-3 px-4 pb-4 pt-0 sm:px-8 lg:mt-2 lg:px-16"
      aria-label="Stay hooked — small creations, big smiles"
    >
      <div className="relative mx-auto max-w-4xl">
        <Image
          src="/images/footer-banner.webp"
          alt="Stay Hooked. Small creations. Big smiles."
          width={1318}
          height={319}
          className="mx-auto h-auto w-full max-h-[240px] object-contain lg:max-h-none"
          sizes="(min-width: 1024px) 896px, 100vw"
        />
      </div>
    </section>
  );
}
