import { ResponsiveImage } from "@/components/common/ResponsiveImage";

import { logo } from "@/data/school-images";
import { CalendarDays, MapPin, Phone } from "lucide-react";
export function SchoolFooter() {
  return (
    <>
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <a href="/" aria-label="Ingenium Schools home" className="brand footer-brand">
              <ResponsiveImage
                src={logo.url}
                width="1023"
                height="762"
                loading="lazy"
                alt="Ingenium World School"
              />
            </a>
            <p>
              Discovering potentials.
              <br />
              Inspiring excellence.
            </p>
            <p className="footer-small">
              A world of possibility,
              <br />
              for every child.
            </p>
            <p className="footer-small">
              School-life images are AI-generated illustrations, not photographs of actual campuses
              or students.
            </p>
          </div>
          <div>
            <h3>About Ingenium</h3>
            <a href="/about-us">Our Story</a>
            <a href="/our-mission">Our Mission</a>
            <a href="/team">Leadership & Team</a>
            <a href="/curriculum">Curriculum</a>
          </div>
          <div>
            <h3>Explore</h3>
            <a href="/programmes">Our Programmes</a>
            <a href="/admissions">Admissions</a>
            <a href="/find-a-school">Find a School</a>
            <a href="/franchise">Franchise Opportunities</a>
            <a href="/gallery">Campus Gallery</a>
            <a href="/resources">Parent Resources</a>
            <a href="https://ingeniumschool.com/career">Careers</a>
          </div>
          <div>
            <h3>Let’s talk</h3>
            <a href="tel:+919985686222">Admissions: +91 99856 86222</a>
            <a href="tel:+917673958222">Franchise: +91 76739 58222</a>
            <a href="mailto:contact@ingeniumschool.com">contact@ingeniumschool.com</a>
            <p>
              Ingenium Edutech Pvt. Ltd.
              <br />
              6th Floor, Plot No. 20, HUDA Layout,
              <br />
              Nallagandla, Serilingampally,
              <br />
              Hyderabad, Telangana 500019.
            </p>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} Ingenium Schools. All rights reserved.</span>
          <a href="https://ingeniumschool.com/terms-of-use/">Terms of Use</a>
        </div>
      </footer>
      <div className="mobile-actions">
        <a href="tel:+919985686222">
          <Phone size={17} />
          Call
        </a>
        <a href="/find-a-school">
          <MapPin size={17} />
          Find a School
        </a>
        <a href="/admissions">
          <CalendarDays size={17} />
          Admissions
        </a>
      </div>
    </>
  );
}
