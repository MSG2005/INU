import { useRef, useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowRight } from "lucide-react";
export function EnquiryForm({ kind = "admission" }: { kind?: "admission" | "franchise" }) {
  const [programme, setProgramme] = useState(kind === "franchise" ? "Franchise" : "");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const submitting = useRef(false);
  return (
    <form
      className="enquiry-form"
      aria-label={kind === "admission" ? "Admission enquiry" : "Franchise enquiry"}
      onSubmit={async (e) => {
        e.preventDefault();
        if (submitting.current || saved) return;
        submitting.current = true;
        setPending(true);
        setMessage("");
        const f = new FormData(e.currentTarget);
        try {
          const [{ enquirySchema }, { submitEnquiry }] = await Promise.all([
            import("@/features/enquiries/enquiry-schema"),
            import("@/features/enquiries/enquiries.functions"),
          ]);
          const parsed = enquirySchema.safeParse({
            kind,
            name: f.get("name"),
            phone: f.get("phone"),
            email: f.get("email"),
            location: f.get("location"),
            programme,
            consent: f.get("consent") === "on",
            trap: f.get("trap") ?? "",
          });
          if (!parsed.success) {
            setMessage(parsed.error.issues[0]?.message ?? "Please check your details.");
            return;
          }
          const result = await submitEnquiry({ data: parsed.data });
          setSaved(result.ok);
          setMessage(result.message);
        } catch {
          setMessage("Your enquiry could not be saved. Please try again or call our team.");
        } finally {
          submitting.current = false;
          setPending(false);
        }
      }}
    >
      <h3>
        {kind === "admission"
          ? "Your child’s next chapter starts here."
          : "Let’s start your school story."}
      </h3>
      <p className="form-intro">
        Tell us a little about yourself. We’ll help you take the next step.
      </p>
      <div className="form-grid">
        <label>
          {kind === "admission" ? "Parent or guardian name" : "Your name"}
          <input name="name" placeholder="Your full name" required minLength={2} maxLength={100} />
        </label>
        <label>
          Mobile number
          <input name="phone" type="tel" placeholder="Your mobile number" required maxLength={20} />
        </label>
        <label>
          Email address
          <input name="email" type="email" placeholder="you@example.com" required maxLength={254} />
        </label>
        <label>
          Preferred location
          <input
            name="location"
            placeholder="City or locality"
            required
            minLength={2}
            maxLength={150}
          />
        </label>
      </div>
      {kind === "admission" && (
        <div className="programme-field">
          <label id="programme-label">Programme</label>
          <Select value={programme} onValueChange={setProgramme}>
            <SelectTrigger aria-labelledby="programme-label">
              <SelectValue placeholder="Choose a programme" />
            </SelectTrigger>
            <SelectContent>
              {[
                "Playgroup",
                "Nursery",
                "Junior KG",
                "Senior KG",
                "Grade 1 to Grade 7",
                "Daycare",
                "Help me choose",
              ].map((p) => (
                <SelectItem value={p} key={p}>
                  {p}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
      <label className="consent">
        <input type="checkbox" name="consent" required />I agree to be contacted by Ingenium about
        this enquiry.
      </label>
      <input
        type="text"
        name="trap"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="trap"
      />
      <button className="button gold submit" disabled={pending || saved} type="submit">
        {pending
          ? "Saving your enquiry…"
          : kind === "admission"
            ? "Submit Admission Enquiry"
            : "Submit Franchise Enquiry"}
        <ArrowRight size={17} />
      </button>
      {message && (
        <p className="form-message" role="status">
          {message}
        </p>
      )}
      <p className="form-note">
        Prefer a conversation?{" "}
        <a href={kind === "admission" ? "tel:+919985686222" : "tel:+917673958222"}>
          {kind === "admission" ? "+91 99856 86222" : "+91 76739 58222"}
        </a>
      </p>
    </form>
  );
}
