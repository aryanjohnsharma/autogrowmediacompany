import { useState } from "react";
import "./FooterGlow.css";

const columns = [
  {
    title: "Services",
    links: [
      { label: "Content strategy", href: "#services" },
      { label: "Video production", href: "#services" },
      { label: "Branding & design", href: "#services" },
      { label: "Social management", href: "#services" },
      { label: "Web design", href: "#services" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Our work", href: "#work" },
      { label: "The team", href: "#team" },
      { label: "How we can help", href: "#contact" },
      { label: "Back to top", href: "#top" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Let’s talk", href: "#contact" },
      { label: "Email us", href: "mailto:autogrowmediacompany@gmail.com" },
      {
        label: "Instagram",
        href: "https://www.instagram.com/autogrowmediacompany?avpt=MTdtbWxoc3Y2NHB2cQ%3D%3D&utm_source=qr",
        external: true,
      },
    ],
  },
];

export function FooterGlow() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmitted(true);
    window.location.href = `mailto:autogrowmediacompany@gmail.com?subject=${encodeURIComponent(
      "Project Inquiry — AutoGrow"
    )}&body=${encodeURIComponent(`Hi AutoGrow team,\n\nI'd love to chat about a project. Reach me at: ${trimmed}\n`)}`;
    setEmail("");
  };

  return (
    <footer className="dh-footer">
      <div className="dh-footer-panel">
        <div className="dh-footer-pitch">
          <h2>Start your next project with AutoGrow.</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder={submitted ? "Opening mail app…" : "Email address"}
              aria-label="Email address"
              required
            />
            <button type="submit">Get started</button>
          </form>
        </div>

        <div className="dh-footer-grid">
          <div className="dh-footer-brand">
            <a href="#top" aria-label="Autogrow Media Company home">
              <img
                className="dh-footer-logo"
                src="/autogrow-main-logo.png"
                alt="Autogrow Media Company"
              />
            </a>
            <p>
              Video editing, landing pages, and a content partner for the work
              ahead.
            </p>
          </div>
          {columns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="dh-footer-base">
          <small>© {new Date().getFullYear()} Autogrow Media Company.</small>
          <nav aria-label="Social">
            <a
              href="https://www.instagram.com/autogrowmediacompany?avpt=MTdtbWxoc3Y2NHB2cQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a href="mailto:autogrowmediacompany@gmail.com">Email</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
