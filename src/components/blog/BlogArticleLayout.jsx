"use client";

import React, { useContext, useEffect, useRef, useState } from "react";
import BlogShareButton from "./BlogShareButton";
import { LenisContext } from "../LenisContext";

const SCROLL_OFFSET = 140;

export default function BlogArticleLayout({ sections, title, children }) {
  const [activeId, setActiveId] = useState(sections?.[0]?.id);
  const observerRef = useRef(null);
  const visibleIdsRef = useRef(new Set());
  const manualNavRef = useRef(false);
  const manualNavTimeoutRef = useRef(null);
  const lenis = useContext(LenisContext);

  useEffect(() => {
    if (activeId && typeof window !== "undefined" && window.history?.replaceState) {
      window.history.replaceState(null, "", `#${activeId}`);
    }
  }, [activeId]);

  useEffect(() => {
    if (!sections?.length) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Always keep the visibility set accurate, even mid-transit during a
        // manual jump — otherwise it goes stale and natural scroll stops
        // updating the highlight correctly afterwards.
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleIdsRef.current.add(entry.target.id);
          } else {
            visibleIdsRef.current.delete(entry.target.id);
          }
        });

        if (manualNavRef.current) return; // don't flicker the highlight while we're driving the scroll

        // Pick the topmost section (in document order) that's currently
        // visible, rather than trusting whichever entry the callback
        // happened to list last — IntersectionObserver doesn't guarantee
        // entries are ordered by document position.
        const current = sections.find((s) => visibleIdsRef.current.has(s.id));
        if (current) setActiveId(current.id);
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observerRef.current.observe(el);
    });

    return () => {
      observerRef.current?.disconnect();
      clearTimeout(manualNavTimeoutRef.current);
    };
  }, [sections]);

  const handleJump = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    setActiveId(id);

    // Freeze the observer-driven highlight while we animate the scroll, so
    // sections passed over mid-flight don't flicker the active state.
    manualNavRef.current = true;
    clearTimeout(manualNavTimeoutRef.current);
    manualNavTimeoutRef.current = setTimeout(() => {
      manualNavRef.current = false;
    }, 1300);

    if (lenis) {
      // Lenis tracks its own scroll position separately from window.scrollY.
      // Pass a fixed numeric target (computed against lenis.scroll) instead
      // of the element itself — an element target gets its position
      // recomputed every animation frame against window.scrollY, which
      // drifts from Lenis's real position and produces an overshoot/
      // correct/overshoot oscillation.
      const currentScroll = typeof lenis.scroll === "number" ? lenis.scroll : window.scrollY;
      const targetY = el.getBoundingClientRect().top + currentScroll - SCROLL_OFFSET;
      lenis.scrollTo(targetY, { duration: 1.2 });
    } else {
      const top = el.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="blog-layout-v2">
      <aside className="blog-toc-sidebar">
        <div className="blog-toc-card">
          <div className="blog-toc-header">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 6h16M4 12h16M4 18h10" stroke="#003377" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span>IN THIS ARTICLE</span>
            <span className="blog-toc-count">{sections.length} SECTIONS</span>
          </div>
          <ol className="blog-toc-list">
            {sections.map((s, i) => (
              <li key={s.id} className={activeId === s.id ? "active" : ""}>
                <button type="button" onClick={() => handleJump(s.id)}>
                  <span className="blog-toc-number">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="blog-toc-label">{s.title}</span>
                  {activeId === s.id && <span className="blog-toc-dot" />}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="blog-share-card">
          <span className="blog-share-card-label">SHARE THIS INTELLIGENCE</span>
          <p>
            Distribute this architecture breakdown to your SAP Basis, GRC,
            or CISO teams.
          </p>
          <BlogShareButton title={title} label="Share Article" className="blog-share-card-btn" />
        </div>
      </aside>

      <div className="blog-toc-content">{children}</div>
    </div>
  );
}
