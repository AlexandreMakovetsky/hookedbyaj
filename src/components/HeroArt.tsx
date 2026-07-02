import Image from "next/image";

export default function HeroArt() {
  return (
    <div
      className="relative mx-auto aspect-[6/5] w-full max-w-md sm:max-w-lg lg:mr-0 lg:max-w-[520px] xl:max-w-[550px]"
      aria-hidden="true"
    >
      <Image
        src="/images/hero-characters.webp"
        alt=""
        width={1100}
        height={879}
        priority
        className="absolute bottom-[2%] right-[-2%] w-[92%]"
      />
    </div>
  );
}
