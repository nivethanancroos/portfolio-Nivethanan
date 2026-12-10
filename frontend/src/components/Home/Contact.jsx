import React, { useEffect, useState } from "react";
import {
  Check,
  CircleAlert,
  Copy,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const EMAIL = "nivethanancroos14@gmail.com";
const PHONE_DISPLAY = "+94 77 228 7926";
const PHONE_LINK = "+94772287926";
const WHATSAPP_URL = `https://wa.me/94772287926?text=${encodeURIComponent(
  "Hi Nivethanan, I saw your portfolio and would like to connect.",
)}`;
const LINKEDIN_URL = "https://www.linkedin.com/in/nivethanan-croos/";
const GITHUB_URL = "https://github.com/nivethanancroos";

// Free key from https://web3forms.com — put it in .env.local as VITE_WEB3FORMS_KEY.
// Without a key, the form opens the visitor's email app instead (nothing is lost).
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const EMPTY_FORM = { name: "", email: "", message: "" };

const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!email.trim()) errors.email = "Please enter your email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
    errors.email = "That email doesn't look right.";
  if (message.trim().length < 10)
    errors.message = "Please write a little more (at least 10 characters).";
  return errors;
};

// Underline input with a label that floats up on focus / when filled
const Field = ({ id, label, error, multiline = false, ...props }) => {
  const Tag = multiline ? "textarea" : "input";
  return (
    <div className="relative">
      <Tag
        id={id}
        name={id}
        placeholder=" "
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`peer w-full bg-transparent border-b-2 pt-6 pb-2 text-[#1a1a1a] focus:outline-none transition-colors dark:text-[#f3efe9] ${
          multiline ? "resize-none" : ""
        } ${
          error
            ? "border-red-400 focus:border-red-500"
            : "border-gray-200 focus:border-[#d4a017] dark:border-white/10 dark:focus:border-[#d4a017]"
        }`}
        {...props}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-6 text-base text-gray-500 transition-all duration-200
          peer-focus:top-0 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-[#d4a017]
          peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-semibold
          dark:text-[#8f867c]"
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500">
          <CircleAlert size={13} /> {error}
        </p>
      )}
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | mailto | error
  const [copied, setCopied] = useState(false);

  // After a successful send, return to "Send Message" after 2s so a new message can be sent
  useEffect(() => {
    if (status !== "success") return;
    const timer = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) setErrors((errs) => ({ ...errs, [field]: undefined }));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Honeypot: real people never fill this hidden field
    if (e.target.botcheck?.checked) return;

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    const subject = `Portfolio message from ${form.name.trim()}`;

    // No key configured → open the visitor's email app with everything pre-filled
    if (!WEB3FORMS_KEY) {
      const body = `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: "Portfolio Contact Form",
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || "Send failed");
      setStatus("success");
      setForm(EMPTY_FORM);
    } catch {
      setStatus("error");
    }
  };

  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: EMAIL,
      href: `mailto:${EMAIL}`,
      action: (
        <button
          type="button"
          onClick={copyEmail}
          aria-label={copied ? "Email copied" : "Copy email address"}
          title={copied ? "Copied!" : "Copy email"}
          className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
            copied
              ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300"
              : "border-gray-200 text-gray-600 hover:border-[#d4a017] hover:text-[#2f2a26] dark:border-white/10 dark:text-[#b8afa4] dark:hover:text-[#f3efe9]"
          }`}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      ),
    },
    { icon: Phone, label: "Phone", value: PHONE_DISPLAY, href: `tel:${PHONE_LINK}` },
    { icon: MapPin, label: "Location", value: "Sri Lanka" },
  ];

  const socials = [
    { label: "WhatsApp", href: WHATSAPP_URL, Icon: FaWhatsapp },
    { label: "LinkedIn", href: LINKEDIN_URL, Icon: FaLinkedin },
    { label: "GitHub", href: GITHUB_URL, Icon: FaGithub },
  ];

  const sending = status === "sending";

  return (
    <section
      id="contact"
      className="w-full py-20 md:py-24 bg-white px-6 md:px-20 lg:px-32 dark:bg-[#0f0e0c]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-xs font-bold tracking-[0.2em] text-[#d4a017] uppercase mb-3">
            Contact
          </h2>
          <h3 className="text-4xl md:text-6xl font-bold text-[#1a1a1a] tracking-tight dark:text-[#f3efe9]">
            Get In Touch
          </h3>

          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to opportunities
          </span>

          <p className="text-gray-600 mt-5 max-w-lg text-lg leading-relaxed dark:text-[#b8afa4]">
            Have a project in mind or just want to connect? Feel free to reach
            out.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-14 lg:gap-16 items-start">
          {/* Contact details */}
          <div className="lg:col-span-2">
            <ul className="space-y-8">
              {contactItems.map(({ icon: Icon, label, value, href, action }) => (
                <li key={label} className="flex items-start gap-5 group">
                  <div className="mt-1 p-3 bg-[#fafafa] border border-gray-100 rounded-2xl group-hover:bg-[#d4a017]/5 group-hover:border-[#d4a017]/20 transition-colors duration-300 dark:bg-[#26221e] dark:border-white/10">
                    <Icon size={20} className="text-[#d4a017]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1 dark:text-[#8f867c]">
                      {label}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      {href ? (
                        <a
                          href={href}
                          className="text-lg font-medium text-[#1a1a1a] break-all underline-offset-4 decoration-[#d4a017] hover:underline hover:text-[#d4a017] transition-colors dark:text-[#f3efe9]"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-lg font-medium text-[#1a1a1a] dark:text-[#f3efe9]">
                          {value}
                        </p>
                      )}
                      {action}
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Socials */}
            <div className="mt-10 pt-8 border-t border-gray-100 dark:border-white/10">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4 dark:text-[#8f867c]">
                Or find me on
              </p>
              <div className="flex flex-wrap gap-3">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2.5 text-sm font-semibold text-[#2f2a26] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#d4a017] hover:bg-[#d4a017] hover:text-[#1a1714] dark:border-white/10 dark:text-[#f3efe9]"
                  >
                    <Icon size={16} />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {/* Honeypot (hidden from people, bots fill it) */}
              <input
                type="checkbox"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid md:grid-cols-2 gap-8">
                <Field
                  id="name"
                  label="Your Name"
                  autoComplete="name"
                  value={form.name}
                  onChange={update("name")}
                  error={errors.name}
                  disabled={sending}
                />
                <Field
                  id="email"
                  type="email"
                  label="Your Email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update("email")}
                  error={errors.email}
                  disabled={sending}
                />
              </div>

              <Field
                id="message"
                label="Your Message"
                multiline
                rows={4}
                value={form.message}
                onChange={update("message")}
                error={errors.message}
                disabled={sending}
              />

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  disabled={sending}
                  className={`inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full font-semibold group transition-colors disabled:cursor-wait disabled:opacity-80 ${
                    status === "success"
                      ? "bg-emerald-600 text-white"
                      : "bg-[#2f2a26] text-white btn-sweep dark:bg-[#f3efe9] dark:text-[#1a1714]"
                  }`}
                >
                  {sending ? (
                    <>
                      Sending…
                      <LoaderCircle size={18} className="animate-spin" />
                    </>
                  ) : status === "success" ? (
                    <>
                      Message sent
                      <Check size={18} />
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send
                        size={18}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      />
                    </>
                  )}
                </button>

                {/* Status messages (announced to screen readers) */}
                <p role="status" aria-live="polite" className="text-sm">
                  {status === "success" && (
                    <span className="text-emerald-600 dark:text-emerald-400">
                      Thanks! I'll get back to you within 24–48 hours.
                    </span>
                  )}
                  {status === "mailto" && (
                    <span className="text-gray-600 dark:text-[#b8afa4]">
                      Your email app should open with the message ready to send.
                    </span>
                  )}
                  {status === "error" && (
                    <span className="text-red-500">
                      Something went wrong. Please email me directly at{" "}
                      <a href={`mailto:${EMAIL}`} className="font-semibold underline">
                        {EMAIL}
                      </a>
                      .
                    </span>
                  )}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
