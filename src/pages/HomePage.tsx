import { useEffect, useState } from "react";
import {
  Pause,
  Play,
  Mouse,
  CalendarDays,
  School,
  MapPin,
  Users,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Eyebrow,
  SectionTitle,
  ProgrammeCards,
  AdmissionSection,
  Pedagogy,
  VisitSection,
  FAQ,
  images,
  schoolScenes,
  mascotImage,
} from "@/components/school";
import { ActivityGallery, CampusGallery } from "@/components/sections/SchoolExperiences";
const heroSlides = [
   "/assets/banners/ingenium-banner-02.webp",
  schoolScenes.art,
  schoolScenes.reading,
  schoolScenes.science,
 
];
export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        gsap.utils
          .toArray<HTMLElement>(".reveal")
          .forEach((el) =>
            gsap.from(el, {
              y: 25,
              duration: 0.8,
              scrollTrigger: { trigger: el, start: "top 92%" },
            }),
          );
    });
    return () => ctx.revert();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(
      () => setSlide((s) => (s + 1) % heroSlides.length),
      6500,
    );
    return () => clearInterval(id);
  }, [playing]);
  return (
    <main>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "Ingenium Schools",
          telephone: "+919985686222",
          email: "contact@ingeniumschool.com",
          foundingDate: "2014",
          description:
            "Preschool, primary education and daycare with child-centric experiential learning.",
        })}
      </script>
      <section className={"hero " + (!playing ? "paused" : "")} aria-label="Welcome to Ingenium">
        {heroSlides.map((src, i) => (
          <div
            className={"hero-slide " + (slide === i ? "active" : "")}
            key={src}
          >
            <img
              src={src}
              fetchPriority={i === 0 ? "high" : "low"}
              alt={`Ingenium Schools banner ${i + 1}`}
            />
          </div>
        ))}
        <div className="hero-content">
          <Eyebrow>WELCOME TO INGENIUM SCHOOLS</Eyebrow>
          <h1>
            Discovering Potentials.<em>Inspiring Excellence.</em>
          </h1>
          <p>
            A world of curiosity, creativity and confidence. <br />
            Discover preschool, primary education and daycare <br />
            that nurtures the extraordinary in every child.
          </p>
          <div className="hero-buttons">
            <a href="/admissions" className="button gold">
              Admission Enquiry
              <ArrowRight size={15} />
            </a>
            <a href="/campus-visits" className="button outline">
              <CalendarDays size={15} />
              Plan a Visit
            </a>
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#programmes" className="explore">
            <Mouse size={21} strokeWidth={1.3} />
            Explore Programmes
          </a>
          <div className="slide-controls">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                aria-label={"Show slide " + (i + 1)}
                aria-pressed={i === slide}
                className={"slide-dot " + (i === slide ? "active" : "")}
                onClick={() => {
                  setSlide(i);
                  setPlaying(false);
                }}
              />
            ))}
            {ready && (
              <button
                className="pause"
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                onClick={() => setPlaying(!playing)}
              >
                {playing ? <Pause size={13} /> : <Play size={13} />}
              </button>
            )}
          </div>
        </div>
      </section>
      <section className="stats" aria-label="Ingenium at a glance">
        <div className="container stats-grid">
          {[
            [CalendarDays, "2014", "Year founded"],
            [School, "24+", "Centres"],
            [MapPin, "4+", "States"],
            [Users, "20,000+", "Students"],
          ].map(([Icon, n, l]) => {
            const I = Icon as typeof School;
            return (
              <div className="stat" key={String(l)}>
                <I />
                <div>
                  <strong>{String(n)}</strong>
                  <small>{String(l)}</small>
                </div>
              </div>
            );
          })}
        </div>
        <p className="stats-source">Figures reported on Ingenium’s official Our Story page.</p>
      </section>
      <section className="section container" id="programmes">
        <SectionTitle
          eyebrow="A PLACE FOR EVERY STAGE"
          title="Our Schools"
          text="From first steps to big dreams. Find the right beginning for your child."
        />
        <ProgrammeCards />
      </section>
      <section className="ivory">
        <div className="section container split">
          <div className="about-photo reveal">
            <img
              src={images[3]}
              alt="AI-generated illustration of a teacher reading with children"
              loading="lazy"
              width="740"
              height="650"
            />
          </div>
          <div className="about-copy reveal">
            <Eyebrow>ABOUT INGENIUM</Eyebrow>
            <h2>
              Where Education
              <br />
              <em>Comes Alive!</em>
            </h2>
            <p>
              Every child sees the world a little differently. At Ingenium, we celebrate that
              difference.
            </p>
            <p>
              Our child-centric approach brings together personalised learning, caring educators and
              an inclusive environment — helping children develop not just as students, but as
              curious, confident individuals.
            </p>
            <a href="/about-us" className="text-link">
              Discover Ingenium
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <Pedagogy />
      <AdmissionSection />
      <ActivityGallery />
      <VisitSection />
      <section className="section container mascot">
        <img
          src={mascotImage}
          width="300"
          height="390"
          loading="lazy"
          alt="INU, Ingenium’s original koala mascot"
        />
        <div>
          <Eyebrow>A LITTLE FRIEND. A BIG HEART.</Eyebrow>
          <h2>
            Hello, <em>INU!</em>
          </h2>
          <p>
            A koala who loves to smile and hug. INU represents the care with which our teachers hold
            and guide children until they are ready to explore on their own.
          </p>
          <p>
            A child’s best friend. A companion for life. A reminder that at Ingenium, every child
            belongs.
          </p>
        </div>
      </section>
      <section className="ivory">
        <Testimonials />
      </section>
      <CampusGallery preview />
      <section className="franchise-banner">
        <div className="container">
          <Eyebrow>FOR EDUCATION ENTREPRENEURS</Eyebrow>
          <h2>
            Build a Future.
            <br />
            <em>Inspire a Generation.</em>
          </h2>
          <p>
            Turn your passion for education into a meaningful journey. Join Ingenium with
            curriculum, training, operational and marketing support.
          </p>
          <a href="/franchise" className="button gold">
            Explore Franchise Opportunities
            <ArrowRight size={17} />
          </a>
        </div>
      </section>
      <FAQ />
    </main>
  );
}
function Testimonials() {
  const [category, setCategory] = useState("Parents");
  const [index, setIndex] = useState(0);
  const quotes =
    category === "Parents"
      ? [
        {
          text: "Teachers are amazing. Every child is given attention to develop his or her confidence level. Extra curricular activities that you provide like Dance, Quiz events, Science experiments are really helpful for child development",
          name: "Sandeep Paka",
          role: "Parent · Ameenpur Ingenium branch",
        },
        {
          text: "The teachers and management are very supportive. There is good growth of children under them. Here children are encouraged to learn efficiently with concept clarity and keeping in mind the age of the students the lessons are planned in an interactive manner.",
          name: "Nausheen Alam",
          role: "Parent",
        },
      ]
      : [
        {
          text: "The service and support provided by the entire team is outstanding. Especially during the pandemic, the courage, support and strength they extended was tremendous.",
          name: "Ms. Anitha Sappidi",
          role: "Franchise Partner · Hafeezpet",
        },
        {
          text: "Team Ingenium is very friendly and cooperative. They provide support in all aspects. Their curriculum is child friendly, which is “Learn by Doing”.",
          name: "Teena Jaiswal",
          role: "Franchise Partner",
        },
      ];
  return (
    <section className="section container">
      <SectionTitle
        eyebrow="TRUSTED BY FAMILIES & EDUCATORS"
        title="Little stories. Lasting trust."
      />
      <div className="activity-filters">
        {["Parents", "Franchise Partners"].map((c) => (
          <button
            className={"filter " + (category === c ? "active" : "")}
            key={c}
            onClick={() => {
              setCategory(c);
              setIndex(0);
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="testimonial">
        <div className="quote-mark">“</div>
        <blockquote>{quotes[index]?.text}</blockquote>
        <div className="testimonial-name">{quotes[index]?.name}</div>
        <p className="availability">{quotes[index]?.role} · From the official Ingenium website</p>
        <div className="testimonial-controls">
          <button
            className="round-control"
            aria-label="Previous testimonial"
            onClick={() => setIndex((index + 1) % 2)}
          >
            <ChevronLeft size={16} />
          </button>
          <span>0{index + 1} / 02</span>
          <button
            className="round-control"
            aria-label="Next testimonial"
            onClick={() => setIndex((index + 1) % 2)}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
