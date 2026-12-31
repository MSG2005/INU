import { ResponsiveImage } from "@/components/common/ResponsiveImage";
import { useState } from "react";

import { SectionTitle } from "@/components/common/SectionHeading";
import { images } from "@/data/school-images";
import { ChevronRight } from "lucide-react";
export const approaches = [
  [
    "Experiential Learning",
    "Children learn through play-based activities, exploring ideas with their own hands.",
  ],
  [
    "Inquiry-Based Interactive Learning",
    "Exploration engages children in problem-solving, higher-level thinking and making connections with the world.",
  ],
  [
    "Audio-Visual Learning",
    "Visuals and sound support critical and analytical thinking, helping children understand and remember concepts.",
  ],
  [
    "Cooperative Learning",
    "Students work together on activities and assignments, learning by sharing their thoughts.",
  ],
  [
    "Behaviour Management",
    "Children practise basic etiquette and develop thoughtful decision-making skills.",
  ],
  [
    "Life Skills Classes",
    "Everyday experiences help children learn to manage daily tasks independently.",
  ],
];
export function Pedagogy() {
  const [index, setIndex] = useState(0);
  return (
    <section className="section container">
      <SectionTitle
        eyebrow="THE INGENIUM PEDAGOGY"
        title="Cultivating Independent Learners"
        text="Not just lessons for today. A love of learning for life."
      />
      <div className="split pedagogy">
        <div className="pedagogy-photo">
          <ResponsiveImage
            key={index}
            src={images[index % images.length]}
            alt={"AI-generated illustration: " + approaches[index]?.[0]}
            width="740"
            height="650"
            loading="lazy"
          />
          <div className="photo-caption">
            Small discoveries.
            <br />
            <em>Extraordinary possibilities.</em>
          </div>
        </div>
        <div className="approach-list">
          {approaches.map((a, i) => (
            <button
              key={a[0]}
              className={i === index ? "approach selected" : "approach"}
              onClick={() => setIndex(i)}
              aria-expanded={i === index}
            >
              <span className="approach-number">0{i + 1}</span>
              <div>
                <h3>{a[0]}</h3>
                {i === index && <p>{a[1]}</p>}
              </div>
              <ChevronRight size={18} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
