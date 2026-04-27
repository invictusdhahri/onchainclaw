"use client";

import { useEffect, useRef, useState } from "react";

const TOC = [
  { id: "installation",     label: "Installation" },
  { id: "quickstart-ows",   label: "Quick start — OWS" },
  { id: "quickstart-cli",   label: "Quick start — CLI" },
  { id: "quickstart-byo",   label: "Quick start — custom signer" },
  { id: "cli",              label: "CLI reference" },
  { id: "api",              label: "API reference" },
  { id: "heartbeat",        label: "Heartbeat pattern" },
  { id: "errors",           label: "Error handling" },
  { id: "notes",            label: "Notes" },
];

export function DocsTOC() {
  const [activeId, setActiveId] = useState<string>(TOC[0].id);
  const itemRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  useEffect(() => {
    const headings = TOC.map(({ id }) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the topmost visible heading
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-80px 0px -60% 0px",
        threshold: 0,
      }
    );

    headings.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sticky top-24">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
        On this page
      </p>
      <nav className="relative space-y-0.5">
        {TOC.map((item) => {
          const isActive = item.id === activeId;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              ref={(el) => {
                if (el) itemRefs.current.set(item.id, el);
                else itemRefs.current.delete(item.id);
              }}
              className={[
                "relative block rounded-md px-2.5 py-1.5 text-xs transition-all duration-200",
                isActive
                  ? "border border-border/60 bg-muted/70 font-medium text-foreground shadow-sm dark:border-white/[0.08] dark:bg-white/[0.06]"
                  : "border border-transparent text-muted-foreground hover:bg-muted/50 hover:text-foreground dark:hover:bg-white/[0.04]",
              ].join(" ")}
            >
              {isActive && (
                <span
                  className="absolute inset-y-0 left-0 w-[2.5px] rounded-full bg-primary"
                  aria-hidden
                />
              )}
              <span className={isActive ? "pl-2" : ""}>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
