"use client";

import { useState } from "react";

interface FAQ { q: string; a: string; }

export default function FAQAccordion({ faqs }: { faqs: FAQ[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="divide-y" style={{ borderColor: "var(--border)" }}>
      {faqs.map((faq, i) => (
        <div key={i} className="py-5">
          <button
            className="w-full flex items-center justify-between gap-4 text-left"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            aria-controls={`faq-${i}`}
          >
            <span className="font-body font-600 text-base" style={{ color: "var(--fg)" }}>
              {faq.q}
            </span>
            <span
              className="flex-shrink-0 w-7 h-7 flex items-center justify-center transition-all duration-250"
              style={{
                border: "1.5px solid var(--border)",
                borderRadius: "2px",
                transform: open === i ? "rotate(45deg)" : "none",
              }}
              aria-hidden="true"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                style={{ color: "var(--accent)" }}
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </button>
          {open === i && (
            <div id={`faq-${i}`} className="mt-3 pr-10">
              <p className="font-body text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {faq.a}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
