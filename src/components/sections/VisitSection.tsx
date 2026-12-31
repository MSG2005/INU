import { ResponsiveImage } from "@/components/common/ResponsiveImage";

import { Eyebrow } from "@/components/common/SectionHeading";
import { schoolScenes } from "@/data/school-images";
import { ArrowRight } from "lucide-react";
export function VisitSection() {
  return (
    <section className="visit-section">
      <ResponsiveImage
        src={schoolScenes.spaces}
        width="1536"
        height="1024"
        loading="lazy"
        alt="AI-generated illustration of a welcoming classroom and courtyard"
      />
      <div className="container">
        <Eyebrow>CAMPUS VISITS</Eyebrow>
        <h2>
          Some things are best
          <br />
          <em>experienced in person.</em>
        </h2>
        <p>
          Step inside. Meet our teachers. See where your child’s
          <br />
          next chapter could begin.
        </p>
        <a href="/campus-visits" className="button gold">
          Plan a Campus Visit
          <ArrowRight size={17} />
        </a>
      </div>
    </section>
  );
}
