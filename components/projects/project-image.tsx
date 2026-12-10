"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Skeleton } from "@/components/common/skeleton";

type ProjectImageProps = Omit<ImageProps, "placeholder" | "blurDataURL">;

export function ProjectImage(props: ProjectImageProps) {
  const source = typeof props.src === "string"
    ? props.src
    : "default" in props.src ? props.src.default.src : props.src.src;

  return <LoadingProjectImage key={source} {...props} />;
}

function LoadingProjectImage({ alt, onLoad, onError, ...props }: ProjectImageProps) {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Image
        {...props}
        alt={alt}
        placeholder="empty"
        onLoad={(event) => {
          setLoading(false);
          onLoad?.(event);
        }}
        onError={(event) => {
          setLoading(false);
          onError?.(event);
        }}
      />
      {loading && (
        <Skeleton className="pointer-events-none absolute inset-0" />
      )}
    </>
  );
}
