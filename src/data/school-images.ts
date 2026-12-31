import { assetUrl } from "@/lib/assets";
export const logo = { url: assetUrl("ingenium-world-school-logo.webp") };
const art = { url: assetUrl("varied-art.webp") };
const science = { url: assetUrl("indian-science.webp") };
const daycare = { url: assetUrl("indian-daycare.webp") };
const reading = { url: assetUrl("varied-reading.webp") };
const sports = { url: assetUrl("indian-sports.webp") };
const music = { url: assetUrl("varied-music.webp") };
const spaces = { url: assetUrl("varied-spaces.webp") };
const quiz = { url: assetUrl("indian-quiz.webp") };
export const schoolScenes = {
  art: art.url,
  science: science.url,
  daycare: daycare.url,
  reading: reading.url,
  sports: sports.url,
  music: music.url,
  spaces: spaces.url,
  quiz: quiz.url,
};
export const images = [
  schoolScenes.art,
  schoolScenes.science,
  schoolScenes.daycare,
  schoolScenes.reading,
  schoolScenes.sports,
  schoolScenes.music,
  schoolScenes.spaces,
  schoolScenes.quiz,
];
export const mascotImage = assetUrl("ingenium-inu-mascot.webp");
