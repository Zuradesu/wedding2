import Image from "next/image";
import { cn } from "@/lib/cn";

type PhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  parallax?: boolean;
  objectPosition?: string;
};

/** A locally-hosted photo that fills its parent box (set the box size/shape via className). */
export function Photo({ src, alt, sizes, className, priority, parallax, objectPosition }: PhotoProps) {
  return (
    <div data-img className={cn("relative overflow-hidden bg-blush", className)}>
      <div
        data-img-inner
        {...(parallax ? { "data-parallax": "" } : {})}
        className="absolute inset-0 will-change-transform"
        style={parallax ? { top: "-8%", bottom: "-8%" } : undefined}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={objectPosition ? { objectPosition } : undefined}
        />
      </div>
    </div>
  );
}
