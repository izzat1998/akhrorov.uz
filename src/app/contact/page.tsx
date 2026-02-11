"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { personalInfo } from "@/data/cv";

// Sign up at https://formspree.io, create a form, and paste your form ID here
const FORMSPREE_ID = "YOUR_FORMSPREE_ID";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: i * 0.1 },
  }),
};

const contactLinks = [
  {
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/akhrorovamirbek",
    href: personalInfo.linkedin,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone.replace(/\s/g, "")}`,
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
        />
      </svg>
    ),
  },
  {
    label: "Location",
    value: personalInfo.location,
    href: undefined,
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError("");

    const form = e.currentTarget;

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        setError("Something went wrong. Please try emailing me directly.");
      }
    } catch {
      setError("Network error. Please try emailing me directly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-12 pb-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-navy mb-2">
          Contact
        </h1>
        <p className="text-navy/50 text-sm">
          Get in touch for research collaboration, consulting, or opportunities
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div id="contact-info" data-section="Contact Information" className="space-y-4">
          {contactLinks.map((link, i) => (
            <motion.div
              key={link.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <Card hover={!!link.href}>
                {link.href ? (
                  <a
                    href={link.href}
                    target={link.label === "LinkedIn" ? "_blank" : undefined}
                    rel={
                      link.label === "LinkedIn"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="flex items-center gap-4"
                  >
                    <div className="w-10 h-10 rounded-lg bg-wbblue/5 text-wbblue flex items-center justify-center shrink-0">
                      {link.icon}
                    </div>
                    <div>
                      <p className="text-xs text-navy/40 font-medium uppercase tracking-wider">
                        {link.label}
                      </p>
                      <p className="text-sm font-heading font-semibold text-navy">
                        {link.value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-wbblue/5 text-wbblue flex items-center justify-center shrink-0">
                      {link.icon}
                    </div>
                    <div>
                      <p className="text-xs text-navy/40 font-medium uppercase tracking-wider">
                        {link.label}
                      </p>
                      <p className="text-sm font-heading font-semibold text-navy">
                        {link.value}
                      </p>
                    </div>
                  </div>
                )}
              </Card>
            </motion.div>
          ))}

          {/* Download CV */}
          <motion.div
            custom={contactLinks.length}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <a
              href="/cv"
              className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-navy text-white font-heading font-semibold text-sm rounded-lg hover:bg-navy/90 transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                />
              </svg>
              View CV
            </a>
          </motion.div>
        </div>

        {/* Contact Form */}
        <motion.div
          id="contact-form"
          data-section="Send a Message"
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <Card hover={false}>
            <h2 className="text-lg font-heading font-bold text-navy mb-4">
              Send a Message
            </h2>

            {submitted && (
              <div className="mb-4 p-3 bg-success/10 text-success text-sm rounded-lg">
                Message sent successfully. I&apos;ll get back to you soon.
              </div>
            )}

            {error && (
              <div className="mb-4 p-3 bg-danger/10 text-danger text-sm rounded-lg">
                {error} at{" "}
                <a href={`mailto:${personalInfo.email}`} className="underline">
                  {personalInfo.email}
                </a>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-medium text-navy/60 uppercase tracking-wider mb-1.5"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-3 py-2.5 text-sm border border-navy/10 rounded-lg bg-light focus:outline-none focus:border-wbblue focus:ring-1 focus:ring-wbblue/20 transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-medium text-navy/60 uppercase tracking-wider mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-3 py-2.5 text-sm border border-navy/10 rounded-lg bg-light focus:outline-none focus:border-wbblue focus:ring-1 focus:ring-wbblue/20 transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-medium text-navy/60 uppercase tracking-wider mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-3 py-2.5 text-sm border border-navy/10 rounded-lg bg-light focus:outline-none focus:border-wbblue focus:ring-1 focus:ring-wbblue/20 transition-colors resize-none"
                  placeholder="How can I help you?"
                />
              </div>

              <button
                type="submit"
                disabled={sending || submitted}
                className="w-full px-6 py-3 bg-wbblue text-white font-heading font-semibold text-sm rounded-lg hover:bg-wbblue/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? "Sending..." : submitted ? "Sent" : "Send Message"}
              </button>
            </form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
