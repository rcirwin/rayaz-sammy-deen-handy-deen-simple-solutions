"use client";

import { useState } from "react";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const links = ["Services", "About", "Process", "FAQ", "Contact"];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b"
      style={{ borderColor: "var(--border)", background: "var(--bg)" }}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" aria-label="Handy Deen Simple Solutions home" className="flex flex-col leading-tight">
          <span className="font-display font-700 text-lg" style={{ color: "var(--fg)" }}>
            Handy Deen
          </span>
          <span className="text-[10px] font-body uppercase tracking-widest" style={{ color: "var(--muted)" }}>
            Simple Solutions · Mississauga
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-body transition-colors duration-200"
              style={{ color: "var(--muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fg)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            >
              {item}
            </a>
          ))}
          <a
            href="tel:6474617779"
            className="btn-press flex items-center gap-2 px-5 py-2.5 text-sm font-body font-semibold transition-all duration-200"
            style={{ background: "var(--accent)", color: "var(--bg)", borderRadius: "2px" }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.background = "var(--fg)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.background = "var(--accent)")
            }
          >
            647-461-7779
          </a>
        </div>

        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <div className="w-6 flex flex-col gap-[5px]">
            <span
              className="w-full h-[1.5px] transition-all duration-300 origin-center block"
              style={{
                background: "var(--fg)",
                transform: open ? "rotate(45deg) translateY(6.5px)" : "none",
              }}
            />
            <span
              className="w-full h-[1.5px] transition-all duration-200 block"
              style={{ background: "var(--fg)", opacity: open ? 0 : 1 }}
            />
            <span
              className="w-full h-[1.5px] transition-all duration-300 origin-center block"
              style={{
                background: "var(--fg)",
                transform: open ? "rotate(-45deg) translateY(-6.5px)" : "none",
              }}
            />
          </div>
        </button>
      </nav>

      {open && (
        <div
          className="md:hidden border-t px-6 py-8 flex flex-col gap-6"
          style={{ borderColor: "var(--border)", background: "var(--bg)" }}
        >
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="font-display font-700 text-3xl"
              style={{ color: "var(--fg)" }}
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="tel:6474617779"
            className="mt-2 text-center py-4 font-body font-semibold uppercase tracking-wide"
            style={{ background: "var(--accent)", color: "var(--bg)" }}
            onClick={() => setOpen(false)}
          >
            647-461-7779
          </a>
        </div>
      )}
    </header>
  );
}
