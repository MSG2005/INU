import {
  ArrowRight,
  Blocks,
  BookOpen,
  Heart,
} from "lucide-react";

export { programmes } from "@/data/programmes";

const schoolCards = [
  {
    title: "Ingenium Daycare",
    description: "Daycare & after-school care",
    image: "/assets/programmes/daycare.webp",
    icon: Heart,
    cta: "Enquire now",
    href: "/admissions",
  },
  {
    title: "Ingenium Foundation School",
    description: "Playgroup to Senior KG",
    image: "/assets/programmes/preschool.webp",
    icon: Blocks,
    cta: "Enquire now",
    href: "/admissions",
  },
  {
    title: "Ingenium World School",
    description: "Grades 1–7",
    image: "/assets/programmes/primary-school.webp",
    icon: BookOpen,
    cta: "Enquire now",
    href: "/admissions",
  },
];

export function ProgrammeCards() {
  return (
    <>
      <div className="schools-card-grid">
        {schoolCards.map((school) => {
          const Icon = school.icon;

          return (
            <article
              className="school-programme-card"
              key={school.title}
            >
              <div className="school-programme-photo">
                <img
                  src={school.image}
                  alt={school.title}
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="school-programme-body">
                <div
                  className="school-programme-icon"
                  aria-hidden="true"
                >
                  <Icon size={21} strokeWidth={1.6} />
                </div>

                <h3>{school.title}</h3>

                <p>{school.description}</p>

                <a
                  href={school.href}
                  className="school-programme-link"
                >
                  {school.cta}
                  <ArrowRight size={17} />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="schools-section-bottom">
        <a href="/find-a-school">
          Find a School
        </a>

        {/* <p>
          Please confirm classes, eligibility and timings
          with your preferred campus.
        </p> */}
      </div>
    </>
  );
}