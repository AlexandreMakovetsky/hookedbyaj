import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/logo.webp"
      alt="Hooked by AJ"
      width={720}
      height={480}
      priority
      className={`h-auto object-contain ${className}`}
    />
  );
}
