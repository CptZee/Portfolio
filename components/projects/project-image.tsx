import Image, { type ImageProps } from "next/image";

export default function ProjectImage({ src, alt, ...props }: ImageProps) {
    // Vercel's optimizer intermittently rejects public Neon storage images.
    const direct = typeof src === "string" &&
        /^https:\/\/[\w.-]+\.storage\.[\w.-]+\.neon\.tech\/assets\//i.test(src);

    return <Image {...props} src={src} alt={alt} unoptimized={direct || props.unoptimized} />;
}
