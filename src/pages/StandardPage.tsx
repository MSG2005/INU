import { useState } from "react";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import {
  PageHero,
  ProgrammeCards,
  Pedagogy,
  FAQ,
  EnquiryForm,
  Eyebrow,
  images,
  schoolScenes,
  approaches,
} from "@/components/school";
import { ActivityGallery, CampusGallery } from "@/components/sections/SchoolExperiences";
import centres from "@/data/centres.json";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
export const pageInfo: Record<string, { title: string; eyebrow: string; text: string }> = {
  programmes: {
    title: "Every stage. A world of possibility.",
    eyebrow: "OUR SCHOOLS & DAYCARE",
    text: "Discover preschool, primary education and daycare that puts your child at the heart of every learning experience.",
  },
  "our-approach": {
    title: "Curiosity today. Confidence for life.",
    eyebrow: "OUR APPROACH",
    text: "Holistic, child-centric education that nurtures independent thinkers through discovery, care and hands-on learning.",
  },
  "about-us": {
    title: "Where Education Comes Alive!",
    eyebrow: "OUR STORY",
    text: "Since 2014, Ingenium has been nurturing young minds and helping children discover the extraordinary in themselves.",
  },
  curriculum: {
    title: "Learning that connects to life.",
    eyebrow: "ACADEMICS & CURRICULUM",
    text: "A balanced education that brings together academic learning, inquiry, creativity and social-emotional development.",
  },
  "student-life": {
    title: "Room to discover who you can be.",
    eyebrow: "STUDENT LIFE",
    text: "Creative arts, clubs, discovery and physical activities — because learning is bigger than a classroom.",
  },
  gallery: {
    title: "A glimpse into their everyday wonder.",
    eyebrow: "CAMPUS GALLERY",
    text: "Discover AI-generated illustrations of school life, not photographs of actual Ingenium campuses or students.",
  },
  admissions: {
    title: "Their next chapter starts with you.",
    eyebrow: "ADMISSIONS",
    text: "Explore your options, ask your questions and find the right Ingenium programme for your child.",
  },
  "campus-visits": {
    title: "Experience Ingenium in person.",
    eyebrow: "CAMPUS VISITS",
    text: "Meet the people, explore the spaces and discover the learning environment that could shape your child’s future.",
  },
  "find-a-school": {
    title: "A new beginning, closer to home.",
    eyebrow: "FIND A SCHOOL",
    text: "Search the official Ingenium centre directory and connect with a school near you.",
  },
  franchise: {
    title: "Build a Future. Inspire a Generation.",
    eyebrow: "FRANCHISE OPPORTUNITIES",
    text: "Bring your passion for education to life with Ingenium’s established brand and comprehensive partnership support.",
  },
  "our-mission": {
    title: "Nurturing minds. Inspiring futures.",
    eyebrow: "VISION & MISSION",
    text: "Explore the principles behind Ingenium’s child-centric and inclusive learning environment.",
  },
  team: {
    title: "The people behind the possibilities.",
    eyebrow: "LEADERSHIP & TEAM",
    text: "Educators and education entrepreneurs united by a genuine love for children and a passion for meaningful learning.",
  },
  resources: {
    title: "A little guidance for the journey.",
    eyebrow: "PARENT RESOURCES",
    text: "Explore verified information about learning, school life and choosing the right programme.",
  },
};
export function StandardPage({ page }: { page: string }) {
  const info = pageInfo[page]!;
  return (
    <main>
      <PageHero {...info} />
      {page === "programmes" ? (
        <section className="section container">
          <ProgrammeCards />
          <div className="article-content" style={{ marginTop: 50 }}>
            <h2>A thoughtful beginning at every stage</h2>
            <p>
              Foundation School includes Playgroup, Nursery, Junior KG and Senior KG. World School
              offers Grades 1–7. Ingenium Daycare provides a nurturing environment for learning,
              play and care.
            </p>
            <p>
              Ask your preferred school about programme availability, age eligibility, schedules and
              admission requirements.
            </p>
          </div>
        </section>
      ) : page === "our-approach" ? (
        <>
          <Pedagogy />
          <CurriculumContent />
        </>
      ) : page === "student-life" ? (
        <ActivityGallery />
      ) : page === "gallery" ? (
        <CampusGallery />
      ) : page === "admissions" ? (
        <section className="section container split">
          <div>
            <Eyebrow>LET’S FIND THEIR PLACE</Eyebrow>
            <h2>
              Small steps.
              <br />A bright beginning.
            </h2>
            <p>
              Start with an enquiry. Our team can help you explore programmes, choose a campus and
              discuss the requirements for your child.
            </p>
            <ol className="article-content">
              <li>Choose a programme and preferred location.</li>
              <li>Connect with the admission team.</li>
              <li>Arrange a campus visit.</li>
              <li>Discuss age eligibility, documents and fees with the school.</li>
            </ol>
            <a href="tel:+919985686222" className="text-link">
              <Phone size={17} />
              +91 99856 86222
            </a>
          </div>
          <EnquiryForm />
        </section>
      ) : page === "find-a-school" ? (
        <Locator />
      ) : page === "franchise" ? (
        <Franchise />
      ) : page === "curriculum" ? (
        <CurriculumContent />
      ) : page === "campus-visits" ? (
        <VisitPage />
      ) : page === "about-us" ? (
        <AboutPage />
      ) : page === "our-mission" ? (
        <MissionPage />
      ) : page === "team" ? (
        <TeamPage />
      ) : (
        <Resources />
      )}
      {["admissions", "campus-visits", "resources"].includes(page) && <FAQ />}
    </main>
  );
}
function AboutPage() {
  return (
    <>
      <section className="section container split">
        <img
          src={images[3]}
          width="720"
          height="600"
          loading="lazy"
          alt="AI-generated illustration of a teacher reading with children"
          style={{ borderRadius: 12 }}
        />
        <div className="about-copy">
          <Eyebrow>THE INGENIUM STORY</Eyebrow>
          <h2>
            Every child is unique.
            <br />
            <em>So is their journey.</em>
          </h2>
          <p>
            The Ingenium story began with the opening of its first preschool in 2014. The official
            Our Story page reports more than 24 centres, a presence in more than 4 states, and
            20,000 plus students.
          </p>
          <p>
            Ingenium celebrates diversity and creates an inclusive culture where children from
            different backgrounds feel valued and supported. Educators work with students to
            understand their strengths and develop personalised learning experiences.
          </p>
          <p>
            The school’s holistic approach supports physical, personal and emotional well-being
            alongside academic growth. Annual inspections consider infrastructure, safety provisions
            and classroom outcomes to support continual improvement.
          </p>
          <a href="/our-mission" className="text-link">
            Our Vision & Mission
            <ArrowRight size={17} />
          </a>
        </div>
      </section>
      <Pedagogy />
    </>
  );
}
function CurriculumContent() {
  return (
    <section className="section container">
      <div className="split">
        <div>
          <Eyebrow>ACADEMICS & CURIOSITY</Eyebrow>
          <h2>
            Understanding more.
            <br />
            <em>Discovering together.</em>
          </h2>
          <p>
            Ingenium’s official curriculum describes CBSE curriculum with Cambridge Publication
            study books. Inquiry-based and experiential learning develop analytical skills through
            observation and experimentation.
          </p>
          <p>
            The balanced curriculum supports physical, intellectual, linguistic, social and
            emotional development. Interactive sessions encourage children to ask questions,
            understand how concepts apply across subjects, and learn collaboratively.
          </p>
        </div>
        <img
          src={images[1]}
          width="720"
          height="600"
          alt="AI-generated illustration of children exploring science"
          loading="lazy"
          style={{ borderRadius: 12 }}
        />
      </div>
      <div className="detail-programmes">
        <div className="detail-block">
          <h3>STEAM Education</h3>
          <p>
            Science, Technology, Engineering, Arts and Mathematics come together through
            interdisciplinary learning modules. The Ingenium STEAM kit helps children connect
            concepts to real-world problems and develop creativity and collaborative
            problem-solving.
          </p>
        </div>
        <div className="detail-block">
          <h3>Social, Emotional & Ethical Learning</h3>
          <p>
            SEE Learning focuses on awareness, compassion and engagement, considered across
            personal, social and interconnected systems. Faculty development supports its
            integration into classroom experiences.
          </p>
        </div>
        <div className="detail-block">
          <h3>Multiple Intelligence Approach</h3>
          <p>
            A guided exploration journey recognises different learning strengths. Activity-based
            education, interactive questioning and team assignments help learners observe, explore,
            hypothesise and reflect.
          </p>
        </div>
        <div className="detail-block">
          <h3>Beyond academics</h3>
          <p>
            The official curriculum includes language learning, art, music, drama and sports.
            Confirm activities and resources available for your child’s programme with the campus.
          </p>
        </div>
      </div>
      <div style={{ textAlign: "center", marginTop: 40 }}>
        <a href="/admissions" className="button navy">
          Discuss your child’s programme
          <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}
function Locator() {
  const [q, updateQ] = useState(() => new URLSearchParams(location.search).get("q") ?? "");
  const [type, updateType] = useState(() => new URLSearchParams(location.search).get("type") ?? "All programmes");
  function updateSearch(key: string, value: string) {
    const url = new URL(location.href);
    url.searchParams.set(key, value);
    history.replaceState(null, "", url);
  }
  const setQ = (value: string) => { updateQ(value); updateSearch("q", value); };
  const setType = (value: string) => { updateType(value); updateSearch("type", value); };
  const matches = centres.filter(
    (c) =>
      (c.name + " " + c.address).toLowerCase().includes(q.toLowerCase()) &&
      (type === "All programmes" ||
        (type === "World School"
          ? c.type === "World School"
          : type === "Daycare"
            ? c.name.toLowerCase().includes("daycare")
            : c.type === "Preschool")),
  );
  return (
    <section className="section container">
      <div className="locator-search">
        <input
          aria-label="Search city or locality"
          placeholder="Search city or locality, e.g. Nallagandla"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <Select value={type} onValueChange={setType}>
          <SelectTrigger aria-label="Filter school programme" className="w-full sm:w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {["All programmes", "World School", "Preschool", "Daycare"].map((p) => (
              <SelectItem value={p} key={p}>
                {p}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <p>{matches.length} centres found · Directory sourced from Ingenium’s official website.</p>
      <div className="centre-grid">
        {matches.map((c) => (
          <article className="centre-card" key={c.name}>
            <span className="centre-type">{c.type}</span>
            <h3>{c.name}</h3>
            <p>
              <MapPin
                size={15}
                style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }}
              />
              {c.address || "Contact the centre for its complete address."}
            </p>
            <a href={"tel:+91" + c.phone}>
              <Phone
                size={14}
                style={{ display: "inline", verticalAlign: "middle", marginRight: 6 }}
              />
              {c.phone}
            </a>
            <div className="centre-actions">
              {c.address && (
                <a
                  href={
                    "https://www.google.com/maps/search/?api=1&query=" +
                    encodeURIComponent(c.name + " " + c.address)
                  }
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  Get Directions
                </a>
              )}
              <a href="/admissions" className="text-link">
                Admission Enquiry
              </a>
            </div>
          </article>
        ))}
      </div>
      {matches.length === 0 && (
        <p>No matching schools. Try another locality or call +91 99856 86222.</p>
      )}
      <p className="availability">
        Some official directory entries provide a locality only. Call the centre to confirm the
        exact address, programmes and visit availability.
      </p>
    </section>
  );
}
function Franchise() {
  return (
    <>
      <section className="section container split">
        <div>
          <Eyebrow>YOUR PASSION. OUR PARTNERSHIP.</Eyebrow>
          <h2>
            A meaningful journey
            <br />
            <em>in education.</em>
          </h2>
          <p>
            Ingenium’s franchise opportunity brings together an established educational brand, a
            researched curriculum and guidance from a team experienced as both franchisees and
            franchisors.
          </p>
          <p>
            Partners receive support to create a joyful, interactive learning environment that
            nurtures creativity, critical thinking and holistic development.
          </p>
          <a href="tel:+917673958222" className="text-link">
            Franchise Enquiry: +91 76739 58222
          </a>
        </div>
        <img
          src={schoolScenes.spaces}
          width="720"
          height="600"
          loading="lazy"
          alt="AI-generated illustration of a welcoming school classroom"
          style={{ borderRadius: 12 }}
        />
      </section>
      <section className="franchise-form-section">
        <div className="section container split">
          <div>
            <Eyebrow>SUPPORT AT EVERY STEP</Eyebrow>
            <h2>Build with confidence.</h2>
            <ul className="article-content">
              <li>Established educational brand</li>
              <li>Researched curriculum and learning resources</li>
              <li>Teacher training and orientation</li>
              <li>Operational guidance and technical support</li>
              <li>Marketing assistance</li>
            </ul>
            <p>
              Discuss location suitability, requirements, investment and the partnership process
              directly with the franchise team. Admission and franchise enquiries are handled
              separately.
            </p>
          </div>
          <EnquiryForm kind="franchise" />
        </div>
      </section>
    </>
  );
}
function VisitPage() {
  return (
    <section className="section container">
      <div className="split">
        <div>
          <Eyebrow>COME AND SAY HELLO</Eyebrow>
          <h2>
            See the spaces.
            <br />
            <em>Feel the difference.</em>
          </h2>
          <p>
            A school visit is a chance to meet the teaching team, explore classrooms, understand
            programmes and discuss your child’s needs.
          </p>
          <p>
            Contact your preferred campus or the admission team to arrange a visit. Your enquiry
            requests a conversation; visit dates are confirmed by the school.
          </p>
          <a href="/admissions" className="button navy">
            Request a Campus Visit
            <ArrowRight size={17} />
          </a>
          <div style={{ marginTop: 22 }}>
            <a href="/find-a-school" className="text-link">
              Find your nearest school
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
        <img
          src={schoolScenes.spaces}
          alt="AI-generated illustration of a welcoming classroom and courtyard"
          width="720"
          height="600"
          loading="lazy"
          style={{ borderRadius: 12 }}
        />
      </div>
      <h2 style={{ marginTop: 70 }}>Good questions to bring along.</h2>
      <div className="visit-questions">
        {[
          [
            "Learning & development",
            "How do you adapt learning to different strengths? How do parents hear about progress?",
          ],
          [
            "A day at school",
            "What does a typical school day look like? Which activities are available here?",
          ],
          [
            "Care & environment",
            "How do you support children settling into school? What safety and care arrangements are in place?",
          ],
          [
            "Admissions & programmes",
            "What are the age requirements, schedules, fees and documents for my chosen programme?",
          ],
        ].map(([t, p]) => (
          <div key={t}>
            <h3>{t}</h3>
            <p>{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
function MissionPage() {
  return (
    <section className="section container article-content">
      <h2>Child-centric, inclusive and holistic.</h2>
      <p>
        Ingenium’s official educational philosophy values each child’s unique strengths and learning
        needs. Personalised learning and an inclusive environment support a sense of belonging and
        empower young learners.
      </p>
      <p>
        The school describes its approach as aligned with the National Education Policy 2020,
        emphasizing holistic development, multidisciplinary learning, skill development and
        technology integration.
      </p>
      <h2>Growing beyond the classroom.</h2>
      <p>
        Experiential learning encourages curiosity and discoveries. Caring teachers guide children
        as learners and as individuals, with attention to physical, personal and emotional
        well-being.
      </p>
      <a href="/our-approach" className="text-link">
        Explore the learning approach
        <ArrowRight size={17} />
      </a>
      <p style={{ marginTop: 35 }}>
        Read the complete official{" "}
        <a href="https://ingeniumschool.com/our-mission/">Vision & Mission</a> statement.
      </p>
    </section>
  );
}
function TeamPage() {
  return (
    <section className="section container split">
      <img
        src={images[3]}
        width="720"
        height="600"
        alt="AI-generated illustration of a teacher and children"
        loading="lazy"
        style={{ borderRadius: 12 }}
      />
      <div>
        <h2>
          Educators who care.
          <br />
          <em>Guides who inspire.</em>
        </h2>
        <p>
          Ingenium’s teachers work closely with children to recognise individual strengths and
          support different learning styles. The official franchise information describes a team of
          education entrepreneurs with experience in curriculum and child development.
        </p>
        <p>
          Faculty professional development supports the social, emotional and ethical learning
          framework. Connect with a campus to meet its teaching team.
        </p>
        <a className="text-link" href="https://ingeniumschool.com/team/">
          Meet the official leadership team
          <ArrowRight size={17} />
        </a>
        <div style={{ marginTop: 25 }}>
          <a href="/campus-visits" className="button navy">
            Meet your campus team
          </a>
        </div>
      </div>
    </section>
  );
}
function Resources() {
  return (
    <section className="section container">
      <div className="detail-programmes">
        {(
          [
            [
              "Choosing a programme",
              "Understand preschool, primary education and daycare options.",
              "/programmes",
            ],
            [
              "Understanding learning",
              "Explore inquiry-based learning, STEAM and social-emotional education.",
              "/curriculum",
            ],
            [
              "Planning a school visit",
              "Helpful questions to ask when you meet a school team.",
              "/campus-visits",
            ],
            [
              "Life beyond the classroom",
              "Discover creative expression, clubs and physical activities.",
              "/student-life",
            ],
          ] as const
        ).map(([t, p, url]) => (
          <article className="detail-block" key={t}>
            <h3>{t}</h3>
            <p>{p}</p>
            <a href={url} className="text-link">
              Explore this guide
              <ArrowRight size={17} />
            </a>
          </article>
        ))}
      </div>
      <p className="availability">
        Only verified educational content is included. Unrelated and suspicious articles from the
        original site have not been migrated.
      </p>
    </section>
  );
}
