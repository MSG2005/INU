import { ResponsiveImage } from "@/components/common/ResponsiveImage";
import { useState } from "react";
import {
  CalendarDays,
  School,
  MapPin,
  Users,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  Eyebrow,
  SectionTitle,
  ProgrammeCards,
  AdmissionSection,
  Pedagogy,
  VisitSection,
  FAQ,
  images,
  mascotImage,
} from "@/components/school";
import { ActivityGallery, CampusGallery } from "@/components/sections/SchoolExperiences";
import HeroCarousel from "@/components/sections/HeroCarousel";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function HomePage() {
  useScrollReveal();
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
      <HeroCarousel />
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
        
      </section>
      <section className="schools-showcase" id="programmes">
        <div className="schools-showcase-heading">
          <span>FIND YOUR CHILD’S PROGRAMME</span>
          <h2>Our Schools</h2>
        </div>

        <ProgrammeCards />
      </section>
      <section className="ivory">
        <div className="section container split">
          <div className="about-photo reveal">
            <ResponsiveImage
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
        <ResponsiveImage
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
