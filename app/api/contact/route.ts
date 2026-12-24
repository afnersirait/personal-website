import { createHash } from "node:crypto";
import { checkBotId } from "botid/server";
import { NextResponse } from "next/server";
import { CONTACT_EMAIL, CONTACT_LIMITS, type SendResult } from "@/lib/contact";

// Resend's shared sender works without a domain of our own, but only delivers to
// the address the Resend account was opened with. That is all this form needs.
// With a verified domain, set CONTACT_FROM to an address on it.
const DEFAULT_FROM = "Portfolio contact form <onboarding@resend.dev>";

// Shorter than the browser's own timeout, so the visitor gets this route's answer.
const TIMEOUT_MS = 10_000;

const EMAIL_PATTERN = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

const answer = (result: SendResult, status: number) => NextResponse.json({ result }, { status });

/** Returns the trimmed text, or null when it is missing, empty or too long. */
function readField(body: Record<string, unknown>, field: keyof typeof CONTACT_LIMITS) {
  const value = body[field];
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text && text.length <= CONTACT_LIMITS[field] ? text : null;
}

/**
 * Vercel BotID, an invisible captcha. It needs the matching <BotIdClient> in
 * app/layout.tsx and only works on Vercel, so other hosts have to switch it off
 * themselves. If the check can't run, the message is refused, not let through.
 */
async function isBlockedAsBot() {
  if (process.env.CONTACT_BOT_CHECK === "off") return false;
  try {
    return (await checkBotId()).isBot !== false;
  } catch (error) {
    console.error("Contact form: the bot check could not run.", error);
    return true;
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || body.botcheck) return answer("failed", 400);

  const name = readField(body, "name");
  const email = readField(body, "email");
  const subject = readField(body, "subject");
  const message = readField(body, "message");
  if (!name || !email || !subject || !message || !EMAIL_PATTERN.test(email)) {
    return answer("failed", 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set.");
    return answer("failed", 503);
  }

  if (await isBlockedAsBot()) return answer("failed", 403);

  const payload = JSON.stringify({
    from: process.env.CONTACT_FROM || DEFAULT_FROM,
    to: [CONTACT_EMAIL],
    reply_to: email,
    subject: `[Website] ${subject.replace(/\s+/g, " ")}`,
    text: `From: ${name.replace(/\s+/g, " ")} <${email}>\n\n${message}`,
  });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        // Retrying the same message after an unclear answer must not send it twice.
        "Idempotency-Key": createHash("sha256").update(payload).digest("hex"),
      },
      body: payload,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (response.ok) return answer("sent", 200);

    // The reason goes to the server log only. It never includes the visitor's message.
    const error = await response.json().catch(() => null);
    console.error(`Contact form: Resend answered ${response.status} (${error?.name ?? "no reason"}).`);
    // 409: an earlier try with the same message is still being handled.
    const isUnclear = response.status >= 500 || response.status === 409;
    return answer(isUnclear ? "unknown" : "failed", 502);
  } catch (error) {
    console.error("Contact form: no answer from Resend.", error instanceof Error ? error.name : "");
    return answer("unknown", 504);
  }
}
