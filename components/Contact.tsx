"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CONTACT_EMAIL,
  CONTACT_LIMITS,
  sendContactMessage,
  type SendResult,
} from "@/lib/contact";

const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<"idle" | "sending" | SendResult>("idle");
  const [isReady, setIsReady] = useState(false);
  const errorRef = useRef<HTMLDivElement>(null);
  const isSending = status === "sending";
  const hasError = status === "failed" || status === "unknown";

  // Until React has taken over, pressing the button would reload the page and
  // lose the message, so the button stays off until then.
  useEffect(() => setIsReady(true), []);

  // On a phone the space under the button is usually below the screen.
  useEffect(() => {
    if (hasError) errorRef.current?.scrollIntoView({ block: "nearest" });
  }, [hasError]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;
    const botcheck = new FormData(e.currentTarget).has("botcheck");

    setStatus("sending");
    const result = await sendContactMessage({ ...formData, botcheck });
    // Keep what the visitor typed unless the message really went out.
    if (result === "sent") setFormData(EMPTY_FORM);
    setStatus(result);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // A new message is being written, so the last confirmation no longer applies.
    if (status === "sent") setStatus("idle");
  };

  return (
    <section id="contact" className="invert-theme py-16 lg:py-24">
      <div className="page grid gap-x-16 gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="section-title">Get In Touch</h2>
          <p className="mt-4 max-w-[28rem] text-lg text-muted">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
          <a
            href="mailto:afnersirait@gmail.com"
            className="text-link mt-9 inline-flex min-h-11 items-center font-display text-[1.75rem] font-semibold leading-tight sm:text-4xl"
          >
            afnersirait@gmail.com
          </a>
          <dl className="mt-8 grid max-w-[28rem] grid-cols-2 gap-6">
            <div>
              <dt className="text-muted">Phone</dt>
              <dd>
                <a href="tel:+6282314852166" className="text-link inline-flex min-h-11 items-center tabular-nums">
                  +6282314852166
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Location</dt>
              <dd className="flex min-h-11 items-center">Jakarta, Indonesia</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-1.5 block font-medium">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              readOnly={isSending}
              maxLength={CONTACT_LIMITS.name}
              value={formData.name}
              onChange={handleChange}
              className="field"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              readOnly={isSending}
              maxLength={CONTACT_LIMITS.email}
              value={formData.email}
              onChange={handleChange}
              className="field"
              placeholder="your.email@example.com"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="subject" className="mb-1.5 block font-medium">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              readOnly={isSending}
              maxLength={CONTACT_LIMITS.subject}
              value={formData.subject}
              onChange={handleChange}
              className="field"
              placeholder="What's this about?"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="message" className="mb-1.5 block font-medium">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              readOnly={isSending}
              maxLength={CONTACT_LIMITS.message}
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className="field"
              placeholder="Your message..."
            />
          </div>
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <Button
            type="submit"
            disabled={!isReady}
            aria-disabled={isSending}
            className="aria-disabled:cursor-wait aria-disabled:opacity-50 sm:col-span-2 sm:justify-self-start"
          >
            {isSending ? "Sending..." : "Send Message"}
          </Button>
          <div ref={errorRef} role="status" className="scroll-mb-24 sm:col-span-2">
            {hasError && (
              <p className="rounded-sm border border-foreground px-4 py-3">
                <strong className="font-semibold">
                  {status === "failed"
                    ? "Your message was not sent."
                    : "I couldn't confirm that your message was sent."}
                </strong>{" "}
                What you wrote is still in the form. Please try again, or email me at{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(formData.subject)}`}
                  className="text-link"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            )}
          </div>
        </form>
      </div>

      {/* Fixed to the screen, so it shows wherever the visitor has scrolled to.
          It stays until they close it or start a new message. */}
      <div role="status" className="fixed inset-x-4 top-[4.5rem] z-50 mx-auto max-w-md">
        {status === "sent" && (
          <div className="flex items-start gap-3 rounded-sm border border-background bg-foreground py-2 pl-4 pr-2 text-background shadow-2xl animate-in fade-in slide-in-from-top-4">
            <Check className="mt-2.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="flex-1 py-2">
              <strong className="block font-semibold">Message sent</strong>
              Thank you! I&apos;ll get back to you soon.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              aria-label="Close notification"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm transition-colors hover:bg-background/15 focus-visible:outline-background"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Contact;
