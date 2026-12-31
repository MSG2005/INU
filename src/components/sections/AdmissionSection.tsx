
import { Eyebrow } from "@/components/common/SectionHeading";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ArrowRight, Check } from "lucide-react";
export function AdmissionSection() {
  return (
    <section className="admission-section">
      <div className="container split">
        <div className="admission-copy">
          <Eyebrow>FOR PARENTS</Eyebrow>
          <h2>
            Find the Right School
            <br />
            for <em>Your Child.</em>
          </h2>
          <p>
            Every child’s journey is different. Discover a programme that feels right, meet our
            educators and experience the Ingenium difference.
          </p>
          <ul className="check-list">
            <li>
              <Check />
              Explore preschool, primary school & daycare
            </li>
            <li>
              <Check />
              Find your nearest Ingenium campus
            </li>
            <li>
              <Check />
              Get personal guidance from our team
            </li>
          </ul>
          <a href="/find-a-school" className="text-link light">
            Find a School
            <ArrowRight size={18} />
          </a>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
