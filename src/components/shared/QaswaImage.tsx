import Image from "next/image";
import { cn } from "@/lib/utils";

interface QaswaImageProps {
  src: string;
  alt: string;
  aspect?: "16/9" | "4/3" | "1/1";
  sizes?: string;
  className?: string;
  imageClassName?: string;
}

export function QaswaImage({
  src,
  alt,
  aspect = "1/1",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  className,
  imageClassName,
}: QaswaImageProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-canvas",
        aspect === "16/9" ? "aspect-video" : aspect === "4/3" ? "aspect-[4/3]" : "aspect-square",
        className
      )}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className={cn("object-cover", imageClassName)} />
    </div>
  );
}
