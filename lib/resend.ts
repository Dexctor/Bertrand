import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;

export const resend = apiKey ? new Resend(apiKey) : null;

export const CONTACT_EMAIL =
  process.env.CONTACT_EMAIL ?? "contact@bertrandrose.com";

export const FROM_EMAIL =
  process.env.FROM_EMAIL ?? "no-reply@bertrandrose.com";
