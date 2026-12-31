import { describe, it, expect } from "vitest";
import { enquirySchema } from "../features/enquiries/enquiry-schema";
const valid = {
  kind: "admission",
  name: "Test Parent",
  phone: "9985686222",
  email: "parent@example.com",
  location: "Nallagandla",
  programme: "Nursery",
  consent: true,
};
describe("Enquiry rules", () => {
  it("requires contact consent", () =>
    expect(enquirySchema.safeParse({ ...valid, consent: false }).success).toBe(false));
  it("rejects invalid mobile numbers", () =>
    expect(enquirySchema.safeParse({ ...valid, phone: "123" }).success).toBe(false));
  it("requires a programme", () =>
    expect(enquirySchema.safeParse({ ...valid, programme: "" }).success).toBe(false));
  it("keeps franchise and admission separate", () => {
    expect(enquirySchema.parse(valid).kind).toBe("admission");
    expect(enquirySchema.parse({ ...valid, kind: "franchise" }).kind).toBe("franchise");
  });
});
