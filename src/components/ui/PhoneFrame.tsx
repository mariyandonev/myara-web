import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
};

export function PhoneFrame({ src, alt, priority = false, className = "" }: Props) {
  return (
    <div
      className={`relative aspect-[9/19.5] w-[260px] sm:w-[300px] ${className}`}
      style={{
        borderRadius: 40,
        padding: 10,
        background: "linear-gradient(180deg, #1B2540 0%, #0B1428 100%)",
        boxShadow:
          "0 30px 60px -20px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06) inset",
      }}
    >
      <div
        className="relative h-full w-full overflow-hidden"
        style={{ borderRadius: 32, background: "#070F1F" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 260px, 300px"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-black/80"
        />
      </div>
    </div>
  );
}
