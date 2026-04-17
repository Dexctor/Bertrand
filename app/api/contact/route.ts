import { NextResponse } from "next/server";
import { z } from "zod";
import { resend, CONTACT_EMAIL, FROM_EMAIL } from "@/lib/resend";

const schema = z.object({
  name: z.string().min(2),
  stageName: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  projectType: z.string().min(1),
  date: z.string().optional(),
  location: z.string().optional(),
  message: z.string().min(10),
});

export async function POST(req: Request) {
  let payload;
  try {
    payload = schema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  if (!resend) {
    // No API key configured — log to server, return 200 so local dev still works.
    console.info("[contact] RESEND_API_KEY missing, logging submission:", payload);
    return NextResponse.json({ ok: true, delivered: false });
  }

  const subject = `Nouveau contact — ${payload.projectType} (${payload.name})`;
  const text = `Nom : ${payload.name}
Nom de scène : ${payload.stageName ?? "—"}
Email : ${payload.email}
Téléphone : ${payload.phone ?? "—"}
Type : ${payload.projectType}
Date : ${payload.date ?? "—"}
Lieu : ${payload.location ?? "—"}

Message :
${payload.message}`;

  try {
    await resend.emails.send({
      from: FROM_EMAIL,
      to: CONTACT_EMAIL,
      replyTo: payload.email,
      subject,
      text,
    });
    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error("[contact] resend error", err);
    return NextResponse.json({ error: "Send failed" }, { status: 500 });
  }
}
