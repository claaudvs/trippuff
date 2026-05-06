"use client";

import clsx from "clsx";
import Image from "next/image";
import { ReactNode } from "react";

interface ImageCardProps {
  image: string;
  imageAlt?: string;
  children?: ReactNode;
  className?: string;
}

export function ImageCard({
  image,
  imageAlt = "",
  children,
  className,
}: ImageCardProps) {
  return (
    <div
      className={clsx(
        "rounded-3xl overflow-hidden relative cursor-pointer select-none",
        "animate-[card-enter_500ms_cubic-bezier(0.05,0.7,0.1,1.0)_both]",
        "group transition-[box-shadow,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1.0)]",
        "shadow-2xl hover:shadow-2xl hover:scale-[1.015] active:scale-[0.99]",
        className
      )}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, 360px"
        className={clsx(
          "object-cover",
          "transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1.0)]",
          "group-hover:scale-[1.04]"
        )}
      />

      {children && (
        <div className="relative z-10 w-full h-full">
          {children} 
        </div>
      )}
    </div>
  );
}

export default ImageCard;
