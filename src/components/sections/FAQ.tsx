
import { Eyebrow } from "@/components/common/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight } from "lucide-react";
export const faqs = [
  [
    "How do I enquire about admissions?",
    "Complete the admission enquiry form or call +91 99856 86222. The team can help you find a school and discuss programme availability and admission requirements.",
  ],
  [
    "Which programmes can I explore?",
    "Ingenium offers Foundation School programmes (Playgroup, Nursery, Junior KG and Senior KG), World School (Grades 1–7), and Daycare. Confirm age eligibility and availability with your preferred campus.",
  ],
  [
    "What is the Ingenium learning approach?",
    "Ingenium uses experiential, inquiry-based interactive, audio-visual and cooperative learning, together with behaviour management and life skills classes.",
  ],
  [
    "What does the curriculum focus on?",
    "The official curriculum describes CBSE curriculum with Cambridge Publication study books, inquiry-based learning, STEAM education, and social, emotional and ethical learning. Ask your campus about the curriculum for your child’s programme.",
  ],
  [
    "Can I visit a school before choosing it?",
    "Contact the admission team or your chosen centre to arrange a visit, meet the educators, explore classrooms and discuss admission requirements.",
  ],
  [
    "How can I explore a franchise partnership?",
    "Use the separate franchise enquiry form or call +91 76739 58222. Ingenium’s partnership support includes curriculum, training, operational and marketing assistance.",
  ],
];
export function FAQ() {
  return (
    <section className="section container faq-section">
      <div>
        <Eyebrow>HERE TO HELP</Eyebrow>
        <h2>
          A little clarity.
          <br />A lot of confidence.
        </h2>
        <p>Answers to help you make your next decision.</p>
        <a href="/admissions" className="text-link">
          Talk to our team
          <ArrowRight size={17} />
        </a>
      </div>
      <Accordion type="single" collapsible>
        {faqs.map(([q, a], i) => (
          <AccordionItem value={String(i)} key={q}>
            <AccordionTrigger>{q}</AccordionTrigger>
            <AccordionContent>{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
