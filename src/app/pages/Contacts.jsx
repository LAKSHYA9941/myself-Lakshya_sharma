"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";

const EMAIL = "lakshyasharma.9.0.1.2.3@gmail.com";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8826773747",
    href: "tel:+918826773747",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Delhi, India",
    href: null,
  },
];

const socials = [
  {
    icon: FiGithub,
    label: "GitHub",
    ariaLabel: "Lakshya Sharma on GitHub",
    href: "https://github.com/LAKSHYA9941",
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    ariaLabel: "Lakshya Sharma on LinkedIn",
    href: "https://linkedin.com/in/lakshya-sharma-35817926a",
  },
  {
    icon: Mail,
    label: "Email",
    ariaLabel: "Send email to Lakshya Sharma",
    href: `mailto:${EMAIL}`,
  },
];

export default function Contacts() {
  const reduceMotion = useReducedMotion();

  return (
    <footer
      id="contact"
      className="w-full max-w-[1200px] mx-auto px-6 pb-12 pt-[var(--spacing-section)]"
    >
      <p className="section-label">{"// 04 Contact"}</p>
      <h2 className="section-title mb-8">Contact</h2>

      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="mb-10 text-base md:text-lg text-primary max-w-[600px] leading-relaxed"
      >
        Open to AI Full Stack roles in Delhi NCR or remote.
        <br />
        <span className="text-muted">Response within 24 hours.</span>
      </motion.p>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10"
      >
        {contactInfo.map((item) => {
          const Icon = item.icon;
          const inner = (
            <div className="contact-fill-target glass-card flex items-center gap-4 p-5 transition-all duration-200 cursor-default">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 bg-surface-hover text-primary">
                <Icon size={18} aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-wider mb-0.5 text-muted font-mono">
                  {item.label}
                </p>
                <p className="text-sm font-medium break-words text-primary">
                  {item.value}
                </p>
              </div>
            </div>
          );

          return item.href ? (
            <a
              key={item.label}
              href={item.href}
              className="block hover:opacity-90 transition-opacity"
            >
              {inner}
            </a>
          ) : (
            <div key={item.label}>{inner}</div>
          );
        })}
      </motion.div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.35 }}
        className="flex items-center gap-3 mb-12"
      >
        {socials.map((s) => {
          const Icon = s.icon;
          const external = s.href.startsWith("http");
          return (
            <a
              key={s.label}
              href={s.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={s.ariaLabel}
              className="social-fill-target flex h-10 w-10 items-center justify-center rounded-lg transition-all duration-200 hover:opacity-80 bg-surface border border-glass-border text-primary"
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          );
        })}
      </motion.div>

      <hr className="section-divider mb-6 border-t border-glass-border border-l-0 border-r-0 border-b-0" />
      <p className="text-xs text-muted font-mono">
        {new Date().getFullYear()} Lakshya Sharma
      </p>
    </footer>
  );
}
