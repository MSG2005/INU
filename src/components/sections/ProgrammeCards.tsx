
import { images } from "@/data/school-images";
import { ArrowRight, Blocks, BookOpen, Heart } from "lucide-react";
export const programmes = [
  {
    slug: "foundation-school",
    label: "PLAYGROUP · NURSERY · JUNIOR & SENIOR KG",
    title: "Ingenium Foundation School",
    text: "Little discoveries. A strong foundation. Play-based preschool programmes that nurture curiosity, creativity and confidence.",
    cta: "Explore Preschool",
    image: images[0]!,
  },
  {
    slug: "world-school",
    label: "GRADE 1 TO GRADE 7",
    title: "Ingenium World School",
    text: "Big ideas begin here. A balanced primary education that brings academic learning and real-world discovery together.",
    cta: "Explore Grades 1–7",
    image: images[1]!,
  },
  {
    slug: "daycare",
    label: "CARE · PLAY · GROW",
    title: "Ingenium Daycare",
    text: "A caring home away from home. A nurturing environment to make friends, build confidence and learn through everyday life.",
    cta: "Explore Daycare",
    image: images[2]!,
  },
];
export function ProgrammeCards() {
  return (
    <div className="programme-grid">
      {programmes.map((p) => (
        <article className="programme-card reveal" key={p.slug}>
          <a href={`/programmes/${p.slug}`} className="card-photo">
            <img
              src={p.image}
              alt={"AI-generated illustration: " + p.title + " learning activities"}
              width="700"
              height="480"
              loading="lazy"
            />
            <span>{p.label}</span>
          </a>
          <div className="card-body">
            <span className="programme-icon" aria-hidden="true">
              {p.slug === "foundation-school" ? (
                <Blocks />
              ) : p.slug === "world-school" ? (
                <BookOpen />
              ) : (
                <Heart />
              )}
            </span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <a className="text-link" href={`/programmes/${p.slug}`}>
              {p.cta}
              <ArrowRight size={17} />
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
