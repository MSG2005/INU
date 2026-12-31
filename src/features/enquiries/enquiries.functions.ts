import { enquirySchema } from "./enquiry-schema";
export async function submitEnquiry({ data }: { data: unknown }) {
  const parsed = enquirySchema.parse(data);
  const response = await fetch("/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(parsed),
  });
  if (!response.ok)
    return { ok: false, message: "Enquiry could not be saved. Please call our team." };
  return response.json() as Promise<{ ok: boolean; message: string }>;
}
