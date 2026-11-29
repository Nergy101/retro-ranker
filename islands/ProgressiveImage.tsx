import type { Ref } from "preact";
import { useEffect, useRef } from "preact/hooks";

interface ProgressiveImageProps {
  src: string;
  alt: string;
  placeholder?: string;
  className?: string;
  loading?: "lazy" | "eager";
  width?: number;
  height?: number;
  style?: Record<string, unknown>;
  imgRef?: Ref<HTMLImageElement>;
}

export function ProgressiveImage({
  src,
  alt,
  placeholder = "/images/placeholder-100x100.svg",
  className = "",
  loading = "lazy",
  width,
  height,
  style,
  imgRef,
}: ProgressiveImageProps) {
  const internalRef = useRef<HTMLImageElement>(null);

  const swapToPlaceholder = (el: HTMLImageElement) => {
    // Avoid an infinite loop if the placeholder itself is missing
    if (!el.src.endsWith(placeholder)) {
      el.src = placeholder;
    }
  };

  // Catch images that already failed before this island hydrated
  useEffect(() => {
    const el = internalRef.current;
    if (el && el.complete && el.naturalWidth === 0) {
      swapToPlaceholder(el);
    }
  }, [src]);

  return (
    <img
      ref={(el) => {
        internalRef.current = el;
        if (typeof imgRef === "function") imgRef(el);
        else if (imgRef) imgRef.current = el;
      }}
      src={src}
      alt={alt}
      loading={loading}
      width={width}
      height={height}
      className={className}
      onError={(e) => swapToPlaceholder(e.target as HTMLImageElement)}
      style={style ?? {
        width: "100%",
        height: "100%",
        objectFit: "contain",
      }}
    />
  );
}
