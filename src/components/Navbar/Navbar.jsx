import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import "./Navbar.css"
// =====================================
// macOS-style Vertical Right Dock (Option C) — Final
// - Vertical, right-aligned, always centered
// - Hovered icon enlarges and moves LEFT (outward into page)
// - Adjacent icons enlarge a bit and also move left creating a smooth wave
// - SVG icons (white) -> hover color #A04141
// - Keyboard accessible (ArrowUp/Down + Enter)
// - Optional onNavigate(id) prop for routing
// - Click scrolls to element with matching id (services, achievements, about, contact, domains)
// =====================================

function IconSVG({ name }) {
  switch (name) {
    case "services":
      return (
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden>
          <path d="M14.7 9.3l-7.4 7.4a2 2 0 01-2.8 0l-1-1a2 2 0 010-2.8L9 5.6a2 2 0 012.8 0l2.9 2.9z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 7l-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "domains":
      return (
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden>
          <path d="M12 2v20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "achievements":
      return (
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden>
          <path d="M12 2l2.9 5.9L21 9.2l-4.6 4.5L17.8 21 12 17.8 6.2 21l1.4-7.3L3 9.2l6.1-1.3L12 2z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );
    case "about":
      return (
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
          <path d="M12 8v.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M11 12h1v4h1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "contact":
      return (
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28" aria-hidden>
          <path d="M21 15.46V19a2 2 0 01-2 2h-1A16 16 0 013 5v-1a2 2 0 012-2h3.54" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 2l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Navbar({ onNavigate = null, preset = "damped" }) {
  const icons = [
    { id: "services", label: "Services" },
    { id: "domains", label: "Domains" },
    { id: "achievements", label: "Achievements" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  const [hoverIndex, setHoverIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [tilt, setTilt] = useState({ index: null, rx: 0, ry: 0 });
  const [hoverLock, setHoverLock] = useState(false);
  const btnRefs = useRef([]);

  // spring presets — tune feel here
  const presets = {
    bouncy: { type: "spring", stiffness: 480, damping: 10, mass: 0.9 },
    damped: { type: "spring", stiffness: 340, damping: 18, mass: 1 },
    slow: { type: "spring", stiffness: 220, damping: 28, mass: 1.2 },
  };

  const spring = presets[preset] || presets.damped;

  // keyboard navigation handlers
  useEffect(() => {
    function handleKey(e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setFocusedIndex((v) => {
          const next = v === null ? 0 : Math.min(icons.length - 1, v + 1);
          focusButton(next);
          return next;
        });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setFocusedIndex((v) => {
          const next = v === null ? icons.length - 1 : Math.max(0, v - 1);
          focusButton(next);
          return next;
        });
      } else if (e.key === "Enter" || e.key === " ") {
        if (focusedIndex !== null) activate(icons[focusedIndex].id);
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [focusedIndex]);

  function focusButton(i) {
    const el = btnRefs.current[i];
    if (el) el.focus();
    setHoverIndex(i);
  }

  function activate(id) {
    // Scroll to the section with matching ID
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    // Trigger external navigation handler if provided
    if (onNavigate && typeof onNavigate === "function") onNavigate(id);
  }

  const activeIndex = hoverIndex ?? focusedIndex;

  // ensure the dock resets when the mouse leaves the whole dock
  function handleContainerMouseLeave() {
    // always clear focus/hover when leaving container
    setHoverIndex(null);
    setFocusedIndex(null);
    setTilt({ index: null, rx: 0, ry: 0 });
  }

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 pointer-events-auto select-none">
      <div onMouseLeave={handleContainerMouseLeave} className="flex flex-col items-center gap-3 p-3 bg-black/90 backdrop-blur rounded-3xl shadow-2xl border border-white/6">
        {icons.map((item, index) => {
          const distanceSigned = activeIndex === null ? 0 : index - activeIndex; // signed distance (0 when no active)
          const abs = Math.abs(distanceSigned);

          // scales: main, neighbor, far
          const baseScale = activeIndex === null ? 1 : abs === 0 ? 1.8 : abs === 1 ? 1.32 : 1.06;

          // translate left (outward) — main moves most, neighbors a bit
          const baseX = activeIndex === null ? 0 : abs === 0 ? -30 : abs === 1 ? -16 : abs === 2 ? -6 : 0;

          // wave lift (small vertical wobble) to feel organic
          const lift = activeIndex === null ? 0 : Math.sin(distanceSigned * 0.6) * -6;

          // small tilt on hovered/focused icon
          const rotateX = tilt.index === index ? tilt.rx : 0;
          const rotateY = tilt.index === index ? tilt.ry : 0;

          return (
            <div key={item.id} className="relative flex items-center">
              <motion.button
                ref={(el) => (btnRefs.current[index] = el)}
                onFocus={() => {
                  setFocusedIndex(index);
                  setHoverIndex(index);
                }}
                onBlur={() => {
                  setFocusedIndex((v) => (v === index ? null : v));
                  setHoverIndex((v) => (v === index ? null : v));
                  setTilt({ index: null, rx: 0, ry: 0 });
                }}
                onMouseEnter={() => {
                  if (!hoverLock) setHoverIndex(index);
                }}
                onMouseLeave={() => {
                  if (!hoverLock) setHoverIndex(null);
                  setTilt({ index: null, rx: 0, ry: 0 });
                }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width - 0.5;
                  const y = (e.clientY - rect.top) / rect.height - 0.5;
                  setTilt({ index, rx: (-y * 12) | 0, ry: (x * 12) | 0 });
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  activate(item.id);
                  setHoverIndex(null);
                  setFocusedIndex(null);
                  setTilt({ index: null, rx: 0, ry: 0 });
                  setHoverLock(true);
                  setTimeout(() => setHoverLock(false), 120);
                }}
                animate={{
                  scale: baseScale,
                  x: baseX,
                  y: lift,
                  rotateX,
                  rotateY,
                  translateZ: 0,
                  transition: { ...spring, delay: activeIndex === null ? 0 : Math.abs(distanceSigned) * 0.03 },
                }}
                style={{ transformStyle: "preserve-3d", willChange: "transform, opacity" }}
                className="buttonStyle w-14 h-14 flex items-center justify-center rounded-2xl group buttonStyle hover:bg-[#000000] text-white shadow-2xl relative outline-none focus:outline-none"
                aria-label={item.label}
                title={item.label}
              >
                <span className="pointer-events-none block w-7 h-7 text-white group-hover:text-[#FFFFFF] bg=[#000000]">
                  <IconSVG name={item.id} />
                </span>

                {/* reflection */}
                <div
                  aria-hidden
                  className="absolute left-1/2 -bottom-3 h-6 w-12 rounded-xl opacity-20"
                  style={{
                    transform: "translateX(-50%) scaleY(-1)",
                    background: "linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0.01))",
                    filter: "blur(6px) saturate(120%)",
                    maskImage: "linear-gradient(black, transparent)",
                    WebkitMaskImage: "linear-gradient(black, transparent)",
                  }}
                />
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
