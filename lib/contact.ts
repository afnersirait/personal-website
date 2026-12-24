// Shared by the contact form and the API route that delivers it.

export const CONTACT_EMAIL = "afnersirait@gmail.com";

export const CONTACT_LIMITS = { name: 100, email: 254, subject: 150, message: 5000 } as const;

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot. Hidden from people, so only bots tick it. */
  botcheck: boolean;
}

/**
 * - `sent`: the email service accepted the message.
 * - `failed`: it was not sent.
 * - `unknown`: no usable answer came back, so it may or may not have gone out.
 */
export type SendResult = "sent" | "failed" | "unknown";

const TIMEOUT_MS = 15_000;

/** Called from the browser. */
export async function sendContactMessage(message: ContactMessage): Promise<SendResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message),
      signal: controller.signal,
    });
    const { result } = await response.json();
    return result === "sent" || result === "failed" ? result : "unknown";
  } catch {
    return "unknown";
  } finally {
    clearTimeout(timer);
  }
}
