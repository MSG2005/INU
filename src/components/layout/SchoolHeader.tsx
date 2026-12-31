import { useEffect, useState } from "react";

import { logo } from "@/data/school-images";
import { MapPin, Menu, X } from "lucide-react";
export function SchoolHeader() {
  const [open, setOpen] = useState(false);
  const path = window.location.pathname;
  useEffect(() => setOpen(false), [path]);
  return (
    <header className={path === "/" ? "site-header over-banner" : "site-header"}>
      <div className="nav-wrap">
        <a href="/" aria-label="Ingenium Schools home" className="brand">
          <img src={logo.url} width="1023" height="762" alt="Ingenium World School" />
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
        <a href="/find-a-school" className="button navy nav-cta">
          <MapPin size={16} />
          Find a School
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
