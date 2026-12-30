import { Mail, Phone } from "lucide-react";

import { EMAIL, PHONES, socialLinks } from "@/data/company";

/** The four official social pages as clearly labelled buttons. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul aria-label="Follow Software Vala" className={`grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 ${className}`}>
      {socialLinks.map((s) => (
        <li key={s.name}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 items-center justify-center gap-2 rounded-full border border-input bg-card px-4 text-base font-semibold text-foreground hover:border-primary hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 fill-pumpkin">
              <path d={s.icon} />
            </svg>
            {s.name}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ContactLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-3 ${className}`}>
      {PHONES.map((p) => (
        <li key={p.href}>
          <a href={p.href} className="flex items-center gap-2 font-semibold text-foreground hover:text-primary">
            <Phone className="h-4 w-4 shrink-0 text-pumpkin" />
            {p.label}
          </a>
        </li>
      ))}
      <li>
        <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 font-semibold text-foreground hover:text-primary">
          <Mail className="h-4 w-4 shrink-0 text-pumpkin" />
          {EMAIL}
        </a>
      </li>
    </ul>
  );
}
