import type { ImgHTMLAttributes } from "react";

// Generated from the locally stored optimized photographs.
const variants: Record<string, [number, string]> = {
  "/assets/activities/creative-art.webp": [1280, "/assets/activities/creative-art-960.webp"],
  "/assets/activities/indian-quiz.webp": [1280, "/assets/activities/indian-quiz-960.webp"],
  "/assets/activities/indian-science.webp": [1536, "/assets/activities/indian-science-960.webp"],
  "/assets/activities/indian-sports.webp": [1280, "/assets/activities/indian-sports-960.webp"],
  "/assets/activities/music-circle.webp": [1280, "/assets/activities/music-circle-960.webp"],
  "/assets/activities/outdoor-teamwork.webp": [
    1280,
    "/assets/activities/outdoor-teamwork-960.webp",
  ],
  "/assets/activities/reading-together.webp": [
    1280,
    "/assets/activities/reading-together-960.webp",
  ],
  "/assets/activities/science-discovery.webp": [
    1280,
    "/assets/activities/science-discovery-960.webp",
  ],
  "/assets/activities/varied-art.webp": [1536, "/assets/activities/varied-art-960.webp"],
  "/assets/activities/varied-music.webp": [1280, "/assets/activities/varied-music-960.webp"],
  "/assets/activities/varied-quiz.webp": [1280, "/assets/activities/varied-quiz-960.webp"],
  "/assets/activities/varied-reading.webp": [1536, "/assets/activities/varied-reading-960.webp"],
  "/assets/activities/varied-science.webp": [1280, "/assets/activities/varied-science-960.webp"],
  "/assets/activities/varied-sports.webp": [1280, "/assets/activities/varied-sports-960.webp"],
  "/assets/banners/ingenium-banner-02.webp": [1920, "/assets/banners/ingenium-banner-02-960.webp"],
  "/assets/banners/ingenium-curiosity.webp": [1536, "/assets/banners/ingenium-curiosity-960.webp"],
  "/assets/campus/daycare-play.webp": [1280, "/assets/campus/daycare-play-960.webp"],
  "/assets/campus/indian-daycare.webp": [1280, "/assets/campus/indian-daycare-960.webp"],
  "/assets/campus/varied-daycare.webp": [1280, "/assets/campus/varied-daycare-960.webp"],
  "/assets/campus/varied-spaces.webp": [1280, "/assets/campus/varied-spaces-960.webp"],
};
export function imageSources(src?: string): string | undefined {
  const variant = src ? variants[src] : undefined;
  return variant ? `${variant[1]} 960w, ${src} ${variant[0]}w` : undefined;
}
export function ResponsiveImage({
  src,
  sizes = "(max-width: 767px) 100vw, 50vw",
  decoding = "async",
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const srcSet = imageSources(src);
  return (
    <img
      {...props}
      src={src}
      decoding={decoding}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
    />
  );
}
