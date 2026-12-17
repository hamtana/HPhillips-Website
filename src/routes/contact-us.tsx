import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact-us")({
  head: () => ({
    meta: [
      { title: "Contact Us | Phillips Music and Tech" },
      {
        name: "description",
        content:
          "Contact Phillips Music and Tech for software development, automation, live sound, and audio production enquiries.",
      },
      {
        property: "og:title",
        content: "Contact Us | Phillips Music and Tech",
      },
      {
        property: "og:description",
        content:
          "Get in touch to discuss your project requirements and collaboration opportunities.",
      },
      { property: "og:type", content: "website" },
      {
        property: "og:url",
        content: "https://phillipsmusictech.co.nz/contact-us",
      },
      { property: "og:image", content: "/logo/Logo-V3.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Contact Us | Phillips Music and Tech",
      },
      {
        name: "twitter:description",
        content: "Reach out for software, sound, and production services.",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://phillipsmusictech.co.nz/contact-us",
      },
    ],
  }),
  component: ContactUsPage,
});

type SubmitState = "idle" | "submitting" | "success" | "error";

function ContactUsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitState>("idle");
  const [feedback, setFeedback] = useState("");
  const [touched, setTouched] = useState({ name: false, email: false, message: false });
  const [emailValid, setEmailValid] = useState(false);

  const fieldState = {
    name: touched.name ? (name.trim().length > 1 ? "valid" : "invalid") : undefined,
    email: touched.email ? (email.trim().length > 3 && emailValid ? "valid" : "invalid") : undefined,
    message: touched.message ? (message.trim().length > 8 ? "valid" : "invalid") : undefined,
  };

  const canSubmit = useMemo(() => {
    return (
      name.trim().length > 1 &&
      email.trim().length > 3 &&
      message.trim().length > 8
    );
  }, [email, message, name]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit || status === "submitting") {
      return;
    }

    setStatus("submitting");
    setFeedback("Sending your message...");

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || "Message delivery failed");
      }

      setStatus("success");
      setFeedback(payload.message || "Message sent successfully");

      setName("");
      setEmail("");
      setMessage("");
      setTouched({ name: false, email: false, message: false });
      setEmailValid(false);
    } catch (error) {
      setStatus("error");
      const errorMessage =
        error instanceof Error
          ? error.message
          : "I couldn’t send your message right now. Please try again in a moment.";

      setFeedback(errorMessage);
    }
  }

  return (
    <main id="main-content" className="page-wrap px-4 py-12">
      <section className="panel p-6 sm:p-8">
        <p className="kicker mb-2">Contact Us</p>
        <h1 className="display-title mb-4 text-4xl font-bold text-[var(--ink)] sm:text-5xl">
          Let&apos;s talk about your next project.
        </h1>
        <p className="max-w-3xl text-base leading-8 text-[var(--ink-soft)]">
          Have a project in mind or want to collaborate? Feel free to reach out.
          I&apos;m always open to discussing software, live sound, and
          production opportunities.
        </p>
      </section>

      <section className="mt-8 grid gap-5 lg:grid-cols-[1.45fr_1fr] grid-bg relative">
        <div className="scanline" />
        <form
          onSubmit={onSubmit}
          aria-busy={status === "submitting"}
          className="panel p-5 sm:p-6"
        >
          <div className="grid gap-4">
            <label className="grid gap-1 text-sm font-semibold text-[var(--ink)]">
              Name
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                data-state={fieldState.name}
                aria-invalid={fieldState.name === "invalid" || undefined}
                className="contact-field"
                placeholder="Your name"
              />
            </label>

            <label className="grid gap-1 text-sm font-semibold text-[var(--ink)]">
              Email
              <input
                required
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setEmailValid(event.currentTarget.validity.valid);
                }}
                onBlur={(event) => {
                  setTouched((prev) => ({ ...prev, email: true }));
                  setEmailValid(event.currentTarget.validity.valid);
                }}
                data-state={fieldState.email}
                aria-invalid={fieldState.email === "invalid" || undefined}
                className="contact-field"
                placeholder="you@domain.com"
              />
            </label>

            <label className="grid gap-1 text-sm font-semibold text-[var(--ink)]">
              Message
              <textarea
                required
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                rows={6}
                data-state={fieldState.message}
                aria-invalid={fieldState.message === "invalid" || undefined}
                className="contact-field"
                placeholder="Tell me about your project, timeline, and goals."
              />
            </label>

            <button
              type="submit"
              disabled={!canSubmit || status === "submitting"}
              data-state={status}
              className="button-primary contact-submit mt-2 w-fit box-glow"
            >
              {status === "submitting" ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>

        <aside className="panel p-5 sm:p-6 grid-bg relative">
          <div className="scanline" />
          <h2 className="mb-2 text-lg font-semibold text-[var(--ink)]">
            Contact Notes
          </h2>
          <p className="mb-4 text-sm text-[var(--ink-soft)]">
            You can also email directly at hamish@phillipsmusictech.co.nz.
          </p>
          <p className="mb-2 text-sm text-[var(--ink-soft)]">
            Location: Wellington, New Zealand
          </p>
          <p className="mb-4 text-sm text-[var(--ink-soft)]">
            LinkedIn:
            <a
              href="https://www.linkedin.com/in/hamish-phillips-330299306/"
              target="_blank"
              rel="noreferrer"
              className="ml-2 nav-link card-action-link"
            >
              hamish-phillips
            </a>
          </p>
          <p
            role="status"
            data-state={status}
            className="contact-feedback m-0 text-sm"
          >
            {status === "success" && <span className="led contact-success-led" aria-hidden="true" />}
            {feedback || "Fill in the form and submit to send a message."}
          </p>
        </aside>
      </section>
    </main>
  );
}
