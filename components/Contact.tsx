"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log("Form submitted:", formData);
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className="field"
              placeholder="Your message..."
            />
          </div>
          <Button type="submit" className="sm:col-span-2 sm:justify-self-start">
            Send Message
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
