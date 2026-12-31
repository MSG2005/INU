import { z } from "zod";
export const enquirySchema = z.object({
  kind: z.enum(["admission", "franchise"]),
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{10,20}$/, "Please enter a valid mobile number."),
  email: z.email("Please enter a valid email address.").max(254),
  location: z.string().trim().min(2, "Please enter your preferred location.").max(150),
  programme: z.string().min(1, "Please choose a programme.").max(100),
  consent: z.literal(true, { error: "Please agree to be contacted." }),
  trap: z.string().max(100).default(""),
});
