"use client";

import Image, { type ImageProps } from "next/image";
import { imageLoader } from "@/lib/cloudinary";

/** next/image for Cloudinary assets: `src` is the public ID; Cloudinary resizes and picks the format. */
export function CldImage({ alt, ...props }: Omit<ImageProps, "loader">) {
  return <Image alt={alt} {...props} loader={imageLoader} />;
}
