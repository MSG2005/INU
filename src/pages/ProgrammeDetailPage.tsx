import { ResponsiveImage } from "@/components/common/ResponsiveImage";

import { PageHero, programmes, EnquiryForm } from "@/components/school";
import content from "@/data/programme-content.json";
const detailSets: Record<string, string[]> = {
  "foundation-school": [
    "best-playgroup-in-hyderabad",
    "best-nursery-school-in-hyderabad",
    "best-junior-kg-in-hyderabad",
    "best-senior-kg-in-hyderabad",
  ],
  "world-school": ["grade-1-to-7"],
  daycare: ["ingenium-best-daycare-in-hyderabad"],
};
export default function ProgrammePage({ slug }: { slug: string }) {
  const p = programmes.find((item) => item.slug === slug);
  if (!p)
    return (
      <main className="section container">
        <h1>Programme not found</h1>
        <a href="/programmes">Explore our programmes</a>
      </main>
    );
  return (
    <main>
      <PageHero eyebrow={p.label} title={p.title} text={p.text} />
      <section className="section container">
        <ResponsiveImage
          src={p.image}
          width="1100"
          height="600"
          loading="lazy"
          alt={"AI-generated illustration: " + p.title}
          style={{ width: "100%", maxHeight: 480, borderRadius: 12 }}
        />
        <div className="article-content">
          {(detailSets[p.slug] ?? []).map((slug) => (
            <section key={slug} style={{ marginTop: 55 }}>
              {(content[slug as keyof typeof content] ?? "").split("\n\n").map((block, i) =>
                block.startsWith("## ") ? (
                  <h2 key={i}>{block.replace(/^## /, "")}</h2>
                ) : block.startsWith("- ") ? (
                  <ul key={i}>
                    {block
                      .split("\n")
                      .filter(Boolean)
                      .map((l, j) => (
                        <li key={j}>{l.replace(/^- /, "")}</li>
                      ))}
                  </ul>
                ) : block.startsWith("!") ||
                  block.startsWith("[") ||
                  block.startsWith("###") ? null : (
                  <p key={i}>{block}</p>
                ),
              )}
            </section>
          ))}
          <p>
            Confirm current programme availability, schedules and age eligibility with your
            preferred Ingenium campus.
          </p>
        </div>
      </section>
      <section className="ivory">
        <div className="section container split">
          <div>
            <h2>Let’s find their next beginning.</h2>
            <p>Enquire about {p.title} or arrange a campus visit.</p>
            <a href="/find-a-school" className="text-link">
              Find a school near you
            </a>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </main>
  );
}
