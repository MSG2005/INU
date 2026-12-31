import { useEffect, useRef, useState } from "react";
import { Mouse, CalendarDays, ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/common/SectionHeading";
import { schoolScenes } from "@/data/school-images";
import { ResponsiveImage, imageSources } from "@/components/common/ResponsiveImage";

const heroSlides = [
  "/assets/banners/ingenium-banner-02.webp",
  schoolScenes.art,
  schoolScenes.reading,
  schoolScenes.science,
];

function preloadSlide(index: number, priority: "auto" | "low" = "auto"): Promise<void> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const src = heroSlides[index]!;
    const sources = imageSources(src);
    image.fetchPriority = priority;
    image.sizes = "100vw";
    if (sources) image.srcset = sources;
    image.onload = () =>
      image
        .decode()
        .catch(() => { })
        .then(resolve);
    image.onerror = () => reject(new Error("Banner could not load"));
    image.src = src;
  });
}

export default function HeroCarousel() {
  const [slide, setSlide] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [requested, setRequested] = useState<number | null>(null);
  const [cycle, setCycle] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [visible, setVisible] = useState(() => !document.hidden);
  const [inView, setInView] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onVisibility = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = (event: MediaQueryListEvent) => {
      if (event.matches) setPlaying(false);
    };
    motion.addEventListener("change", onMotion);
    const observer = new IntersectionObserver(([entry]) => setInView(!!entry?.isIntersecting));
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  // Request just the next slide after the first image is ready, not all slides on startup.
  useEffect(() => {
    if (!ready || !playing || !visible || !inView) return;
    const timer = window.setTimeout(() => {
      void preloadSlide((slide + 1) % heroSlides.length, "low").catch(() => { });
    }, 800);
    return () => window.clearTimeout(timer);
  }, [ready, playing, visible, inView, slide]);

  useEffect(() => {
    if (!ready || !playing || !visible || !inView || requested !== null) return;

    const timer = window.setTimeout(
      () => setRequested((slide + 1) % heroSlides.length),
      5000
    );

    return () => window.clearTimeout(timer);
  }, [ready, playing, visible, inView, slide, requested, cycle]);

  // Decode the requested file before switching; keep the current image if a load fails.
  useEffect(() => {
    if (requested === null) return;
    if (requested === slide) {
      setRequested(null);
      return;
    }
    let cancelled = false;
    void preloadSlide(requested)
      .then(() => {
        if (cancelled) return;
        setPrevious(slide);
        setSlide(requested);
        setRequested(null);
      })
      .catch(() => {
        if (!cancelled) {
          setRequested(null);
          setPlaying(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [requested, slide]);

  useEffect(() => {
    if (previous === null) return;
    const timer = window.setTimeout(() => setPrevious(null), 550);
    return () => window.clearTimeout(timer);
  }, [previous, slide]);

  return (
    <section
      ref={sectionRef}
      className={"hero " + (!playing || !visible || !inView ? "paused" : "")}
      aria-label="Welcome to Ingenium"
    >
      {previous !== null && previous !== slide && (
        <div className="hero-slide previous" aria-hidden="true">
          <ResponsiveImage src={heroSlides[previous]} sizes="100vw" loading="eager" alt="" />
        </div>
      )}
      <div key={slide} className={`hero-slide active ${previous !== null ? "entering" : ""}`}>
        <ResponsiveImage
          src={heroSlides[slide]}
          sizes="100vw"
          loading="eager"
          fetchPriority={slide === 0 ? "high" : "auto"}
          alt={`Ingenium Schools banner ${slide + 1}`}
          onLoad={() => setReady(true)}
          onError={() => setReady(true)}
          width={1920}
          height={720}
        />
      </div>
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
        {/* <a href="#programmes" className="explore">
          <Mouse size={21} strokeWidth={1.3} />
          Explore Programmes
        </a> */}
        <div className="slide-controls">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show slide ${i + 1}`}
              aria-pressed={slide === i}
              className={`slide-dot ${slide === i ? "active" : ""}`}
              onClick={() => {
                setRequested(i);
                setCycle((c) => c + 1);
              }}
            />
          ))}

        </div>
      </div>
    </section>
  );
}
