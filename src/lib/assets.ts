// Central registry: update these paths when replacing or moving images.
const assetPaths: Record<string, string> = {
  "ingenium-banner-02.webp": "banners/ingenium-banner-02.webp",
  "favicon.webp": "branding/favicon.webp",
  "varied-quiz.webp": "activities/varied-quiz.webp",
  "varied-sports.webp": "activities/varied-sports.webp",
  "varied-music.webp": "activities/varied-music.webp",
  "indian-daycare.webp": "campus/indian-daycare.webp",
  "ingenium-world-school-logo.webp": "branding/ingenium-world-school-logo.webp",
  "ingenium-school-logo.webp": "branding/ingenium-school-logo.webp",
  "reading-together.webp": "activities/reading-together.webp",
  "varied-reading.webp": "activities/varied-reading.webp",
  "music-circle.webp": "activities/music-circle.webp",
  "varied-science.webp": "activities/varied-science.webp",
  "indian-sports.webp": "activities/indian-sports.webp",
  "science-discovery.webp": "activities/science-discovery.webp",
  "outdoor-teamwork.webp": "activities/outdoor-teamwork.webp",
  "ingenium-logo.webp": "branding/ingenium-logo.webp",
  "creative-art.webp": "activities/creative-art.webp",
  "indian-quiz.webp": "activities/indian-quiz.webp",
  "ingenium-curiosity.webp": "banners/ingenium-curiosity.webp",
  "varied-spaces.webp": "campus/varied-spaces.webp",
  "daycare-play.webp": "campus/daycare-play.webp",
  "varied-daycare.webp": "campus/varied-daycare.webp",
  "varied-art.webp": "activities/varied-art.webp",
  "ingenium-inu-mascot.webp": "branding/ingenium-inu-mascot.webp",
  "indian-science.webp": "activities/indian-science.webp",
};
export function assetUrl(name: string) {
  return `/assets/${assetPaths[name] ?? name}`;
}
