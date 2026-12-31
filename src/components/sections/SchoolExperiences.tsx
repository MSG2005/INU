import { ResponsiveImage } from "@/components/common/ResponsiveImage";
import { SectionTitle, images, schoolScenes } from "@/components/school";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
const activities = [
  {
    title: "Art & Craft",
    category: "Creative Arts",
    image: schoolScenes.art,
    text: "A space to imagine, create and express.",
    detail:
      "Hands-on creative activities encourage children to explore materials, express ideas and develop their imagination.",
  },
  {
    title: "Science & Discovery",
    category: "Clubs & Discovery",
    image: schoolScenes.science,
    text: "Big questions. Wonderful discoveries.",
    detail:
      "Inquiry-based learning and STEAM activities encourage observation, experimentation and real-world problem-solving.",
  },
  {
    title: "Music & Dance",
    category: "Creative Arts",
    image: schoolScenes.music,
    text: "Finding confidence in every rhythm.",
    detail:
      "Ingenium’s music and dance clubs give children opportunities to explore their interests through creative expression.",
  },
  {
    title: "Reading & Language",
    category: "Clubs & Discovery",
    image: schoolScenes.reading,
    text: "Every story opens a new world.",
    detail:
      "Reading and language clubs encourage children to discover books, develop communication skills and share their ideas.",
  },
  {
    title: "Physical Activities",
    category: "Sports & Life Skills",
    image: schoolScenes.sports,
    text: "Growing stronger, together.",
    detail:
      "Physical education and collaborative activities support holistic development, coordination and teamwork.",
  },
  {
    title: "Quiz Club",
    category: "Clubs & Discovery",
    image: schoolScenes.quiz,
    text: "Curiosity is always a good answer.",
    detail:
      "The quiz club gives young learners opportunities to explore knowledge and take part in engaging group activities.",
  },
];
export function ActivityGallery() {
  const [category, setCategory] = useState("All Activities");
  const [selected, setSelected] = useState<(typeof activities)[number] | null>(null);
  return (
    <section className="ivory">
      <div className="section container">
        <SectionTitle
          eyebrow="LEARNING BEYOND THE CLASSROOM"
          title="Life at Ingenium"
          text="Room to explore. Freedom to express. Memories to treasure."
        />
        <div className="activity-filters">
          {["All Activities", "Creative Arts", "Clubs & Discovery", "Sports & Life Skills"].map(
            (c) => (
              <button
                key={c}
                className={"filter " + (category === c ? "active" : "")}
                onClick={() => setCategory(c)}
                aria-pressed={c === category}
              >
                {c}
              </button>
            ),
          )}
        </div>
        <div className="activity-grid">
          {activities
            .filter((a) => category === "All Activities" || a.category === category)
            .map((a) => (
              <button key={a.title} className="activity-card" onClick={() => setSelected(a)}>
                <ResponsiveImage
                  src={a.image}
                  sizes="(max-width: 480px) 100vw, (max-width: 900px) 50vw, 33vw"
                  width="650"
                  height="450"
                  loading="lazy"
                  alt={"AI-generated illustration: " + a.title}
                />
                <div>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </div>
              </button>
            ))}
        </div>
        <p className="availability">
          Activities and club availability may vary by campus. Confirm with your preferred school.
        </p>
        <Dialog open={selected !== null} onOpenChange={(o) => !o && setSelected(null)}>
          <DialogContent className="dialog-activity">
            <DialogTitle>{selected?.title}</DialogTitle>
            <DialogDescription>{selected?.detail}</DialogDescription>
            {selected && (
              <ResponsiveImage
                src={selected.image}
                sizes="(max-width: 700px) 90vw, 650px"
                alt={selected.title}
                width="650"
                height="450"
              />
            )}
            <a href="/campus-visits" className="text-link">
              Discover it in person
              <ArrowRight size={17} />
            </a>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
export function CampusGallery({ preview = false }: { preview?: boolean }) {
  const [index, setIndex] = useState<number | null>(null);
  const photos = preview ? [schoolScenes.spaces, schoolScenes.music, schoolScenes.quiz] : images;
  return (
    <section className="section container">
      <SectionTitle
        eyebrow="A GLIMPSE INSIDE"
        title="Spaces to learn. Moments to love."
        text="Explore AI-generated scenes inspired by learning, creativity and care. These are illustrations, not actual campus photographs."
      />
      <div className="gallery-grid">
        {photos.slice(0, preview ? 3 : 9).map((p, i) => (
          <button
            key={p}
            aria-label={"Open campus photograph " + (i + 1)}
            onClick={() => setIndex(i)}
          >
            <ResponsiveImage
              src={p}
              sizes="(max-width: 900px) 50vw, 33vw"
              alt="AI-generated illustration of learning and activities"
              width="650"
              height="480"
              loading="lazy"
            />
          </button>
        ))}
      </div>
      {preview && (
        <div className="section-heading" style={{ marginTop: 25, marginBottom: 0 }}>
          <a className="text-link" href="/gallery">
            Explore the Gallery
            <ArrowRight size={17} />
          </a>
        </div>
      )}
      <Dialog open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogContent className="lightbox">
          <DialogTitle>Life at Ingenium</DialogTitle>
          <DialogDescription>
            AI-generated school-life image {(index ?? 0) + 1} of {photos.length}
          </DialogDescription>
          {index !== null && (
            <ResponsiveImage
              src={photos[index]}
              sizes="(max-width: 1100px) 90vw, 1100px"
              width="1100"
              height="750"
              alt="AI-generated school-life illustration"
            />
          )}
          <div className="testimonial-controls">
            <button
              className="round-control"
              aria-label="Previous photograph"
              onClick={() => setIndex(((index ?? 0) + photos.length - 1) % photos.length)}
            >
              <ChevronLeft />
            </button>
            <button
              className="round-control"
              aria-label="Next photograph"
              onClick={() => setIndex(((index ?? 0) + 1) % photos.length)}
            >
              <ChevronRight />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
