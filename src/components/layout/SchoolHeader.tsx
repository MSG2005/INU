import { ResponsiveImage } from "@/components/common/ResponsiveImage";
import { useEffect, useState } from "react";

import { logo } from "@/data/school-images";
import { MapPin, Menu, X, ArrowRight } from "lucide-react";
export function SchoolHeader() {
  const [open, setOpen] = useState(false);
  const path = window.location.pathname;
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={path === "/" ? "site-header over-banner" : "site-header"}>
      <div className="nav-wrap">
        <a href="/" aria-label="Ingenium Schools home" className="brand">
          <ResponsiveImage src={logo.url} width="523"
            height="432"
            alt="Ingenium World School" />
        </a>
        <nav aria-label="Main navigation" className={open ? "navigation open" : "navigation"}>
          <a href="/" className={path === "/" ? "active" : undefined}>
            Home
          </a>
          <a href="/programmes">Programmes</a>
          <a href="/our-approach">Our Approach</a>
          <a href="/student-life">Student Life</a>
          <a href="/campus-visits">Campus Visits</a>
          <a href="/admissions">Admissions</a>
          <a href="/about-us">About Us</a>
          <a href="/franchise">School Franchises</a>
        </nav>
        <a href="/find-a-school" className="button nav-cta find-school-btn">
          <MapPin className="school-location-icon" aria-hidden="true" />

          {/* <span className="school-btn-divider" aria-hidden="true" /> */}

          <span>Find a School</span>

          <ArrowRight className="school-arrow-icon" aria-hidden="true" />
        </a>
        <button
          className="menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
