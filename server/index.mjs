import { createServer } from "node:http";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
const schema = z.object({
  kind: z.enum(["admission", "franchise"]),
  name: z.string().trim().min(2).max(100),
  phone: z.string().regex(/^[+\d\s()-]{10,20}$/),
  email: z.email().max(254),
  location: z.string().trim().min(2).max(150),
  programme: z.string().min(1).max(100),
  consent: z.literal(true),
  trap: z.string().max(100).default(""),
});
createServer(async (req, res) => {
  const reply = (status, body) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(body));
  };
  if (req.method !== "POST" || req.url !== "/api/enquiries") return reply(404, { ok: false });
  try {
    let raw = "";
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 16000) return reply(413, { ok: false });
    }
    const parsed = schema.safeParse(JSON.parse(raw));
    if (!parsed.success || parsed.data.trap) return reply(400, { ok: false });
    const { kind, programme, trap, ...row } = parsed.data;
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY)
      return reply(503, { ok: false });
    const db = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await db
      .from(kind === "admission" ? "admission_enquiries" : "franchise_enquiries")
      .insert(kind === "admission" ? { ...row, programme } : row);
    if (error) return reply(502, { ok: false });
    return reply(200, {
      ok: true,
      message: "Your enquiry has been saved. Thank you for your interest in Ingenium.",
    });
  } catch {
    return reply(400, { ok: false });
  }
}).listen(3001, "127.0.0.1");
