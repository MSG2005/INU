import { lazy, Suspense, useEffect } from "react";
import { pageInfo } from "@/data/page-info";
import { SchoolHeader } from "@/components/layout/SchoolHeader";
import { SchoolFooter } from "@/components/layout/SchoolFooter";
import { programmes } from "@/data/programmes";
const HomePage = lazy(() => import("@/pages/HomePage"));
const ProgrammeDetailPage = lazy(() => import("@/pages/ProgrammeDetailPage"));
const StandardPage = lazy(() =>
  import("@/pages/StandardPage").then((m) => ({ default: m.StandardPage })),
);
const pages: Record<string, { title: string; description: string }> = {
  "/about-us": { title: "Our Story | Ingenium Schools", description: pageInfo["about-us"]!.text },
  "/admissions": {
    title: "Admissions | Ingenium Schools",
    description: pageInfo["admissions"]!.text,
  },
  "/campus-visits": {
    title: "Campus Visits | Ingenium Schools",
    description: pageInfo["campus-visits"]!.text,
  },
  "/curriculum": {
    title: "Curriculum | Ingenium Schools",
    description: pageInfo["curriculum"]!.text,
  },
  "/find-a-school": {
    title: "Find a School | Ingenium Schools",
    description: pageInfo["find-a-school"]!.text,
  },
  "/franchise": {
    title: "Franchise Opportunities | Ingenium Schools",
    description: pageInfo["franchise"]!.text,
  },
  "/gallery": {
    title: "Campus Gallery | Ingenium Schools",
    description: pageInfo["gallery"]!.text,
  },
  "/": {
    title: "Ingenium Schools | Discovering Potentials. Inspiring Excellence.",
    description:
      "Explore Ingenium preschool, primary education and daycare. Find your nearest school, discover our learning approach and enquire about admissions.",
  },
  "/our-approach": {
    title: "Our Approach | Ingenium Schools",
    description: pageInfo["our-approach"]!.text,
  },
  "/our-mission": {
    title: "Vision & Mission | Ingenium Schools",
    description: pageInfo["our-mission"]!.text,
  },
  "/programmes": {
    title: "Our Programmes | Ingenium Schools",
    description: pageInfo["programmes"]!.text,
  },
  "/resources": {
    title: "Parent Resources | Ingenium Schools",
    description: pageInfo["resources"]!.text,
  },
  "/student-life": {
    title: "Student Life | Ingenium Schools",
    description: pageInfo["student-life"]!.text,
  },
  "/team": { title: "Leadership & Team | Ingenium Schools", description: pageInfo["team"]!.text },
};
export default function App() {
  const path = location.pathname.replace(/\/+$/, "") || "/";
  const slug = /^\/programmes\/([^/]+)$/.exec(path)?.[1];
  const programme = programmes.find((p) => p.slug === slug);
  const meta =
    (Object.hasOwn(pages, path) ? pages[path] : undefined) ??
    (programme
      ? { title: programme.title + " | Ingenium Schools", description: programme.text }
      : {
          title: "Page not found | Ingenium Schools",
          description: "Find your next step at Ingenium Schools.",
        });
  useEffect(() => {
    document.title = meta.title;
    for (const [attribute, key, content] of [
      ["name", "description", meta.description],
      ["property", "og:title", meta.title],
      ["property", "og:description", meta.description],
      ["property", "og:type", "website"],
      ["name", "twitter:card", "summary_large_image"],
    ] as const) {
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.append(tag);
      }
      tag.content = content;
    }
  }, [meta.title, meta.description]);
  return (
    <>
      <SchoolHeader />
      <Suspense
        fallback={
          <main className="section container" role="status" aria-live="polite">
            Loading page…
          </main>
        }
      >
        {path === "/" ? (
          <HomePage />
        ) : slug ? (
          <ProgrammeDetailPage slug={slug} />
        ) : Object.hasOwn(pages, path) ? (
          <StandardPage page={path.slice(1) as keyof typeof pageInfo} />
        ) : (
          <main className="section container">
            <h1>Page not found</h1>
            <a href="/">Go home</a>
          </main>
        )}
      </Suspense>
      <SchoolFooter />
    </>
  );
}
